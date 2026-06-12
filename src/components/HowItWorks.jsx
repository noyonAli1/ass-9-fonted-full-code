export default function HowItWorks() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">How It Works</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
            Simple steps to book the right tutor, start learning faster, and stay organized.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-xl backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20 text-2xl text-blue-300">
              1
            </div>
            <h3 className="mt-6 text-xl font-bold">Choose a Tutor</h3>
            <p className="mt-3 text-slate-300">
              Browse expert tutors by subject, rating, and availability. Pick the one that fits your goals.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-xl backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/20 text-2xl text-violet-300">
              2
            </div>
            <h3 className="mt-6 text-xl font-bold">Book Your Session</h3>
            <p className="mt-3 text-slate-300">
              Select a convenient time slot and confirm your booking instantly with transparent pricing.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-xl backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-600/20 text-2xl text-fuchsia-300">
              3
            </div>
            <h3 className="mt-6 text-xl font-bold">Start Learning</h3>
            <p className="mt-3 text-slate-300">
              Join your online lesson, track progress, and get support whenever you need it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
