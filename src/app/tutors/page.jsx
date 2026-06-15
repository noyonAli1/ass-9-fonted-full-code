"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

const TutorsPage = () => {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchName, setSearchName] = useState("");
  const [filterSubject, setFilterSubject] = useState("");
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const response = await fetch("https://backend-jet-ten-19.vercel.app/allbook");
        if (!response.ok) {
          throw new Error("Failed to fetch tutors");
        }
        const data = await response.json();
        setTutors(data);
        
        // Extract unique subjects
        const uniqueSubjects = [...new Set(data.map(t => t.subject))];
        setSubjects(uniqueSubjects);
        
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchTutors();
  }, []);

  // Compute filtered tutors without setState
  const filteredTutors = useMemo(() => {
    let results = tutors;

    // Filter by name
    if (searchName) {
      results = results.filter(tutor =>
        tutor.tutorName.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    // Filter by subject
    if (filterSubject) {
      results = results.filter(tutor =>
        tutor.subject === filterSubject
      );
    }

    return results;
  }, [searchName, filterSubject, tutors]);

  if (loading) return <div className="text-center py-40 text-gray-400">Loading tutors...</div>;
  if (error) return <div className="text-center py-40 text-red-400">Error: {error}</div>;

  return (
    <section className="min-h-screen bg-black py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-2">Search and filter available tutors.</h1>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <input
            type="text"
            placeholder="Search by name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-white px-4 py-3 rounded-lg placeholder-gray-500 focus:outline-none focus:border-purple-600"
          />
          
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="bg-gray-900 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-purple-600"
          >
            <option value="">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

          <div className="text-gray-400 text-sm flex items-center">
            Found {filteredTutors.length} tutor{filteredTutors.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Tutors Grid */}
        {filteredTutors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTutors.map((tutor, index) => {
              const tutorId = tutor._id?.toString() || tutor.id?.toString() || index.toString();
              return (
                <div key={tutorId} className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  {/* Tutor Photo with Subject Badge */}
                  <div className="relative w-full h-48 bg-gray-700 flex items-center justify-center overflow-hidden">
                    <Image
                      src={tutor.photo || "https://via.placeholder.com/400x300?text=No+Image"}
                      alt={tutor.tutorName || "Tutor"}
                      fill
                      className="object-cover w-full h-full"
                      unoptimized
                    />
                    {/* Subject Badge */}
                    <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {tutor.subject || "Subject"}
                    </div>
                    {/* Teaching Mode Badge */}
                    <div className="absolute top-3 right-3 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {tutor.teachingMode || "Online"}
                    </div>
                  </div>

                  {/* Tutor Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{tutor.tutorName || "Tutor Name"}</h3>
                    <p className="text-gray-400 text-sm mb-4">{tutor.institution || "Private Tutor"}</p>

                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-4">{tutor.description || "No description available."}</p>

                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      <span className="text-yellow-400">★</span>
                      <span className="text-white ml-1 font-semibold">
                        4.8 <span className="text-gray-400 text-sm">(100 reviews)</span>
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 text-sm text-gray-300 mb-4">
                      <p>
                        <span className="font-semibold">Days:</span> {tutor.availableDays || "N/A"}
                      </p>
                      <p>
                        <span className="font-semibold">Time:</span> {tutor.availableTime || "N/A"}
                      </p>
                      <p>
                        <span className="font-semibold">Fee:</span> <span className="text-cyan-400 font-bold">${tutor.hourlyFee || "0"}/hr</span>
                      </p>
                      <p>
                        <span className="font-semibold">Available Slots:</span> {tutor.totalSlot || "—"}
                      </p>
                      <p>
                        <span className="font-semibold">Experience:</span> {tutor.experience || "Not specified"}
                      </p>
                    </div>

                    {/* View Details Button */}
                    <Link
                    href={`/tutors/${tutorId}`}
                      className="w-full inline-flex justify-center bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No tutors found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TutorsPage;
