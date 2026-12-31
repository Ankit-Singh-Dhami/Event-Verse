"use client";
import React from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { EncryptedText } from "@/components/ui/encrypted-text";

const content = [
  {
    title: "RC Innovation Club",
    description:
      "The RC Innovation Club focuses on robotics, technology, and hands-on innovation. Students collaborate on real-world tech projects, participate in competitions, and build creative solutions that solve practical problems.",
    content: (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
          width={400}
          height={400}
          className="h-full w-full object-cover opacity-90 transition duration-500 hover:scale-105"
          alt="RC Innovation Club robotics"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 text-left">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
            Tech &amp; Robotics
          </span>
          <span className="text-lg font-bold">RC Innovation Club</span>
        </div>
      </div>
    ),
  },
  {
    title: "RC E-Cell",
    description:
      "The RC Entrepreneurship Cell empowers students to develop startup ideas, pitch business models, and connect with industry mentors. From idea validation to execution, E-Cell supports future entrepreneurs.",
    content: (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
          width={400}
          height={400}
          className="h-full w-full object-cover opacity-90 transition duration-500 hover:scale-105"
          alt="RC E-Cell startup pitch"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 text-left">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
            Startups &amp; Pitching
          </span>
          <span className="text-lg font-bold">RC E-Cell</span>
        </div>
      </div>
    ),
  },
  {
    title: "National Service Scheme (NSS)",
    description:
      "NSS encourages students to contribute to society through community service, awareness drives, cleanliness campaigns, and social initiatives. It builds leadership, responsibility, and social commitment.",
    content: (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80"
          width={400}
          height={400}
          className="h-full w-full object-cover opacity-90 transition duration-500 hover:scale-105"
          alt="NSS community service"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 text-left">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-amber-300">
            Community &amp; Impact
          </span>
          <span className="text-lg font-bold">NSS Activities</span>
        </div>
      </div>
    ),
  },
  {
    title: "Sports Club",
    description:
      "The Sports Club promotes physical fitness, teamwork, and competitive spirit. From inter-college tournaments to annual sports meets, students get opportunities to excel in cricket, football, athletics, and more.",
    content: (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
          width={400}
          height={400}
          className="h-full w-full object-cover opacity-90 transition duration-500 hover:scale-105"
          alt="College sports meet"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 text-left">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-blue-300">
            Athletics &amp; Teamwork
          </span>
          <span className="text-lg font-bold">Sports Club</span>
        </div>
      </div>
    ),
  },
];

export function EventOrganizers() {
  return (
    <section id="organizers" className="w-full py-20">
      <div className="mx-auto mb-12 max-w-7xl px-4 text-center md:px-8 lg:px-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Powered By Campus Communities
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
          <EncryptedText
            text="Event Organizers"
            encryptedClassName="text-neutral-500"
            revealedClassName="dark:text-white text-black"
            revealDelayMs={50}
          />
        </h2>
      </div>

      <StickyScroll content={content} />
    </section>
  );
}
