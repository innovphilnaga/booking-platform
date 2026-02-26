"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useState } from "react";

export default function InfoPage() {
  const router = useRouter();
  const { booking, setBooking } = useBooking();

  // Personal Info
  const [surname, setSurname] = useState(booking.surname || '');
  const [givenName, setGivenName] = useState(booking.givenName || '');
  const [middleName, setMiddleName] = useState(booking.middleName || '');
  const [dateOfBirth, setDateOfBirth] = useState(booking.dateOfBirth || '');
  const [address, setAddress] = useState({
    house: booking.address?.house || '',
    street: booking.address?.street || '',
    barangay: booking.address?.barangay || '',
    city: booking.address?.city || '',
    province: booking.address?.province || '',
    zip: booking.address?.zip || ''
  });
  const [education, setEducation] = useState(booking.education || '');
  const [profession, setProfession] = useState(booking.profession || '');

  // Contact Info
  const [email, setEmail] = useState(booking.email || '');
  const [phone, setPhone] = useState(booking.phone || '');

  const [errors, setErrors] = useState({});

  // Validate form
  function validateForm() {
    const newErrors = {};
    if (!surname.trim()) newErrors.surname = 'Surname is required';
    if (!givenName.trim()) newErrors.givenName = 'Given Name is required';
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
      // Combine full name
      const fullName = `${surname} ${givenName} ${middleName}`.trim();

      setBooking(prev => ({
        ...prev,
        name: fullName,
        surname,
        givenName,
        middleName,
        dateOfBirth,
        address,
        education,
        profession,
        email,
        phone
      }));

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
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <span className="text-gray-600">Service:</span>
            <strong className="text-gray-900">
              {typeof booking.category === "string" ? booking.category : booking.category?.name}
            </strong>
          </div>

          {booking.category === "IELTS" && booking.testType && (
            <div className="flex justify-between items-center pb-2 border-b border-gray-200">
              <span className="text-gray-600">Test Type:</span>
              <strong className="text-gray-900">{booking.testType}</strong>
            </div>
          )}

          {booking.category === "IELTS" && booking.moduleType && (
            <div className="flex justify-between items-center pb-2 border-b border-gray-200">
              <span className="text-gray-600">Module:</span>
              <strong className="text-gray-900">{booking.moduleType}</strong>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-gray-600">Date & Time:</span>
            <strong className="text-gray-900">{booking.date} at {booking.time}</strong>
          </div>
        </div>

        {/* PERSONAL INFORMATION */}
        <div className="mb-10">
          <h2 className="bg-[#001a70] text-white font-semibold px-4 py-2 rounded-md mb-6">
            PERSONAL INFORMATION
          </h2>

          {/* Full Name */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <input
              type="text"
              placeholder="Surname"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
            />
            <input
              type="text"
              placeholder="Given Name"
              value={givenName}
              onChange={(e) => setGivenName(e.target.value)}
              className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
            />
            <input
              type="text"
              placeholder="Middle Name"
              value={middleName}
              onChange={(e) => setMiddleName(e.target.value)}
              className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
            />
          </div>

          {/* Date of Birth */}
          <div className="mb-6">
            <label className="block font-medium mb-2">Date of Birth</label>
            <input
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
            />
          </div>

          {/* Address */}
          <div className="space-y-4 mb-6">
            <input
              type="text"
              placeholder="House No / Lot / Blk No."
              value={address.house}
              onChange={(e) => setAddress({ ...address, house: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg"
            />
            <input
              type="text"
              placeholder="Street Name / Subdivision"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Barangay"
                value={address.barangay}
                onChange={(e) => setAddress({ ...address, barangay: e.target.value })}
                className="border px-4 py-3 rounded-lg"
              />
              <input
                type="text"
                placeholder="City / Municipality"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className="border px-4 py-3 rounded-lg"
              />
              <input
                type="text"
                placeholder="Province"
                value={address.province}
                onChange={(e) => setAddress({ ...address, province: e.target.value })}
                className="border px-4 py-3 rounded-lg"
              />
            </div>
            <input
              type="text"
              placeholder="Zip Code"
              value={address.zip}
              onChange={(e) => setAddress({ ...address, zip: e.target.value })}
              className="w-full border px-4 py-3 rounded-lg"
            />
          </div>

          {/* Education Level */}
          <div className="mb-6">
            <label className="block font-medium mb-2">Education Level</label>
            <div className="flex flex-wrap gap-6">
              {["Secondary", "College", "Degree", "Post Graduate"].map((level) => (
                <label key={level} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="education"
                    checked={education === level}
                    onChange={() => setEducation(level)}
                  />
                  {level}
                </label>
              ))}
            </div>
          </div>

          {/* Profession */}
          <div>
            <label className="block font-medium mb-2">Current Profession</label>
            <input
              type="text"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="w-full border px-4 py-3 rounded-lg"
              placeholder="Your profession"
            />
          </div>
        </div>

        {/* CONTACT DETAILS */}
        <div className="mb-8">
          <h2 className="bg-[#001a70] text-white font-semibold px-4 py-2 rounded-md mb-6">
            CONTACT DETAILS
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block font-medium mb-2">Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Mobile Number *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#001a70]"
              />
            </div>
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