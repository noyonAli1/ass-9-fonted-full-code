"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Moon,
    Sun,
    Menu,
    X,
    ChevronDown,
    Image
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
    const pathname = usePathname();

    const [darkMode, setDarkMode] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const dropdownRef = useRef(null);

    // Theme Change
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [darkMode]);

    // Outside click close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Tutors", path: "/tutors" },
        { name: "Add Tutor", path: "/AddTutor" },
        { name: "My Tutors", path: "/BookNow" },
        { name: "My Sessions", path: "/MySessions" },
    ];

    const { data: session } = authClient.useSession();
    const user = session?.user;

    const getInitial = (name) =>
        name?.charAt(0)?.toUpperCase() || "U";

    const handleLogout = async () => {
        await authClient.signOut();
    };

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
                                    Medi <span className="text-blue-600">Queue</span>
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
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">

                            {/* Theme */}
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center"
                            >
                                {darkMode ? (
                                    <Sun className="text-yellow-400" size={22} />
                                ) : (
                                    <Moon className="text-slate-700" size={22} />
                                )}
                            </button>

                            {/* USER SECTION */}
                            {user && (
                                <div
                                    ref={dropdownRef}
                                    className="relative flex items-center gap-2"
                                >
                                    {/* Profile */}
                                    <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-blue-500 flex items-center justify-center bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-lg">
                                        {user?.image ? (
                                            <img
                                                src={user.image}
                                                className="w-full h-full object-cover"
                                                alt="profile"
                                                referrerPolicy="no-reffer"
                                            />
                                        ) : (
                                            getInitial(user?.name)
                                        )}
                                    </div>

                                    {/* Dropdown Button */}
                                    <button
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center"
                                    >
                                        <ChevronDown
                                            size={18}
                                            className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {/* Dropdown */}
                                    {dropdownOpen && (
                                        <div className="absolute top-14 right-0 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl overflow-hidden z-50">

                                            <div className="p-5 border-b">
                                                <p className="font-bold">
                                                    {user?.name || "User"}
                                                </p>
                                                <p className="text-sm text-gray-500 break-all">
                                                    {user?.email}
                                                </p>
                                            </div>





                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-5 py-4 text-red-500 hover:bg-red-50"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* LOGIN / REGISTER (desktop only) */}
                            {!user && (
                                <div className="hidden lg:flex items-center gap-3">
                                    <Link href="/signin">
                                        <button className="px-6 py-2.5 border-2 border-blue-600 text-blue-600 rounded-full">
                                            Login
                                        </button>
                                    </Link>

                                    <Link href="/signup">
                                        <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-full">
                                            Register
                                        </button>
                                    </Link>
                                </div>
                            )}

                            {/* 🔥 MOBILE MENU ICON (ALWAYS VISIBLE FIXED) */}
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

            {/* MOBILE MENU */}
            <div className={`fixed top-0 right-0 h-screen w-[300px] bg-white dark:bg-[#020617] z-[100] shadow-2xl transition-transform duration-500 ${mobileMenu ? "translate-x-0" : "translate-x-full"}`}>

                <div className="flex items-center justify-between p-5 border-b">
                    <h1 className="text-xl font-bold">Menu</h1>
                    <button onClick={() => setMobileMenu(false)}>
                        <X />
                    </button>
                </div>

                <div className="flex flex-col gap-3 p-5">

                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            onClick={() => setMobileMenu(false)}
                            className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-900"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {!user && (
                        <>
                            <Link href="/signin">
                                <button className="w-full py-3 border rounded-xl text-blue-600 border-blue-600">
                                    Login
                                </button>
                            </Link>

                            <Link href="/signup">
                                <button className="w-full py-3 bg-blue-600 text-white rounded-xl">
                                    Register
                                </button>
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* OVERLAY */}
            {mobileMenu && (
                <div
                    onClick={() => setMobileMenu(false)}
                    className="fixed inset-0 bg-black/40 z-40"
                />
            )}
        </>
    );
};

export default Navbar;