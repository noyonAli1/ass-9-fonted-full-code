"use client";

import Image from "next/image";

// Inline icons (Riya icons style)
const RiyaCalendar = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
  </svg>
);

const RiyaClock = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 8v5l4 2" />
  </svg>
);

const RiyaShield = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 12l4-4-1.5-1.5L12 9 9.5 6.5 8 8l4 4z" />
  </svg>
);

const RiyaWallet = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 1L3 5v6c0 5 4 9 9 9s9-4 9-9V5l-9-4z" />
  </svg>
);

const RiyaComment = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const RiyaHeadset = () => (
  <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 22a10 10 0 100-20 10 10 0 000 20z" />
  </svg>
);

const features = [
  { icon: RiyaCalendar, title: "Easy Booking", description: "Book your favorite tutor in just a few clicks." },
  { icon: RiyaClock, title: "Flexible Schedule", description: "Choose time slots that fit your availability." },
  { icon: RiyaShield, title: "Verified Tutors", description: "Learn from qualified and experienced educators." },
  { icon: RiyaWallet, title: "Transparent Pricing", description: "No hidden fees. Pay only for what you book." },
  { icon: RiyaComment, title: "Instant Confirmation", description: "Get instant confirmation and your session token." },
  { icon: RiyaHeadset, title: "24/7 Support", description: "We are here to help you anytime you need." },
];

export default function WhyStudentsLove() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-24 text-white">
      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold md:text-5xl">
            Why Students Love{" "}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              MediQueue
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            We make tutor booking simple, flexible, and effective for everyone.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 items-center">
          {/* Left side feature cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6 transition hover:-translate-y-2 hover:bg-white/[0.1]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600/20 text-2xl text-purple-300 transition group-hover:scale-110 group-hover:text-white">
                  <feature.icon />
                </div>
                <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Right side image + stats */}
          <div className="relative w-full max-w-[550px] mx-auto h-[360px] sm:h-[420px] lg:h-[440px]">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/10 blur-2xl" />

            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/section.jpg"
                alt="Girl studying with books"
                fill
                className="object-cover"
              />
            </div>

            {/* Stats */}
            <div className="absolute top-4 left-4 rounded-xl bg-black/80 p-3 text-white">
              <h4 className="font-bold text-xl">500+</h4>
              <p className="text-xs">Expert Tutors</p>
            </div>
            <div className="absolute top-44 right-4 rounded-xl bg-black/80 p-3 text-white">
              <h4 className="font-bold text-xl">1200+</h4>
              <p className="text-xs">Sessions Booked</p>
            </div>
            <div className="absolute bottom-4 left-4 rounded-xl bg-black/80 p-3 text-white">
              <h4 className="font-bold text-xl">98%</h4>
              <p className="text-xs">Student Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}