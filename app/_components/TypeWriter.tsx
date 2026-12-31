"use client";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export function TypewriterEffectSmoothDemo() {
  const words = [
    { text: "Discover" },
    { text: "College" },
    { text: "Events" },
    { text: "with" },
    {
      text: "Event Verse.",
      className: "text-blue-600 dark:text-blue-500",
    },
  ];

  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center rounded-3xl border border-neutral-200 bg-neutral-50/80 px-6 py-16 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/50">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-neutral-500 sm:text-sm dark:text-neutral-400">
          Your campus. Your events. One powerful platform.
        </p>

        <TypewriterEffectSmooth words={words} />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <SignInButton mode="modal">
            <button className="h-11 w-44 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-700">
              Explore Events
            </button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button className="h-11 w-44 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800">
              Sign Up Free
            </button>
          </SignUpButton>
        </div>
      </div>
    </section>
  );
}
