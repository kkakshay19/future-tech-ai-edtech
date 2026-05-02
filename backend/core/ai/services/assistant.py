import os
from dotenv import load_dotenv
from groq import Groq

from courses.models import Course
from ai.models import Lead

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# 🔹 Temporary in-memory user state (for lead capture flow)
user_states = {}


# 🔹 Intent detection
def detect_intent(message):
    prompt = f"""
    Classify the user intent:

    Message: "{message}"

    Possible intents:
    - course_inquiry
    - enrollment
    - greeting
    - lead_capture
    - other

    Return ONLY the intent.
    """

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}]
    )

    return response.choices[0].message.content.strip().lower()


# 🔹 Main assistant function
def assistant_reply(message, user=None):
    user_id = user.id if user else "anonymous"

    # ✅ 1. Welcome message trigger
    if message == "start":
        return {
            "reply": "Hi, I’m Maya 👋 your virtual assistant. How can I help you today?"
        }

    # 🔥 2. Lead capture flow (multi-step)
    if user_id in user_states:
        state = user_states[user_id]

        if state["step"] == "name":
            state["name"] = message
            state["step"] = "email"
            return {"reply": "Please enter your email 📧"}

        elif state["step"] == "email":
            state["email"] = message
            state["step"] = "phone"
            return {"reply": "Please enter your phone number 📱"}

        elif state["step"] == "phone":
            state["phone"] = message

            # ✅ Save lead
            Lead.objects.create(
                name=state["name"],
                email=state["email"],
                phone=state["phone"],
                message="Interested via chatbot"
            )

            del user_states[user_id]

            return {
                "reply": "✅ Thank you! Our team will contact you soon."
            }

    # 🔹 3. Detect intent
    intent = detect_intent(message)

    # 🔹 Greeting
    if "greeting" in intent:
        return {
            "reply": "Hi! 👋 Welcome to our platform. How can I assist you today?"
        }

    # 🔹 Course Inquiry
    if "course" in intent:
        courses = Course.objects.all()[:5]

        if not courses.exists():
            return {"reply": "No courses available right now."}

        course_list = "\n".join([
            f"📘 {c.title} | {c.duration or 'Duration N/A'} | ₹{c.price or 'N/A'} | Instructor: {c.instructor}"
            for c in courses
        ])

        return {
            "reply": f"Here are some courses you can explore:\n\n{course_list}",
            "action": "show_courses"
        }

    # 🔹 Enrollment → start lead capture
    if "enrollment" in intent or "lead_capture" in intent:
        user_states[user_id] = {"step": "name"}
        return {"reply": "Great! 😊 Please enter your name"}

    # 🔹 Contact trigger (manual lead capture)
    if "contact" in message.lower() or "call" in message.lower():
        user_states[user_id] = {"step": "name"}
        return {"reply": "Sure! Please enter your name"}

    # 🔹 Default AI fallback
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": "You are a helpful EdTech assistant."},
                {"role": "user", "content": message}
            ]
        )

        return {"reply": response.choices[0].message.content}

    except Exception as e:
        return {"reply": f"Something went wrong: {str(e)}"}