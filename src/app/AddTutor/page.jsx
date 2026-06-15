"use client";

import { authClient } from "@/lib/auth-client";
import React from "react";
import { toast } from "react-toastify";

const Page = () => {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const tutorData = Object.fromEntries(formData.entries());

    console.log("Submitted Tutor Data:", tutorData);


const  {data:tokenData} = await authClient.token()
 console.log(tokenData);
 



    const res = await fetch('https://backend-jet-ten-19.vercel.app/allbook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `Bearer ${tokenData?.token}`
      },
      body: JSON.stringify(tutorData)
    });
           toast.success("Tutor Added Successfully !");
             e.target.reset();
   
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-6">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-5xl bg-[#181818] border border-gray-800 rounded-[30px] shadow-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-5"
      >

        {/* Tutor Name */}
        <input
          name="tutorName"
          type="text"
          placeholder="Tutor Name"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 placeholder:text-gray-400 focus:border-purple-500"
        />

        {/* Photo URL */}
        <input
          name="photo"
          type="text"
          placeholder="Photo URL"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 placeholder:text-gray-400 focus:border-purple-500"
        />

        {/* Subject */}
        <select
          name="subject"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Select Subject</option>
          <option>Biology</option>
          <option>English Literature</option>
          <option>Higher Mathematics</option>
          <option>ICT</option>
          <option>Accounting</option>
          <option>Chemistry</option>
          <option>Physics</option>
          <option>Economics</option>
          <option>Mathematics</option>
          <option>Sociology</option>
        </select>

        {/* Teaching Mode */}
        <select
          name="teachingMode"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Teaching Mode</option>
          <option>Online</option>
          <option>Offline</option>
          <option>Both</option>
        </select>

        {/* Available Days */}
        <select
          name="availableDays"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Available Days</option>
          <option>Sun - Tue</option>
          <option>Sun - Wed</option>
          <option>Sun - Thu</option>
          <option>Mon - Thu</option>
          <option>Mon - Wed</option>
          <option>Fri - Sat</option>
          <option>Sat - Tue</option>
          <option>Sat - Wed</option>
          <option>Sat - Thu</option>
        </select>

        {/* Available Time */}
        <select
          name="availableTime"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Available Time Slot</option>
          <option>3:00 PM - 5:00 PM</option>
          <option>4:00 PM - 6:00 PM</option>
          <option>4:00 PM - 6:30 PM</option>
          <option>5:30 PM - 8:30 PM</option>
          <option>6:00 PM - 8:00 PM</option>
          <option>6:30 PM - 8:30 PM</option>
          <option>7:00 PM - 9:30 PM</option>
          <option>9:00 AM - 12:00 PM</option>
        </select>

        {/* Hourly Fee */}
        <select
          name="hourlyFee"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Hourly Fee</option>
          <option value="18">18 BDT</option>
          <option value="19">19 BDT</option>
          <option value="20">20 BDT</option>
          <option value="22">22 BDT</option>
          <option value="24">24 BDT</option>
          <option value="25">25 BDT</option>
          <option value="26">26 BDT</option>
          <option value="28">28 BDT</option>
          <option value="32">32 BDT</option>
        </select>

        {/* Total Slot */}
        <select
          name="totalSlot"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Total Slot</option>
          <option value="6">6 Slots</option>
          <option value="7">7 Slots</option>
          <option value="8">8 Slots</option>
          <option value="10">10 Slots</option>
          <option value="11">11 Slots</option>
          <option value="12">12 Slots</option>
          <option value="14">14 Slots</option>
          <option value="15">15 Slots</option>
          <option value="16">16 Slots</option>
          <option value="20">20 Slots</option>
        </select>

        {/* Session Start Date */}
        <input
          name="sessionStartDate"
          type="date"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        />

        {/* Institution */}
        <select
          name="institution"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Institution</option>
          <option>BUET</option>
          <option>NSU</option>
          <option>KUET</option>
          <option>SUST</option>
          <option>BRAC University</option>
          <option>Dhaka University</option>
          <option>Dhaka Medical College</option>
          <option>Jahangirnagar University</option>
          <option>Chittagong University</option>
        </select>

        {/* Experience */}
        <select
          name="experience"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Experience</option>
          <option>2 Years Experience</option>
          <option>3 Years Experience</option>
          <option>4 Years Experience</option>
          <option>5 Years Experience</option>
          <option>6 Years Experience</option>
          <option>7 Years Experience</option>
          <option>9 Years Experience</option>
        </select>

        {/* Location */}
        <select
          name="location"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 focus:border-purple-500"
        >
          <option value="">Location</option>
          <option>Dhaka, Bangladesh</option>
          <option>Savar, Bangladesh</option>
          <option>Chattogram, Bangladesh</option>
          <option>Khulna, Bangladesh</option>
          <option>Sylhet, Bangladesh</option>
        </select>

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Tutor Email"
          className="w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 placeholder:text-gray-400 focus:border-purple-500"
        />

        {/* Description */}
        <textarea
          name="description"
          rows="5"
          placeholder="Tutor Description"
          className="md:col-span-2 w-full bg-[#242424] text-white rounded-2xl px-5 py-4 outline-none border border-gray-700 placeholder:text-gray-400 resize-none focus:border-purple-500"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02] duration-300 text-white py-4 rounded-2xl font-semibold text-lg"
        >
          Submit Tutor
        </button>

      </form>
    </div>
  );
};

export default Page;