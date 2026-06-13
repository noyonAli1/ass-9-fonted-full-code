"use client";
import { authClient } from "@/lib/auth-client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { FaGoogle } from "react-icons/fa";
import { toast } from "react-toastify";
const SignUpPage = () => {
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const user = Object.fromEntries(formData.entries());
        console.log(user);
        const { data, error } = await authClient.signUp.email({
            email: user.email,
            password: user.password,
            name: user.name,
            image: user.image
        });
        console.log(data, error);
        toast.success("Account created successfully!");
        if (data) {
            redirect("/");
        }

    }

    const handelGoogleSingin = async () => {
        await authClient.signIn.social({
            provider: "google"
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-4">
            <div className="w-full max-w-md">
                <div className="bg-white shadow-2xl rounded-3xl p-8">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">
                            Create Account
                        </h1>
                        <p className="text-gray-500 text-sm mt-2">
                            Join BookingSystem
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={onSubmit} className="space-y-4">

                        <div>
                            <label className="block text-gray-700 font-medium text-sm mb-2">
                                Name
                            </label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium text-sm mb-2">
                                Image URL
                            </label>
                            <input
                                name="image"
                                type="url"
                                placeholder="Enter image URL"
                                className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                                required
                            />
                        </div>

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

                        <div className="relative">
                            <label className="block text-gray-700 font-medium text-sm mb-2">
                                Password
                            </label>
                            <input
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                className="text-black w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-3.5 text-gray-500"
                            >

                            </button>
                        </div>



                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-semibold"
                        >
                            Register
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 border-t"></div>
                        <span className="px-3 text-gray-500 text-sm">or</span>
                        <div className="flex-1 border-t"></div>
                    </div>

                    {/* Google */}
                    <button onClick={handelGoogleSingin} className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-lg">
                        <FaGoogle className="text-red-500" />
                        Continue with Google
                    </button>

                    {/* Login */}
                    <p className="text-center text-gray-600 mt-6">
                        Already have an account?{" "}
                        <Link href="/signin" className="text-purple-600 font-semibold">
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default SignUpPage;