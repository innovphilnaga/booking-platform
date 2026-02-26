"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function UploadPage() {
  const router = useRouter();
  const { booking, setBooking } = useBooking();
  const [fileName, setFileName] = useState(null);

  function handleFile(e) {
    const file = e.target.files[0];
    if (file) {
      setBooking(prev => ({ ...prev, file }));
      setFileName(file.name);
    }
  }

  function goBack() {
    router.back();
  }

  function handleNext() {
    router.push("/booking/info-aha");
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
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">Upload PRC license</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Date: {booking.date} at {booking.time}
          </p>
        </div>

        {/* Upload Section */}
        <div>
          <label className="block text-lg font-semibold text-[#001a70] mb-4">📄 Choose a File:</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-[#001a70] hover:bg-gray-50 transition-all duration-200">
            <input 
              type="file" 
              onChange={handleFile}
              accept=".pdf,.doc,.docx,.jpg,.png"
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input" className="cursor-pointer">
              <div className="text-4xl mb-2">📎</div>
              <p className="text-gray-600">Click to upload or drag and drop</p>
              <p className="text-sm text-gray-500 mt-1">Accepted: PDF, DOC, DOCX, JPG, PNG</p>
            </label>
          </div>

          {fileName && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <div>
                  <p className="text-sm text-gray-600">File selected:</p>
                  <p className="font-semibold text-gray-900">{fileName}</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-sm text-gray-500 mt-6 text-center">
            Accepted formats: PDF, DOC, DOCX, JPG, PNG
          </p>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <button 
              onClick={goBack}
              className="flex-1 px-6 py-3 rounded-lg border-2 border-[#001a70] text-[#001a70] font-semibold hover:bg-gray-50 transition-all duration-200"
            >
              ← Back
            </button>
            <button 
              onClick={handleNext}
              className="flex-1 px-6 py-3 rounded-lg bg-[#001a70] text-white font-semibold hover:shadow-lg transition-all duration-200"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}