"use client";

import Link from "next/link";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTimes,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="w-full">

            <div className="w-full bg-[#07152d] border border-slate-800 shadow-2xl">

                {/* Main Content */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-6 sm:px-8 py-12 text-center md:text-left">

                    {/* Logo Section */}
                    <div className="flex flex-col items-center md:items-start">

                        <div className="flex items-center gap-3 mb-5">

                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 flex items-center justify-center text-white text-xl shadow-lg">
                                🎓
                            </div>

                            <h1 className="text-2xl font-bold text-white">
                                MediQueue
                            </h1>

                        </div>

                        <p className="text-slate-300 text-sm leading-7 max-w-xs">

                            Your trusted platform to find the best tutors and
                            book sessions easily.

                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center justify-center md:justify-start gap-4 mt-7">

                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-slate-700 bg-[#0d1d3a] flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300"
                            >
                                <FaFacebookF size={16} />
                            </a>

                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-slate-700 bg-[#0d1d3a] flex items-center justify-center text-white hover:bg-pink-500 transition-all duration-300"
                            >
                                <FaInstagram size={16} />
                            </a>

                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-slate-700 bg-[#0d1d3a] flex items-center justify-center text-white hover:bg-sky-600 transition-all duration-300"
                            >
                                <FaLinkedinIn size={16} />
                            </a>

                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-slate-700 bg-[#0d1d3a] flex items-center justify-center text-white hover:bg-slate-700 transition-all duration-300"
                            >
                                <FaTimes size={16} />
                            </a>

                        </div>

                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col items-center md:items-start">

                        <h2 className="text-xl font-semibold text-white mb-5">
                            Quick Links
                        </h2>

                        <div className="flex flex-col gap-4 text-sm">

                            <Link
                                href="/"
                                className="text-slate-300 hover:text-blue-400 transition-all"
                            >
                                Home
                            </Link>

                            <Link
                                href="/book"
                                className="text-slate-300 hover:text-blue-400 transition-all"
                            >
                                Tutors
                            </Link>

                            <Link
                                href="/add-tutor"
                                className="text-slate-300 hover:text-blue-400 transition-all"
                            >
                                Add Tutor
                            </Link>

                            <Link
                                href="/my-bookings"
                                className="text-slate-300 hover:text-blue-400 transition-all"
                            >
                                My Booked Sessions
                            </Link>

                        </div>

                    </div>

                    {/* Learning Services */}
                    <div className="flex flex-col items-center md:items-start">

                        <h2 className="text-xl font-semibold text-white mb-5">
                            Learning Services
                        </h2>

                        <div className="flex flex-col gap-4 text-sm text-slate-300">

                            <p className="hover:text-blue-400 transition-all cursor-pointer">
                                Online Tutoring
                            </p>

                            <p className="hover:text-blue-400 transition-all cursor-pointer">
                                Subject Help
                            </p>

                            <p className="hover:text-blue-400 transition-all cursor-pointer">
                                Exam Preparation
                            </p>

                            <p className="hover:text-blue-400 transition-all cursor-pointer">
                                Assignments Help
                            </p>

                            <p className="hover:text-blue-400 transition-all cursor-pointer">
                                Career Guidance
                            </p>

                        </div>

                    </div>

                    {/* Contact */}
                    <div className="flex flex-col items-center md:items-start">

                        <h2 className="text-xl font-semibold text-white mb-5">
                            Contact Us
                        </h2>

                        <div className="space-y-5 text-sm text-slate-300">

                            <div>
                                <p className="text-white font-medium mb-1">
                                    Email
                                </p>

                                <p>
                                    noyon.ali713703@gmail.com
                                </p>
                            </div>

                            <div>
                                <p className="text-white font-medium mb-1">
                                    Phone
                                </p>

                                <p>
                                    +880 1304868130
                                </p>
                            </div>

                            <div>
                                <p className="text-white font-medium mb-1">
                                    Address
                                </p>

                                <p>
                                    Dhaka, Bangladesh
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-slate-800">

                    <div className="max-w-7xl mx-auto py-5 px-4 text-center text-sm text-slate-400">

                        © 2026 MediQueue. All rights reserved.

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;