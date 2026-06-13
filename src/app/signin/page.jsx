"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FaEye, FaGoogle } from "react-icons/fa";
import { toast } from "react-toastify";
const LoginPage = () => {

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const user = Object.fromEntries(formData.entries());
        console.log(user);
        const { data, error } = await authClient.signIn.email({
            email: user.email,
            password: user.password
        });
        console.log(data, error);
        toast.success("Login successful!");
        if (data) {
            redirect("/");
        }
    };
    const handelGoogleSingin = async () => {
        await authClient.signIn.social({
            provider: "google"
        });
    };



    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl p-8">

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">
                            Login to
                        </h1>
                        <p className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mt-2">
                            BookingSystem
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                            Welcome back! Please login to continue
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={onSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 font-medium text-sm mb-2">
                                Email
                            </label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-gray-700 font-medium text-sm">
                                    Password
                                </label>

                                <Link
                                    href="#"
                                    className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                                >
                                    Forgot Password?
                                </Link>
                            </div>

                            <div className="relative">
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                                    required
                                />

                                <button
                                    type="button"
                                    className="absolute right-4 top-3.5 text-gray-500 hover:text-gray-700"
                                >
                                    <FaEye size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Login Button */}
                        <button

                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold py-3 rounded-lg hover:from-purple-700 hover:to-purple-800 transition transform hover:scale-105"
                        >
                            Login
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 border-t border-gray-300"></div>
                        <span className="px-3 text-gray-500 text-sm">or continue with</span>
                        <div className="flex-1 border-t border-gray-300"></div>
                    </div>

                    {/* Google Login */}
                    <button onClick={handelGoogleSingin}
                        type="button"
                        className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition"
                    >
                        <FaGoogle size={20} className="text-red-500" />
                        Continue with Google
                    </button>

                    {/* Sign Up */}
                    <p className="text-center text-gray-600 mt-8">
                        Dont have an account?{" "}
                        <Link href="/signup" className="text-purple-600 font-semibold hover:text-purple-700">
                            Sign up
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default LoginPage;