"use client";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

const stats = [
  { label: "Active Students", value: "5,000+" },
  { label: "Events Hosted", value: "40+" },
  { label: "Official Clubs", value: "4+" },
  { label: "Certificates Issued", value: "10K+" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16 text-center">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent dark:from-blue-600/15" />

      {/* Announcement Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        Official Campus Event Platform
      </div>

      {/* Heading */}
      <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl md:text-7xl dark:text-white">
        All Your College Events.
        <br />
        <span className="mt-2 inline-block">
          <PointerHighlight>
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              One Platform.
            </span>
          </PointerHighlight>
        </span>
      </h1>

      {/* Subheading */}
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg md:text-xl dark:text-neutral-400">
        Discover upcoming fests and workshops, register in seconds, and earn
        verified digital certificates — all in one seamless experience.
      </p>

      {/* CTA Buttons */}
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <SignInButton mode="modal">
          <button className="w-48 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0">
            Explore Events
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button className="w-48 rounded-xl border border-neutral-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-neutral-900 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-white dark:hover:bg-neutral-800">
            Get Started
          </button>
        </SignUpButton>
      </div>

      {/* Stats Strip */}
      <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-6 rounded-2xl border border-neutral-200/80 bg-white/60 p-6 backdrop-blur-md sm:grid-cols-4 dark:border-neutral-800 dark:bg-neutral-900/50">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl dark:text-white">
              {stat.value}
            </span>
            <span className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
