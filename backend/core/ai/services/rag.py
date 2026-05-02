import numpy as np
import os
from dotenv import load_dotenv
from groq import Groq

from .embeddings import create_chunks, create_embeddings
from ai.models import Document, ChatHistory  # ✅ added ChatHistory

# ✅ Load env
load_dotenv()

# ✅ Initialize Groq
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def query_rag(question, user=None):
    if not question:
        return "No question provided."

    # ✅ IMPORTANT: use user-specific documents
    docs = Document.objects.filter(user=user)

    if not docs.exists():
        return "No documents uploaded for this user."

    # ✅ combine document text
    full_text = " ".join([doc.text for doc in docs if doc.text])

    if not full_text:
        return "Documents found but no text available."

    # ✅ chunking
    chunks = create_chunks(full_text)

    # ✅ embeddings
    embeddings = create_embeddings(chunks)
    embeddings = np.array(embeddings).astype("float32")

    # ✅ FAISS index (per request)
    import faiss
    dimension = embeddings.shape[1]
    index = faiss.IndexFlatL2(dimension)
    index.add(embeddings)

    # ✅ query embedding
    query_embedding = create_embeddings([question])
    query_embedding = np.array(query_embedding).astype("float32")

    D, I = index.search(query_embedding, k=3)

    # ✅ safe context selection
    context_chunks = []
    for i in I[0]:
        if i < len(chunks):
            context_chunks.append(chunks[i])

    context = "\n".join(context_chunks)

    # 🔥 NEW: Fetch last 5 chat history
    history = ChatHistory.objects.filter(user=user).order_by('-created_at')[:5]

    history_text = ""
    for chat in reversed(history):
        history_text += f"User: {chat.question}\nAI: {chat.answer}\n"

    # ✅ final prompt with memory
    prompt = f"""
    You are an AI tutor.

    Previous conversation:
    {history_text}

    Context:
    {context}

    Question:
    {question}

    Answer clearly and concisely.
    """

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": "You are a helpful AI tutor."},
                {"role": "user", "content": prompt}
            ]
        )

        answer = response.choices[0].message.content

        # ✅ SAVE CHAT HISTORY
        if user:  # only if logged in
            ChatHistory.objects.create(
                user=user,
                question=question,
                answer=answer
            )

        return answer

    except Exception as e:
        return f"Error generating response: {str(e)}"