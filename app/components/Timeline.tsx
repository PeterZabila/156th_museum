
"use client";

import { useEffect, useState } from "react";

const events = [
  {
    year: "1992",
    shortLabel: "JAN",
    date: "12 January 1992",
    category: "A New Beginning",
    title: "The Oath of Allegiance",
    description:
      "Military unit 55585 swears allegiance to Ukraine, marking the beginning of a new chapter in its history as part of the Armed Forces of independent Ukraine.",
  },
  {
    year: "2007",
    shortLabel: "2007",
    date: "2007",
    category: "Redeployment",
    title: "Redeployment to Eastern Ukraine",
    description:
      "The unit is redeployed from Oleksiivka in the Odesa region to eastern Ukraine. Its divisions are assigned to Avdiivka, Luhansk and Mariupol.",
  },
  {
    year: "2008",
    shortLabel: "MAY",
    date: "20 May 2008",
    category: "Recognition",
    title: "The Donetskyi Honorary Name",
    description:
      'The regiment receives the honorary name "Donetskyi", becoming an important part of its identity and military heritage.',
  },
  {
    year: "2014",
    shortLabel: "APR",
    date: "April 2014",
    category: "Combat Operations",
    title: "ATO and the Defence of Donetsk Airport",
    description:
      "Regiment personnel carry out combat missions in the Donetsk and Luhansk regions, including the defence of Donetsk International Airport. During this period, 32 enemy UAVs are destroyed.",
  },
  {
    year: "2022",
    shortLabel: "FEB–MAY",
    date: "25 February – 21 May 2022",
    category: "Defence of Ukraine",
    title: "Defence of Kyiv",
    description:
      "The regiment provides air defence coverage for Kyiv and military groupings in the Kyiv region. According to the regiment's historical account, 59 aerial targets are destroyed.",
  },
  {
    year: "2022",
    shortLabel: "AUG",
    date: "24 August 2022",
    category: "Military Recognition",
    title: "For Courage and Bravery",
    description:
      "The regiment is awarded an honorary distinction in recognition of its courage, dedication and service to Ukraine.",
  },
  {
    year: "2022",
    shortLabel: "OCT",
    date: "14 October 2022",
    category: "Legacy",
    title: "Named After Maksym Kryvonis",
    description:
      "The regiment receives the honorary name of Maksym Kryvonis, connecting its modern history with the legacy of a prominent Ukrainian historical figure.",
  },
];

export default function Timeline() {
  const [selectedEvent, setSelectedEvent] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const currentEvent = events[selectedEvent];
  const eventNumber = String(selectedEvent + 1).padStart(2, "0");
  const totalEvents = String(events.length).padStart(2, "0");

  const changeEvent = (direction: number) => {
    setSelectedEvent(
      (current) => (current + direction + events.length) % events.length
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }

      if (showModal && event.key === "ArrowRight") {
        setSelectedEvent((current) => (current + 1) % events.length);
      }

      if (showModal && event.key === "ArrowLeft") {
        setSelectedEvent(
          (current) => (current - 1 + events.length) % events.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal]);

  return (
    <section
  id="history"
  className="relative w-full overflow-hidden bg-[#171916] px-6 pt-8 pb-20 text-white md:px-12 md:pt-12 md:pb-24 lg:px-16"
>
  <div className="w-full">

        
{/* SECTION INTRO */}
<div className="timeline-intro relative isolate mb-12 min-h-[300px] w-full overflow-hidden py-10 md:mb-16 md:min-h-[340px] md:py-12">
  
  {/* Animated background */}
  <div className="timeline-glow timeline-glow-one" />
  <div className="timeline-glow timeline-glow-two" />
  <div className="timeline-glow timeline-glow-three" />

  {/* Technical grid */}
  <div className="timeline-grid" />

{/* AIR DEFENCE RADAR BACKGROUND */}
<div className="timeline-radar">
  <div className="radar-ring radar-ring-one" />
  <div className="radar-ring radar-ring-two" />
  <div className="radar-ring radar-ring-three" />

  <div className="radar-crosshair radar-crosshair-horizontal" />
  <div className="radar-crosshair radar-crosshair-vertical" />

  <div className="radar-sweep" />

  {/* Tracked targets */}
  <span className="radar-target radar-target-one" />
  <span className="radar-target radar-target-two" />
  <span className="radar-target radar-target-three" />

  <span className="radar-center" />
</div>

  {/* Decorative vertical line */}
  <div className="absolute left-0 top-0 z-[1] h-full w-px bg-gradient-to-b from-transparent via-[#b5a16b]/60 to-transparent" />

  {/* Content */}
  <div className="relative z-10 max-w-3xl">

    <div className="mb-6 flex items-center gap-4">
      <span className="h-px w-10 bg-[#b5a16b]" />

      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#b5a16b]">
        Our history
      </p>

      <span className="h-1.5 w-1.5 rounded-full bg-[#b5a16b] shadow-[0_0_12px_#b5a16b]" />
    </div>

    <h2 className="max-w-2xl pl-2 text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
      A Legacy of
      <span className="block text-[#c5ad70]">
        Service
      </span>
    </h2>

    <p className="mt-7 pl-2 max-w-xl text-sm leading-8 text-white/60 md:text-base">
      Explore the defining moments that shaped the history of the
      156th Anti-Aircraft Missile Regiment.
    </p>

    <div className="mt-9 flex items-center gap-3">
      <span className="h-1 w-12 bg-[#b5a16b]" />
      <span className="h-px w-20 bg-white/15" />

      <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">
        1992 — Present
      </span>
    </div>

  </div>

  {/* Decorative right-side detail */}
  <div className="pointer-events-none absolute bottom-8 right-8 z-[1] hidden select-none lg:block">
    <span className="block text-[clamp(100px,16vw,240px)] font-bold leading-none tracking-tighter text-white/[0.025]">
      156
    </span>
    <span className="mt-2 block text-right text-[9px] uppercase tracking-[0.4em] text-white/20">
      Military history archive
    </span>
  </div>

</div>


        {/* TIMELINE SELECTORS */}
        <div className="relative mb-16">

          {/* Connecting line - desktop */}
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/15 sm:block" />

          <div className="grid grid-cols-4 gap-y-8 sm:grid-cols-7 sm:gap-4">
            {events.map((event, index) => {
              const isActive = selectedEvent === index;

              return (
                <button
                  key={`${event.year}-${event.shortLabel}`}
                  onClick={() => setSelectedEvent(index)}
                  aria-pressed={isActive}
                  aria-label={`${event.date}: ${event.title}`}
                  className="group relative flex flex-col items-start text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b5a16b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171916] sm:items-center sm:text-center"
                >
                  {/* Timeline point */}
                  <span
                    className={`relative z-10 mb-4 block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-[15px] w-[15px] bg-[#c5ad70] shadow-[0_0_16px_rgba(197,173,112,0.55)]"
                        : "h-[9px] w-[9px] bg-white/30 group-hover:bg-white/70"
                    }`}
                  />

                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#d4bd80]"
                        : "text-white/65 group-hover:text-white"
                    }`}
                  >
                    {event.year}
                  </span>

                  <span
                    className={`mt-1 text-[9px] uppercase tracking-[0.18em] transition-colors ${
                      isActive ? "text-[#d4bd80]" : "text-white/35"
                    }`}
                  >
                    {event.shortLabel}
                  </span>

                  {/* Active underline */}
                  <span
                    className={`mt-3 h-px w-8 transition-all duration-300 ${
                      isActive ? "bg-[#b5a16b]" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED EVENT */}
        <div className="grid w-full overflow-hidden border border-white/10 md:grid-cols-[0.8fr_1.2fr]">

          {/* YEAR PANEL */}
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#252820] p-8 md:min-h-[390px] md:p-12 lg:p-16">

            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border border-white/[0.04]" />
            <div className="absolute -right-2 -top-2 h-48 w-48 rounded-full border border-white/[0.05]" />

            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-[#b5a16b]">
                Historical milestone
              </p>

              <p className="mt-3 text-sm text-white/40">
                EVENT {eventNumber} / {totalEvents}
              </p>
            </div>

            <div className="relative z-10 mt-12">
              <p className="text-7xl font-bold tracking-tighter text-white md:text-8xl lg:text-9xl">
                {currentEvent.year}
              </p>

              <div className="mt-5 h-[2px] w-16 bg-[#b5a16b]" />

              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-white/50">
                {currentEvent.shortLabel}
              </p>
            </div>

            <div className="absolute bottom-8 right-8 text-[100px] font-bold leading-none text-white/[0.025] md:text-[150px]">
              {eventNumber}
            </div>
          </div>

          {/* EVENT DETAILS */}
          <div className="flex flex-col justify-between bg-[#1d201b] p-8 md:p-12 lg:p-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b5a16b]">
                {currentEvent.category}
              </p>

              <p className="mt-5 text-sm text-white/40">
                {currentEvent.date}
              </p>

              <h3 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight md:text-4xl">
                {currentEvent.title}
              </h3>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
                {currentEvent.description}
              </p>
            </div>

            {/* NAVIGATION */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">

              <button
                onClick={() => changeEvent(-1)}
                className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-[#d4bd80]"
              >
                <span className="text-xl">←</span>
                Previous
              </button>

              <button
                onClick={() => setShowModal(true)}
                className="border border-[#b5a16b]/50 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#d4bd80] transition hover:bg-[#b5a16b] hover:text-[#171916]"
              >
                Full record
              </button>

              <button
                onClick={() => changeEvent(1)}
                className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-[#d4bd80]"
              >
                Next
                <span className="text-xl">→</span>
              </button>

            </div>
          </div>
        </div>

        {/* FULL RECORD MODAL */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="timeline-modal-title"
              className="relative w-full max-w-3xl border border-white/10 bg-[#1d201b] p-8 md:p-12"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                aria-label="Close"
                className="absolute right-6 top-6 text-2xl text-white/50 transition hover:text-white"
              >
                ×
              </button>

              <p className="text-xs uppercase tracking-[0.3em] text-[#b5a16b]">
                {currentEvent.category}
              </p>

              <p className="mt-6 text-sm text-white/40">
                {currentEvent.date}
              </p>

              <h3
                id="timeline-modal-title"
                className="mt-3 max-w-xl text-3xl font-semibold md:text-5xl"
              >
                {currentEvent.title}
              </h3>

              <p className="mt-8 text-sm leading-8 text-white/65 md:text-base">
                {currentEvent.description}
              </p>

              <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">

                <button
                  onClick={() => changeEvent(-1)}
                  className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#d4bd80]"
                >
                  ← Previous
                </button>

                <span className="text-xs text-white/30">
                  {eventNumber} / {totalEvents}
                </span>

                <button
                  onClick={() => changeEvent(1)}
                  className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#d4bd80]"
                >
                  Next →
                </button>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
