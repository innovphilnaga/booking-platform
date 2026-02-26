"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function InfoPage() {
  const router = useRouter();
  const { booking, setBooking } = useBooking();
  const [name, setName] = useState(booking.name || '');
  const [email, setEmail] = useState(booking.email || '');
  const [phone, setPhone] = useState(booking.phone || '');
  const [errors, setErrors] = useState({});

  function validateForm() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (email && !email.includes('@')) newErrors.email = 'Invalid email format';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (phone && !/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(phone)) newErrors.phone = 'Invalid phone format';
    return newErrors;
  }

  function handleSubmit() {
    const newErrors = validateForm();
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      setBooking(prev => ({ ...prev, name, email, phone }));
      router.push("/booking/confirm");
    }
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
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">Your Information</h1>
        </div>

        {/* Summary Section */}
<div className="bg-gray-50 rounded-lg p-6 mb-8 space-y-3">

  {/* Service */}
  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
    <span className="text-gray-600">Service:</span>
    <strong className="text-gray-900">
      {typeof booking.category === "string"
        ? booking.category
        : booking.category?.name}
    </strong>
  </div>

  {/* IELTS Test Type */}
  {booking.category === "IELTS" && booking.testType && (
    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
      <span className="text-gray-600">Test Type:</span>
      <strong className="text-gray-900">{booking.testType}</strong>
    </div>
  )}

  {/* IELTS Module */}
  {booking.category === "IELTS" && booking.moduleType && (
    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
      <span className="text-gray-600">Module:</span>  
      <strong className="text-gray-900">{booking.moduleType}</strong>
    </div>
  )}

  {/* Date & Time */}
  <div className="flex justify-between items-center">
    <span className="text-gray-600">Date & Time:</span>
    <strong className="text-gray-900">
      {booking.date} at {booking.time}
    </strong>
  </div>

</div>

        {/* Form Section */}
        <div className="space-y-6 mb-8">
          <div>
            <label className="block text-lg font-semibold text-[#001a70] mb-2">👤 Full Name *</label>
            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001a70] transition-all duration-200 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold text-[#001a70] mb-2">📧 Email Address *</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001a70] transition-all duration-200 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold text-[#001a70] mb-2">📞 Phone Number *</label>
            <input
              type="tel"
              placeholder="+63 912 345 6789"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001a70] transition-all duration-200 ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone}</p>}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={goBack}
            className="flex-1 px-6 py-3 rounded-lg border-2 border-[#001a70] text-[#001a70] font-semibold hover:bg-gray-50 transition-all duration-200"
          >
            ← Back
          </button>
          <button 
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 rounded-lg bg-[#001a70] text-white font-semibold hover:shadow-lg transition-all duration-200"
          >
            Confirm Booking →
          </button>
        </div>
      </div>
    </div>
  );
}