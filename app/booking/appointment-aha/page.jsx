"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function DateTimePage() {
  const router = useRouter();
  const { booking, setBooking } = useBooking();
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const mockSlots = [
    { time: "09:00 AM", remaining: 6 },
    { time: "10:30 AM", remaining: 4 },
    { time: "02:00 PM", remaining: 3 },
    { time: "03:30 PM", remaining: 5 },
  ];

  // Calendar logic
  function generateCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    // Empty slots before first day
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  }

  function changeMonth(offset) {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + offset);
    setCurrentMonth(newMonth);
  }

  function selectDate(date) {
    setSelectedDate(date.toISOString().split("T")[0]);
    setSelectedTime(null);
    setBooking(prev => ({ ...prev, date: date.toISOString().split("T")[0] }));
  }

  function selectSlot(slot) {
    setSelectedTime(slot.time);
    setBooking(prev => ({
      ...prev,
      date: selectedDate,
      time: slot.time
    }));
    setTimeout(() => router.push("/booking/upload-aha"), 200);
  }

  function goBack() {
    router.back();
  }

  const calendarDays = generateCalendar();
  const today = new Date().toISOString().split("T")[0];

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
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">Select Date & Time</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            {booking.category?.name || 'Your appointment'}
          </p>
        </div>

        {/* Custom Calendar */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-[#001a70] mb-4">
            📅 Choose a Date
          </label>

          <div className="flex justify-between items-center mb-3">
            <button onClick={() => changeMonth(-1)} className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">◀</button>
            <span className="font-semibold text-lg">
              {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </span>
            <button onClick={() => changeMonth(1)} className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">▶</button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-500">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-2 mt-2">
            {calendarDays.map((date, idx) => {
              if (!date) return <div key={idx}></div>; // empty slots
              const dateStr = date.toISOString().split("T")[0];
              const isPast = dateStr < today;
              const isSelected = selectedDate === dateStr;

              return (
                <button
                  key={idx}
                  disabled={isPast}
                  onClick={() => selectDate(date)}
                  className={`py-2 rounded-lg transition-all duration-200 ${
                    isPast ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100'
                  } ${isSelected ? 'bg-[#001a70] text-white font-semibold' : ''}`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {selectedDate && (
            <p className="mt-3 text-sm text-green-600 font-medium">
              Selected Date: {new Date(selectedDate).toLocaleDateString()}
            </p>
          )}
        </div>

        {/* Available Times */}
        {selectedDate && (
          <div>
            <label className="block text-lg font-semibold text-[#001a70] mb-4">🕐 Available Times:</label>
            <div className="space-y-3">
              {mockSlots.map(slot => (
                <button
                  key={slot.time}
                  onClick={() => selectSlot(slot)}
                  className={`w-full p-4 border rounded-lg text-left font-medium transition-all duration-200 flex justify-between items-center ${
                    selectedTime === slot.time
                      ? 'bg-[#001a70] text-white border-[#001a70]'
                      : 'border-gray-300 text-gray-900 hover:border-[#001a70] hover:bg-gray-50'
                  }`}
                >
                  <span>{slot.time}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedTime === slot.time
                      ? 'bg-white text-[#001a70]'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {slot.remaining} slots
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          <button 
            onClick={goBack}
            className="flex-1 px-6 py-3 rounded-lg border-2 border-[#001a70] text-[#001a70] font-semibold hover:bg-gray-50 transition-all duration-200"
          >
            ← Back
          </button>
          <button 
            onClick={() => selectedTime && selectSlot({ time: selectedTime, remaining: 0 })}
            disabled={!selectedTime}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-200 ${
              selectedTime
                ? 'bg-[#001a70] hover:shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}