"use client";

import { useEffect, useState } from "react";
import { authFetch } from "@/utils/api";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    // 🔹 Fetch user
    authFetch("http://127.0.0.1:8000/api/auth/me/")
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));

    // 🔹 Fetch courses
    authFetch("http://127.0.0.1:8000/api/courses/my-courses/")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCourses(data);
        } else {
          setCourses([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setCourses([]);
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const goToCourse = (id: number) => {
    window.location.href = `/learn/${id}`;
  };

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold">
          Welcome, {user?.username} 👋
        </h1>

        <button
          onClick={handleLogout}
          className="px-4 py-2 border rounded-lg hover:bg-gray-100"
        >
          Logout
        </button>
      </div>

      {/* User Info */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Your Details</h2>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>

      {/* Courses */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Your Courses</h2>

        {courses.length === 0 ? (
          <p className="text-gray-500">No courses enrolled yet.</p>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => goToCourse(course.id)}
                className="p-5 border rounded-xl cursor-pointer hover:shadow-lg transition bg-gradient-to-br from-white to-gray-50"
              >
                <h3 className="font-semibold text-lg mb-2">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {course.description}
                </p>

                <button className="mt-2 text-sm text-blue-600 font-medium">
                  Continue Learning →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}