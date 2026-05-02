# 🎓 Future Tech – AI Powered EdTech Platform

An AI-driven EdTech platform that enables users to explore courses, enroll securely, and learn through an intelligent AI tutor powered by modern LLMs.

---

## 🚀 Overview

Future Tech is a full-stack web application designed to deliver a modern online learning experience. It integrates AI to assist learners, automate interactions, and enhance understanding through context-aware tutoring.

---

## ✨ Features

### 👤 Authentication

* Secure user registration and login (JWT-based)
* Personalized dashboard for each user

### 📚 Course Management

* Browse and explore courses
* Detailed course pages (description, duration, pricing)
* Seamless course enrollment

### 💳 Payment Integration

* Razorpay integration for secure payments
* Real-world payment flow simulation

### 📊 User Dashboard

* View enrolled courses
* Access personalized learning content

### 🎥 Learning Experience

* Structured lessons with:

  * Text-based content
  * Embedded video lectures
  * Downloadable PDF resources

### 🤖 AI Tutor

* Context-aware AI tutor for each course
* Answers based on lesson content
* Provides simple, structured explanations

### 💬 AI Chatbot Assistant

* Handles user queries
* Recommends courses
* Captures user leads for follow-up

### 📄 RAG Document Assistant

* Upload documents (PDF)
* Ask questions from uploaded content
* AI-powered retrieval system

---

## 🛠 Tech Stack

### Frontend

* Next.js (React)
* Tailwind CSS

### Backend

* Django
* Django REST Framework (DRF)

### Database

* MySQL

### AI & ML

* Groq API (LLaMA 3 models)
* Retrieval-Augmented Generation (RAG)

### Payments

* Razorpay

---

## 🏗 System Architecture

```text
User (Browser)
      ↓
Frontend (Next.js)
      ↓
Backend API (Django)
      ↓
Database (MySQL)
      ↓
AI Layer (Groq + RAG)
```

---

## ⚙️ Installation & Setup

### 🔹 Clone the Repository

```bash
git clone https://github.com/your-username/future-tech-ai-edtech.git
cd future-tech-ai-edtech
```

---

### 🔹 Backend Setup

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside the backend folder:

```env
SECRET_KEY=your_secret_key
DEBUG=True

GROQ_API_KEY=your_groq_api_key

DB_NAME=futuretech_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
```

---

## 📌 Key Highlights

* 🔥 Full-stack architecture (Next.js + Django)
* 🤖 AI-powered learning assistant
* 💳 Real payment gateway integration
* 📄 Document-based AI (RAG)
* 📈 Scalable and modular design

---

## 🚧 Project Status

✅ Prototype Completed
🚀 Ready for enhancements and deployment

---

## 💡 Future Improvements

* Chat-style AI tutor (like ChatGPT)
* Course progress tracking system
* AI-generated quizzes and assessments
* Vector database integration (advanced RAG)
* Cloud deployment (AWS / Vercel / Render)

---

## 👨‍💻 Author

Developed as a full-stack AI project demonstrating real-world integration of modern web technologies, AI systems, and scalable backend architecture.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
