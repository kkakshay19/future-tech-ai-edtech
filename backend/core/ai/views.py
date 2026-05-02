from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser

from .services.loader import load_pdf
from .services.rag import query_rag
from .serializers import QuestionSerializer, FileUploadSerializer
from .models import Document
from .services.assistant import assistant_reply

from courses.models import Lesson  # 🔥 NEW

from groq import Groq
import os

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


# =========================
# 📄 DOCUMENT UPLOAD (RAG)
# =========================
@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def upload_document(request):
    serializer = FileUploadSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    file = serializer.validated_data['file']

    try:
        user = request.user if request.user.is_authenticated else None

        doc = Document.objects.create(
            user=user,
            file=file
        )

        file_path = doc.file.path

        text = load_pdf(file_path)

        if not text:
            return Response({"error": "Could not extract text"}, status=400)

        doc.text = text
        doc.save()

        return Response({"message": "Document uploaded successfully"})

    except Exception as e:
        return Response({"error": str(e)}, status=500)


# =========================
# 🤖 RAG QUESTION (DOCS)
# =========================
@api_view(['POST'])
def ask_question(request):
    serializer = QuestionSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    question = serializer.validated_data['question']

    try:
        user = request.user if request.user.is_authenticated else None

        answer = query_rag(question, user=user)

        return Response({"answer": answer})

    except Exception as e:
        return Response({"error": str(e)}, status=500)


# =========================
# 💬 CHATBOT (SALES AI)
# =========================
@api_view(['POST'])
def assistant_chat(request):
    message = request.data.get("message")
    user = request.user if request.user.is_authenticated else None

    if not message:
        return Response({"error": "Message required"}, status=400)

    response = assistant_reply(message, user=user)

    return Response(response)


# =========================
# 🎓 AI TUTOR (LESSON + PDF)
# =========================
@api_view(['POST'])
def ai_tutor(request):
    question = request.data.get("question")
    course_id = request.data.get("course_id")

    if not question or not course_id:
        return Response({"error": "question and course_id required"}, status=400)

    try:
        lessons = Lesson.objects.filter(course_id=course_id).order_by("order")

        if not lessons.exists():
            return Response({"error": "No lessons found"}, status=404)

        lesson_text = ""
        pdf_text = ""

        for lesson in lessons:
            lesson_text += f"{lesson.title}: {lesson.content}\n"

            # 🔥 Safe PDF reading
            if lesson.pdf:
                try:
                    pdf_text += load_pdf(lesson.pdf.path)
                except Exception as e:
                    print("PDF ERROR:", e)

        # 🔥 SAFE RAG (optional, won't break)
        user = request.user if request.user.is_authenticated else None
        rag_answer = ""

        if user:
            try:
                rag_answer = query_rag(question, user=user)

                # 🚫 remove useless message
                if "No documents" in rag_answer:
                    rag_answer = ""

            except Exception as e:
                print("RAG ERROR:", e)

        prompt = f"""
        You are an AI tutor helping a student.

        Course Lessons:
        {lesson_text}

        PDF Notes:
        {pdf_text}

        Additional Knowledge:
        {rag_answer}

        Student Question:
        {question}

        Instructions:
        - Explain clearly like a teacher
        - Use lessons + PDFs + knowledge
        - Be simple and structured
        - Give examples when needed
        - Do NOT recommend courses
        """

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}]
        )

        return Response({
            "reply": response.choices[0].message.content
        })

    except Exception as e:
        print("AI TUTOR ERROR:", e)  # 🔥 IMPORTANT
        return Response({"error": str(e)}, status=500)