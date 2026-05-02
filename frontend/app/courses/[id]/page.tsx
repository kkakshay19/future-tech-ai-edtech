"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { authFetch } from "@/utils/api";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  // 🔹 Fetch course
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/courses/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // 🔹 Enroll / Payment
  const handleEnroll = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      window.location.href = "/login";
      return;
    }

    try {
      setEnrolling(true);

      // 🔹 Load Razorpay script
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);

      script.onload = async () => {
        try {
          // 🔹 Create order
          const res = await authFetch(
            "http://127.0.0.1:8000/api/payments/create/",
            {
              method: "POST",
              body: JSON.stringify({
                course_id: course.id,
              }),
            }
          );

          const data = await res.json();

          // 🔹 Razorpay options
          const options = {
            key: "rzp_test_Sj0mslga71lBPP",
            amount: data.amount,
            currency: "INR",
            name: "Future Tech",
            description: course.title,
            order_id: data.order_id,

            // 🔥 IMPORTANT: Verification step
            handler: async function (response: any) {
              try {
                const verifyRes = await authFetch(
                  "http://127.0.0.1:8000/api/payments/verify/",
                  {
                    method: "POST",
                    body: JSON.stringify({
                      razorpay_order_id: response.razorpay_order_id,
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_signature: response.razorpay_signature,
                      course_id: course.id,
                    }),
                  }
                );

                if (verifyRes.ok) {
                  alert("Payment successful 🎉");
                  window.location.href = "/dashboard";
                } else {
                  alert("Payment verification failed ❌");
                }

              } catch (err) {
                console.error(err);
                alert("Verification error");
              }
            },

            theme: {
              color: "#6366f1",
            },
          };

          const rzp = new (window as any).Razorpay(options);
          rzp.open();

        } catch (err) {
          console.error(err);
          alert("Order creation failed");
        }
      };

    } catch (err) {
      console.error(err);
      alert("Payment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!course) return <p className="text-center mt-10">Course not found</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 mt-10">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>

      <p className="text-gray-600 mb-6">{course.description}</p>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <p>⏳ Duration: {course.duration}</p>
        <p className="font-semibold">💰 ₹ {course.price}</p>
      </div>

      <button
        onClick={handleEnroll}
        disabled={enrolling}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {enrolling ? "Processing..." : "Enroll Now 🚀"}
      </button>
    </div>
  );
}