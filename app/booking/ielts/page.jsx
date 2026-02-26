"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function IELTSPage() {
  const router = useRouter();
  const { setBooking } = useBooking();

  const [selectedType, setSelectedType] = useState("");
  const [selectedModule, setSelectedModule] = useState("");

  function handleSelect(type) {
    setSelectedType(type);
    setSelectedModule("");
  }

  function goBack() {
  router.back();
}

  function handleContinue() {
    if (!selectedType || !selectedModule) return;

    setBooking((prev) => ({
      ...prev,
      category: "IELTS",
      testType: selectedType,
      moduleType: selectedModule,
    }));

    router.push("/booking/appointment");
  }

  const modules = [
    { name: "General" },
    { name: "Academic" },
  ];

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
            IELTS Booking
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Select your IELTS test type.
          </p>
        </div>

        {/* Test Type Cards */}
        <div className="space-y-6">

          {/* STANDARD CARD */}
          <div
            onClick={() => handleSelect("Standard")}
            className={`border rounded-xl p-6 cursor-pointer transition-all duration-300 ${
              selectedType === "Standard"
                ? "border-[#001a70] shadow-lg"
                : "border-gray-200 hover:shadow-md"
            }`}
          >
            <h3 className="text-lg font-semibold text-gray-900">
              Standard IELTS
            </h3>
            <p className="text-sm text-gray-500">
              Regular IELTS test for study, work, or migration.
            </p>

            {/* Dropdown Modules */}
            {selectedType === "Standard" && (
              <div className="mt-4 space-y-3">
                {modules.map((mod) => (
                  <button
                    key={mod.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedModule(mod.name);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                      selectedModule === mod.name
                        ? "bg-[#001a70] text-white border-[#001a70]"
                        : "border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {mod.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* UKVI CARD */}
          <div
            onClick={() => handleSelect("UKVI")}
            className={`border rounded-xl p-6 cursor-pointer transition-all duration-300 ${
              selectedType === "UKVI"
                ? "border-[#001a70] shadow-lg"
                : "border-gray-200 hover:shadow-md"
            }`}
          >
            <h3 className="text-lg font-semibold text-gray-900">
              IELTS for UKVI
            </h3>
            <p className="text-sm text-gray-500">
              Secure English Language Test approved for UK visas.
            </p>

            {/* Dropdown Modules */}
            {selectedType === "UKVI" && (
              <div className="mt-4 space-y-3">
                {modules.map((mod) => (
                  <button
                    key={mod.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedModule(mod.name);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                      selectedModule === mod.name
                        ? "bg-[#001a70] text-white border-[#001a70]"
                        : "border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {mod.name}
                  </button>
                ))}
              </div>
            )}
          </div>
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
    disabled={!selectedType || !selectedModule}
    className="flex-1 px-6 py-3 rounded-lg bg-[#001a70] text-white font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
  >
    Continue →
  </button>
</div>
      </div>
    </div>
  );
}