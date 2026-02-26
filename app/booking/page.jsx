"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBooking } from "../../context/BookingContext";

export default function BookingPage() {
  const router = useRouter();
  const { setBooking } = useBooking();

  const categories = [
    {
      id: 1,
      name: "IELTS",
      description: "International English Language Testing System",
    },
    {
      id: 2,
      name: "AHA TRAINING",
      description: "American Heart Association",
    },
  ];

  function selectCategory(category) {
  setBooking((prev) => ({ ...prev, category }));

  if (category.name === "IELTS") {
    router.push("/booking/ielts");
  } else {
    router.push("/booking/aha");
  }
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
          <h1 className="text-3xl font-bold text-[#001a70] mb-4">Book Your Class</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Choose a class to see available dates, times, slots, and booking instructions.
          </p>
        </div>

        {/* Category Selector */}
        <div>
          <h2 className="text-xl font-semibold text-[#001a70] mb-6 flex items-center justify-center gap-2">
            📅 Select Category
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat)}
                className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.description}</p>
                </div>
                <div
                  className="mt-4 self-center px-7 py-2 rounded-full text-white text-sm font-medium transition-all duration-200 hover:shadow-lg"
                  style={{ backgroundColor: "#001a70" }}
                >
                  SELECT
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}