import React from "react";
import { Timeline } from "@/components/ui/timeline";

const imageClass =
  "h-24 w-full rounded-xl border border-neutral-200/60 object-cover shadow-md transition duration-300 hover:scale-[1.02] hover:shadow-xl md:h-44 lg:h-60 dark:border-neutral-800";

export function TimelineDemo() {
  const data = [
    {
      title: "2023",
      content: (
        <div>
          <p className="mb-8 text-sm font-normal leading-relaxed text-neutral-700 md:text-base dark:text-neutral-300">
            Launch year of <strong>Event Verse</strong>. Successfully hosted and
            managed major college cultural fests, technical workshops, and
            freshers&apos; events through our platform.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80"
              alt="cultural fest 2023"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="tech fest 2023"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80"
              alt="fresher party 2023"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
              alt="annual fest 2023"
              width={500}
              height={500}
              className={imageClass}
            />
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <p className="mb-4 text-sm font-normal leading-relaxed text-neutral-700 md:text-base dark:text-neutral-300">
            Expanded Event Verse across multiple departments. Organized
            large-scale cultural festivals, coding competitions, and
            inter-college events with seamless registrations.
          </p>
          <p className="mb-8 text-sm font-normal leading-relaxed text-neutral-700 md:text-base dark:text-neutral-300">
            Thousands of students registered, attended events, and received
            verified digital certificates through our platform.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80"
              alt="cultural fest 2024"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80"
              alt="tech competition 2024"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
              alt="inter college fest 2024"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80"
              alt="annual event 2024"
              width={500}
              height={500}
              className={imageClass}
            />
          </div>
        </div>
      ),
    },
    {
      title: "2025",
      content: (
        <div>
          <p className="mb-4 text-sm font-normal leading-relaxed text-neutral-700 md:text-base dark:text-neutral-300">
            Event Verse became the official college event management platform.
          </p>
          <ul className="mb-8 space-y-2 text-sm text-neutral-700 md:text-base dark:text-neutral-300">
            {[
              "Annual Cultural Fest – 5,000+ participants",
              "Tech Hackathon – 48-hour coding challenge",
              "Freshers & Farewell Ceremony",
              "Entrepreneurship Summit",
              "Inter-College Cultural Competition",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs text-emerald-600 dark:text-emerald-400">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80"
              alt="cultural fest 2025"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
              alt="hackathon 2025"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80"
              alt="entrepreneur summit 2025"
              width={500}
              height={500}
              className={imageClass}
            />
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80"
              alt="inter college fest 2025"
              width={500}
              height={500}
              className={imageClass}
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="timeline" className="relative w-full overflow-clip">
      <Timeline data={data} />
    </section>
  );
}
