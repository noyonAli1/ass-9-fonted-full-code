// "use client"
import React from 'react';
import Link from "next/link";
import BookingSec from '@/components/BookingSec';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

const page = async ({ params }) => {
    const pagepro = await params;
    const {token} = await auth.api.getToken({
        headers: await headers()
    })
   
    console.log(token);
    
    const { id } = pagepro;
    const res = await fetch(`https://backend-jet-ten-19.vercel.app/allbook/${id}`,{
        headers:{
            authorization: `Bearer ${token}`
        }
    });
    const tutor = await res.json();
       
      
     
          

    return (
        <div className=" bg-gray-100 flex justify-center p-6">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6">

                {/* Header */}
                <div className="flex justify-between items-center border-b pb-4">
                    <h1 className="text-xl font-bold">Tutor Details</h1>
                    <Link href="/tutors" className="bg-purple-600 text-sm text-white hover:bg-purple-700 transition py-2 px-4 rounded-lg">
                        ← Back to Tutors
                    </Link>
                </div>

                {/* Main Section */}
                <div className="grid md:grid-cols-2 gap-6 mt-6">

                    {/* Image */}
                    <div className="w-full h-72 rounded-xl overflow-hidden">
                        <img
                            src={tutor.photo}
                            alt={tutor.tutorName}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Info */}
                    <div>

                        <div className="flex items-center gap-3">
                            <h2 className="text-2xl font-bold">
                                {tutor.tutorName}
                            </h2>

                            <span className="text-xs px-3 py-1 bg-purple-100 text-purple-600 rounded-full">
                                {tutor.subject}
                            </span>
                        </div>

                        <p className="text-gray-600 mt-2">
                            {tutor.institution} • {tutor.experience} experience
                        </p>

                        <p className="text-gray-600 flex items-center gap-2 mt-1">
                            📍 {tutor.location}
                        </p>

                        <p className="text-2xl font-bold text-gray-900 mt-4">
                            ৳{tutor.hourlyFee * 100} /hr
                        </p>

                        {/* Details */}
                        <div className="mt-5 space-y-2 text-gray-700 text-sm">

                            <p>⏰ Available: {tutor.availableDays} ({tutor.availableTime})</p>
                            <p>📦 Total Slots: {tutor.totalSlot}</p>
                            <p>📅 Session Start Date: {new Date(tutor.sessionStartDate).toDateString()}</p>
                            <p>💻 Teaching Mode: {tutor.teachingMode}</p>

                        </div>
                    </div>
                </div>

                {/* About */}
                <div className="mt-8 border-t pt-5">
                    <h3 className="font-semibold text-lg mb-2">About Me</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        {tutor.description}
                    </p>
                </div>

                {/* Button */}
                <BookingSec tutor={tutor}></BookingSec>
              

            </div>
        </div>
    );
};

export default page;