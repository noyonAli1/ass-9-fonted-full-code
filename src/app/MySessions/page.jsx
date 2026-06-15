"use client";

import React, { useEffect, useState } from "react";

const BookPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://backend-jet-ten-19.vercel.app/newbook"
      );

      const result = await response.json();

      const updatedData = result.map(
        (item, index) => ({
          ...item,
          student: "Siam Hossain",
          email: "siam@gmail.com",
          status:
            index % 2 === 0
              ? "Confirmed"
              : "Pending",
        })
      );

      setData(updatedData);
    };

    fetchData();
  }, []);

  // Cancel Button
  const handleCancel = (id) => {
    const updatedData = data.map(
      (item) =>
        item._id === id
          ? {
              ...item,
              status: "Canceled",
            }
          : item
    );

    setData(updatedData);
  };

  // Status Color
  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700 border border-green-300";

      case "Pending":
        return "bg-yellow-100 text-yellow-700 border border-yellow-300";

      case "Canceled":
        return "bg-gray-100 text-gray-500 border border-gray-300";

      default:
        return "";
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-3 sm:p-5 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-lg p-4 sm:p-6">

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center sm:text-left">
          My Booked Sessions
        </h1>

        {/* MOBILE CARD VIEW */}
        <div className="block lg:hidden space-y-4">
          {data.map((item) => (
            <div
              key={item._id}
              className="bg-white border rounded-2xl shadow-sm p-4"
            >
              {/* Image + Tutor */}
              <div className="flex items-center gap-3">
                <img
                  src={item.photo}
                  alt={item.tutorName}
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                />

                <div>
                  <h2 className="font-semibold text-gray-800 text-lg">
                    {item.tutorName}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {item.subject}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <span className="font-semibold">
                    Student:
                  </span>{" "}
                  {item.student}
                </p>

                <p className="break-all">
                  <span className="font-semibold">
                    Email:
                  </span>{" "}
                  {item.email}
                </p>

                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    Status:
                  </span>

                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              {/* Button */}
              <button
                disabled={
                  item.status === "Canceled"
                }
                onClick={() =>
                  handleCancel(item._id)
                }
                className={`w-full mt-4 px-5 py-2 rounded-xl font-medium transition
                ${
                  item.status === "Canceled"
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "border border-red-300 text-red-500 hover:bg-red-50"
                }`}
              >
                Cancel
              </button>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full min-w-[900px]">

            {/* Table Head */}
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="pb-4">Tutor</th>
                <th className="pb-4">Student</th>
                <th className="pb-4">Email</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-center">
                  Action
                </th>
              </tr>
            </thead>

            {/* Table Body */}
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
                        className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
                      />

                      <div>
                        <h2 className="font-semibold text-gray-800">
                          {item.tutorName}
                        </h2>

                        <p className="text-sm text-gray-500">
                          {item.subject}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Student */}
                  <td className="text-gray-700">
                    {item.student}
                  </td>

                  {/* Email */}
                  <td className="text-gray-700">
                    {item.email}
                  </td>

                  {/* Status */}
                  <td>
                    <span
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="text-center">
                    <button
                      disabled={
                        item.status ===
                        "Canceled"
                      }
                      onClick={() =>
                        handleCancel(item._id)
                      }
                      className={`px-5 py-2 rounded-lg border font-medium transition
                      ${
                        item.status ===
                        "Canceled"
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : "border-red-300 text-red-500 hover:bg-red-50"
                      }`}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <p className="mt-5 text-sm text-gray-500 text-center sm:text-left">
          Showing 1 to {data.length} of{" "}
          {data.length} bookings
        </p>
      </div>
    </div>
  );
};

export default BookPage;