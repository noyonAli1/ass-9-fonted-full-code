"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
    const pathname = usePathname();

    const [darkMode, setDarkMode] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    // theme change
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    const navLinks = [
        {
            name: "Home",
            path: "/",
        },
        {
            name: "Tutors",
            path: "/tutors",
        },
        {
            name: "Add Tutor",
            path: "/AddTutor",
        },
        {
            name: "My Tutors",
            path: "/BookNow",
        },
        {
            name: "My Sessions",
            path: "/MySessions",
        },
    ];

    return (
        <>
            <nav className="sticky top-0 z-50 bg-white dark:bg-[#020617] border-b border-slate-200 dark:border-slate-800 transition-all duration-300">

                <div className="max-w-7xl mx-auto px-5">

                    <div className="h-20 flex items-center justify-between">

                        {/* Logo */}
                        <Link href="/">
                            <div className="flex items-center gap-2 cursor-pointer">

                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                                    🎓
                                </div>

                                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                                    Medi<span className="text-blue-600">Queue</span>
                                </h1>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center gap-3 bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-full">

                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all duration-300
                  
                  ${pathname === link.path
                                            ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg"
                                            : "text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800"
                                        }
                  `}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">

                            {/* Theme Button */}
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center transition-all duration-300 hover:scale-110"
                            >
                                {darkMode ? (
                                    <Sun className="text-yellow-400" size={22} />
                                ) : (
                                    <Moon className="text-slate-700" size={22} />
                                )}
                            </button>

                            {/* Desktop Buttons */}
                            <div className="hidden lg:flex items-center gap-3">

                                <Link href="/signin">
                                    <button className="px-6 py-2.5 rounded-full border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
                                        Login
                                    </button>
                                </Link>

                                <Link href="/signup">
                                    <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300">
                                        Register
                                    </button>
                                </Link>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenu(true)}
                                className="lg:hidden w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center"
                            >
                                <Menu className="text-slate-700 dark:text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 right-0 h-screen w-[300px] bg-white dark:bg-[#020617] z-[100] shadow-2xl transition-all duration-500
        
        ${mobileMenu ? "translate-x-0" : "translate-x-full"}
        `}
            >

                {/* Top */}
                <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800">

                    <div className="flex items-center gap-2">

                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold">
                            🎓
                        </div>

                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                            Medi<span className="text-blue-600">Queue</span>
                        </h1>
                    </div>

                    {/* Close */}
                    <button
                        onClick={() => setMobileMenu(false)}
                        className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center"
                    >
                        <X className="text-slate-700 dark:text-white" />
                    </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-3 p-5">

                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            onClick={() => setMobileMenu(false)}
                            className={`px-5 py-3 rounded-2xl font-semibold transition-all duration-300
                
                ${pathname === link.path
                                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                                    : "text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900"
                                }
              `}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Mobile Login */}
                    <Link href="/signin">
                        <button className="w-full mt-5 px-6 py-3 rounded-2xl border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
                           Login
                        </button>
                    </Link>

                    {/* Mobile Register */}
                    <Link href="/signup">
                        <button className="w-full mt-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg">
                            Register
                        </button>
                    </Link>
                </div>
            </div>

            {/* Overlay */}
            {mobileMenu && (
                <div
                    onClick={() => setMobileMenu(false)}
                    className="fixed inset-0 bg-black/40 z-50 lg:hidden"
                ></div>
            )}
        </>
    );
};

export default Navbar;