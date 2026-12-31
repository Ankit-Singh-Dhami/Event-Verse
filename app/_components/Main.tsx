import { EventOrganizers } from "./Event-Organizers";
import { Hero } from "./Hero";
import { TimelineDemo } from "./TimeLine";
import { TypewriterEffectSmoothDemo } from "./TypeWriter";

const Main = () => {
  return (
    <main className="min-h-screen w-full bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
      <Hero />
      <TimelineDemo />
      <EventOrganizers />
      <TypewriterEffectSmoothDemo />
    </main>
  );
};

export default Main;
