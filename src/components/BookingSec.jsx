"use client";

import { toast } from "react-toastify";

const BookButton = ({ tutor }) => {

    const handleBooking = async () => {

        const bookingData = {
            tutorId: tutor._id,
            tutorName: tutor.tutorName,
            subject: tutor.subject,
            photo: tutor.photo,
            institution: tutor.institution,
            experience: tutor.experience,
            location: tutor.location,
            hourlyFee: tutor.hourlyFee,
            availableDays: tutor.availableDays,
            availableTime: tutor.availableTime,
            totalSlot: tutor.totalSlot,
            sessionStartDate: tutor.sessionStartDate,
            teachingMode: tutor.teachingMode,
            description: tutor.description,
        };

        console.log("Booking Data:", bookingData);

        const res = await fetch(
            "https://backend-jet-ten-19.vercel.app/newbook",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bookingData),
            }
        );

        const data = await res.json();

        console.log(data);

        if (data.insertedId) {
            toast.success(
                "Booking Successful!"
            );
        }
    };

    return (
        <button
            onClick={handleBooking}
            className="w-full cursor-pointer mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-medium hover:opacity-90 transition"
        >
            Book Session
        </button>
    );
};

export default BookButton;