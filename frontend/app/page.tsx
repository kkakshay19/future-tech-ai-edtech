"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/courses/")
      .then((res) => res.json())
      .then((data) => {
        console.log("Courses:", data);
        setCourses(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>

      {/* HERO */}
      <section className="text-center mt-16 px-4">
        <div className="inline-block bg-gray-200 px-4 py-2 rounded-full text-blue-600 mb-4">
          Transform Your Future with Technology
        </div>

        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Learn Skills That Shape Tomorrow
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          Master AI, Web Development, and more with expert-led courses.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg">
            Get Started Free
          </button>

          <button className="border px-6 py-3 rounded-lg">
            Explore Courses
          </button>
        </div>
      </section>

      {/* 🔥 POPULAR COURSES */}
      <section className="mt-20 px-4 md:px-10">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
          Popular Courses
        </h2>

        <p className="text-gray-500 text-center mb-10">
          Learn from our top industry-focused programs
        </p>

        {/* LOADING */}
        {courses.length === 0 ? (
          <p className="text-center text-gray-500">Loading courses...</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {courses.map((c: any) => (
              <div
                key={c.id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {c.title}
                </h3>

                <p className="text-gray-500 text-sm mb-3">
                  {c.description?.slice(0, 80)}...
                </p>

                <p className="text-sm text-gray-600 mb-1">
                  ⏳ {c.duration || "N/A"}
                </p>

                <p className="text-sm font-semibold mb-4">
                  ₹ {c.price || "N/A"}
                </p>

                <a href={`/courses/${c.id}`} className="text-blue-500 hover:underline">
                  Learn More →
                </a>
              </div>
            ))}

          </div>
        )}
      </section>

    </div>
  );
}