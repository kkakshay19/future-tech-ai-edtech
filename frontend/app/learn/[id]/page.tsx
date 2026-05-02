"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { authFetch } from "@/utils/api";

export default function LearnPage() {
  const { id } = useParams();

  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    authFetch(`http://127.0.0.1:8000/api/courses/${id}/lessons/`)
      .then((res) => {
        if (!res.ok) throw new Error("Not enrolled or error");
        return res.json();
      })
      .then((data) => {
        setLessons(data);
        setLoading(false);
      })
      .catch(() => {
        setLessons([]);
        setLoading(false);
      });
  }, [id]);

  const askTutor = async () => {
    if (!question.trim()) return;

    setLoadingAI(true);
    setAnswer("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/ai/tutor/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          course_id: id,
        }),
      });

      const data = await res.json();
      setAnswer(data.reply);
    } catch {
      setAnswer("Something went wrong. Please try again.");
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-20 text-gray-500">
        Loading lessons...
      </p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 mt-10">

      {/* HEADER */}
      <h1 className="text-4xl font-bold mb-10 text-center">
        Course Lessons
      </h1>

      {/* LESSONS */}
      {lessons.length === 0 ? (
        <p className="text-center text-gray-500">
          No lessons available or you are not enrolled.
        </p>
      ) : (
        <div className="space-y-8">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              {/* Title */}
              <h2 className="text-xl font-semibold mb-3">
                {lesson.order}. {lesson.title}
              </h2>

              {/* Content */}
              <p className="text-gray-600 mb-4 whitespace-pre-line leading-relaxed">
                {lesson.content}
              </p>

              {/* VIDEO */}
              {lesson.video_url && (
                <div className="mb-5">
                  <iframe
                    src={lesson.video_url.replace("watch?v=", "embed/")}
                    className="w-full h-72 rounded-xl border"
                    allowFullScreen
                  />
                </div>
              )}

              {/* PDF */}
              {lesson.pdf && (
                <div className="bg-gray-50 p-4 rounded-xl border">
                  <p className="font-medium mb-2">📄 Lesson Material</p>

                  <div className="flex gap-4 text-sm mb-3">
                    <a
                      href={lesson.pdf}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      View PDF
                    </a>

                    <a
                      href={lesson.pdf}
                      download
                      className="text-green-600 hover:underline"
                    >
                      Download
                    </a>
                  </div>

                  {/* Preview */}
                  <iframe
                    src={lesson.pdf}
                    className="w-full h-80 rounded border"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* AI TUTOR */}
      <div className="mt-14 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold mb-4">
          🤖 AI Tutor
        </h2>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border p-4 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="Ask anything about this course..."
        />

        <button
          onClick={askTutor}
          disabled={loadingAI}
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50"
        >
          {loadingAI ? "Thinking..." : "Ask AI"}
        </button>

        {answer && (
          <div className="mt-6 bg-gray-100 p-5 rounded-xl whitespace-pre-line leading-relaxed">
            {answer}
          </div>
        )}
      </div>

    </div>
  );
}