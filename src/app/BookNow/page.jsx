"use client";
import DeletePage from "@/components/Delete";
import EditPage from "../../components/Edit";

import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

const BookPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "http://localhost:5000/newbook"
      );
      const result = await response.json();
      setData(result);
    };

    fetchData();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen p-3 sm:p-5 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-4 sm:p-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center sm:text-left">
            My Tutors
          </h1>

          <button className="w-full sm:w-auto bg-purple-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-purple-700 transition">
            + Add Tutor
          </button>
        </div>

        {/* Mobile Card View */}
        <div className="block lg:hidden space-y-4">
          {data.map((item) => (
            <div
              key={item._id}
              className="bg-white border rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.photo}
                  alt={item.tutorName}
                  className="w-16 h-16 rounded-full object-cover border"
                />

                <div>
                  <h2 className="font-semibold text-gray-800 text-lg">
                    {item.tutorName}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {item.location}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <span className="font-semibold">
                    Subject:
                  </span>{" "}
                  {item.subject}
                </p>

                <p>
                  <span className="font-semibold">
                    Experience:
                  </span>{" "}
                  {item.experience}
                </p>

                <p>
                  <span className="font-semibold">
                    Slots:
                  </span>{" "}
                  {item.totalSlot}
                </p>

                <p>
                  <span className="font-semibold">
                    Fee:
                  </span>{" "}
                  ${item.hourlyFee}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <EditPage item={item} />

                <DeletePage item={item} />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-4">Tutor</th>
                <th className="pb-4">Subject</th>
                <th className="pb-4">Experience</th>
                <th className="pb-4">Slots</th>
                <th className="pb-4">Fee ($)</th>
                <th className="pb-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* Tutor */}
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.photo}
                        alt={item.tutorName}
                        className="w-14 h-14 rounded-full object-cover border"
                      />

                      <div>
                        <h2 className="font-semibold text-gray-800">
                          {item.tutorName}
                        </h2>

                        <p className="text-sm text-gray-500">
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Subject */}
                  <td className="text-gray-700 font-medium">
                    {item.subject}
                  </td>

                  {/* Experience */}
                  <td className="text-gray-700">
                    {item.experience}
                  </td>

                  {/* Slot */}
                  <td className="text-gray-700">
                    {item.totalSlot}
                  </td>

                  {/* Fee */}
                  <td className="font-semibold text-gray-800">
                    ${item.hourlyFee}
                  </td>

                  {/* Action Buttons */}
                  <td>
                    <div className="flex justify-center gap-3">
                      <EditPage item={item} />

                     <DeletePage item={item} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500 mt-5 text-center sm:text-left">
          Showing 1 to {data.length} of{" "}
          {data.length} tutors
        </p>
      </div>
    </div>
  );
};

export default BookPage;