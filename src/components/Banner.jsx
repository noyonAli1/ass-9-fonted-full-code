"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const slides = [
    {
        image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
        title: "Find the perfect tutor for your success",
        description:
            "Learn from the best tutors anytime and anywhere with modern online learning.",
    },

    {
        image:
            "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1600&auto=format&fit=crop",
        title: "Upgrade your learning experience",
        description:
            "Book expert tutors easily and improve your academic performance quickly.",
    },

    {
        image:
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop",
        title: "Online tutoring made simple",
        description:
            "Professional tutors, flexible schedules, and smart learning tools.",
    },

    {
        image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
        title: "Build your future with knowledge",
        description:
            "Join thousands of students learning smarter with MediQueue.",
    },
];

const Banner = () => {
    const [current, setCurrent] = useState(0);

    // Auto Slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) =>
                prev === slides.length - 1 ? 0 : prev + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Next Slide
    const nextSlide = () => {
        setCurrent((prev) =>
            prev === slides.length - 1 ? 0 : prev + 1
        );
    };

    // Prev Slide
    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    return (
        <section className="relative w-full h-[80vh] sm:h-[75vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">

            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out
                    
                    ${index === current
                            ? "opacity-100 scale-100 z-10"
                            : "opacity-0 scale-105 z-0"
                        }
                    `}
                >

                    {/* Image */}
                    <Image
                        src={slide.image}
                        alt="banner"
                        fill
                        className="object-cover brightness-[0.55]"
                        unoptimized
                    />

                    {/* Smooth Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60"></div>

                    {/* Extra Blur Layer */}
                    <div className="absolute inset-0 backdrop-blur-[1px]"></div>

                </div>
            ))}

            {/* Content */}
            <div className="relative z-20 h-full flex items-center justify-center text-center px-4 sm:px-6 lg:px-12">

                <div className="max-w-4xl">

                    {/* Small Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm mb-6">

                        ✨ Smart Online Learning Platform

                    </div>

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight">

                        {slides[current].title}

                    </h1>

                    {/* Description */}
                    <p className="mt-5 text-sm sm:text-base md:text-lg text-slate-200 leading-7 md:leading-8 max-w-3xl mx-auto">

                        {slides[current].description}

                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">

                        <Link href={'/tutors'} className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-2xl hover:scale-105 transition-all duration-300">

                            Explore Tutors

                        </Link>

                        <button className="px-8 py-4 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-md text-white font-semibold hover:bg-white hover:text-black transition-all duration-300">

                            Become a Tutor

                        </button>

                    </div>

                </div>
            </div>

            {/* Left Arrow */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-7 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
            >
                <ChevronLeft size={28} />
            </button>

            {/* Right Arrow */}
            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-7 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
            >
                <ChevronRight size={28} />
            </button>

            {/* Bottom Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">

                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`transition-all duration-500 rounded-full
                        
                        ${current === index
                                ? "w-10 h-3 bg-blue-500"
                                : "w-3 h-3 bg-white/50 hover:bg-white"
                            }
                        `}
                    ></button>
                ))}

            </div>

        </section>
    );
};

export default Banner;