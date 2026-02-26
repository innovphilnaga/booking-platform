"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";

export default function ConfirmPage() {
  const router = useRouter();
  const { booking } = useBooking();

  function handleNewBooking() {
    router.push("/booking");
  }

  function handleHome() {
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center justify-start py-12 px-4">
      {/* Logo */}
      <div className="mb-20 flex justify-center">
        <Image src="/LOGO.png" alt="INNOVPHIL Logo" width={180} height={180} />
      </div>

      {/* Card Container */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 flex-1 flex flex-col justify-center">
        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="text-6xl">✅</div>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">Booking Confirmed!</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Your appointment has been successfully scheduled
          </p>
        </div>

        {/* Booking Details */}
<div className="bg-gray-50 rounded-lg p-6 mb-8 space-y-4">
  <h2 className="font-semibold text-[#001a70] mb-4">📋 Booking Details</h2>

  {/* Service */}
  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
    <span className="text-gray-600">Service:</span>
    <strong className="text-gray-900">
      {typeof booking.category === "string"
        ? booking.category
        : booking.category?.name}
    </strong>
  </div>

  {/* IELTS Test Type (Only if IELTS selected) */}
  {booking.category === "IELTS" && booking.testType && (
    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
      <span className="text-gray-600">Test Type:</span>
      <strong className="text-gray-900">{booking.testType}</strong>
    </div>
  )}

  {/* IELTS Module */}
  {booking.category === "IELTS" && booking.moduleType && (
    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
      <span className="text-gray-600">Module:</span>
      <strong className="text-gray-900">{booking.moduleType}</strong>
    </div>
  )}

  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
    <span className="text-gray-600">Date:</span>
    <strong className="text-gray-900">{booking.date}</strong>
  </div>

  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
    <span className="text-gray-600">Time:</span>
    <strong className="text-gray-900">{booking.time}</strong>
  </div>

  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
    <span className="text-gray-600">Name:</span>
    <strong className="text-gray-900">{booking.name}</strong>
  </div>

  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
    <span className="text-gray-600">Email:</span>
    <strong className="text-gray-900">{booking.email}</strong>
  </div>

  <div className="flex justify-between items-center">
    <span className="text-gray-600">Phone:</span>
    <strong className="text-gray-900">{booking.phone}</strong>
  </div>
</div>

        <p className="text-gray-600 text-sm text-center mb-8">
          A confirmation email has been sent to <strong>{booking.email}</strong>
        </p>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={handleHome}
            className="flex-1 px-6 py-3 rounded-lg border-2 border-[#001a70] text-[#001a70] font-semibold hover:bg-gray-50 transition-all duration-200"
          >
            ← Home
          </button>
          <button 
            onClick={handleNewBooking}
            className="flex-1 px-6 py-3 rounded-lg bg-[#001a70] text-white font-semibold hover:shadow-lg transition-all duration-200"
          >
            Book Again →
          </button>
        </div>
      </div>
    </div>
  );
}