"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const AvailableTutors = () => {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const response = await fetch("https://backend-jet-ten-19.vercel.app/allbook");
        if (!response.ok) {
          throw new Error("Failed to fetch tutors");
        }
        const data = await response.json();
        // Limit to 6 tutors
        setTutors(data.slice(0, 6));
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchTutors();
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500">Loading tutors...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-white">Available Tutors</h2>
          <Link href="/tutors" className="text-purple-400 hover:text-purple-300 font-semibold">
            View All Tutors →
          </Link>
        </div>

        {/* Tutors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutors.map((tutor, index) => {
            const tutorId = tutor._id?.toString() || tutor.id?.toString() || index.toString();
            return (
              <div key={tutorId} className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                {/* Tutor Photo with Subject Badge */}
                <div className="relative w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                  <Image
                    src={tutor.photo || "https://via.placeholder.com/400x300?text=No+Image"}
                    alt={tutor.tutorName || "Tutor"}
                    fill
                    className="object-cover w-full h-full"
                    unoptimized
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                  />
                  {/* Subject Badge */}
                  <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {tutor.subject}
                  </div>
                </div>

                {/* Tutor Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{tutor.tutorName}</h3>
                  <p className="text-gray-400 text-sm mb-4">{tutor.institution}</p>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      <span className="text-yellow-400">★</span>
                      <span className="text-white ml-1 font-semibold">
                        4.8 <span className="text-gray-400 text-sm">(100)</span>
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm text-gray-300 mb-4">
                    <p>
                      <span className="font-semibold">Days:</span> {tutor.availableDays}
                    </p>
                    <p>
                      <span className="font-semibold">Time:</span> {tutor.availableTime}
                    </p>
                    <p>
                      <span className="font-semibold">Fee:</span> ${tutor.hourlyFee}/hr
                    </p>
                    <p>
                      <span className="font-semibold">Mode:</span> {tutor.teachingMode}
                    </p>
                  </div>

                  {/* View Details Button */}
                  <Link
                    href={`/tutors/${tutorId}`}
                    className="w-full inline-flex justify-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AvailableTutors;
