"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function AHAPage() {
  const router = useRouter();
  const { setBooking } = useBooking();

  const [selectedCourse, setSelectedCourse] = useState("");

  const courses = [
    {
      name: "BLS",
      description: "Basic Life Support training certification.",
    },
    {
      name: "ACLS",
      description: "Advanced Cardiovascular Life Support certification.",
    },
    {
      name: "Life.save Pro",
      description: "Professional life-saving emergency response training.",
    },
  ];

  function handleContinue() {
    if (!selectedCourse) return;

    setBooking((prev) => ({
      ...prev,
      category: "AHA TRAINING",
      course: selectedCourse,
    }));

    router.push("/booking/appointment-aha");
  }

  function goBack() {
    router.back();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center justify-start py-12 px-4">
      
      {/* Logo */}
      <div className="mb-20 flex justify-center">
        <Image src="/LOGO.png" alt="INNOVPHIL Logo" width={180} height={180} />
      </div>

      {/* Card Container */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 flex-1 flex flex-col justify-center">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">
            AHA Training
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Select your training course.
          </p>
        </div>

        {/* Course Cards */}
        <div className="space-y-6">
          {courses.map((course) => (
            <div
              key={course.name}
              onClick={() => setSelectedCourse(course.name)}
              className={`border rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                selectedCourse === course.name
                  ? "border-[#001a70] shadow-lg"
                  : "border-gray-200 hover:shadow-md"
              }`}
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {course.name}
              </h3>
              <p className="text-sm text-gray-500">
                {course.description}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-10">
          <button
            onClick={goBack}
            className="flex-1 px-6 py-3 rounded-lg border-2 border-[#001a70] text-[#001a70] font-semibold hover:bg-gray-50 transition-all duration-200"
          >
            ← Back
          </button>

          <button
            onClick={handleContinue}
            disabled={!selectedCourse}
            className="flex-1 px-6 py-3 rounded-lg bg-[#001a70] text-white font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}