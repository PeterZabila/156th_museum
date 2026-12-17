
import Link from "next/link";
import Image from "next/image";
import Timeline from "./components/Timeline" 

export default function Home() {
  return (
    <main className="min-h-screen bg-[#171916] text-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[45svh] flex-col overflow-hidden">

        {/* Background photograph */}
        <Image
          src="/images/hero.webp"
          alt="Military air defence vehicle"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#11140f]/95 via-[#11140f]/65 to-[#11140f]/10" />

        <div className="absolute inset-0 bg-linear-to-t from-[#171916] via-transparent to-black/20" />

        {/* Navigation */}
        <header className="relative z-10 flex items-center justify-between px-6 py-7 md:px-12">

          <a href="#" className="flex items-center gap-3">
            <Image
              src="/images/museum-logo.png"
              alt="Military Museum emblem"
              width={60}
              height={90}
              className="h-14 w-auto object-contain"
              preload
            />

            <span className="text-sm font-bold tracking-[0.15em] md:text-base">
              156th Anti-Aircraft Missile Regiment
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            <a href="#about" className="transition hover:text-[#c4ad70]">
              About
            </a>
            <a href="#history" className="transition hover:text-[#c4ad70]">
              History
            </a>
            <a href="#exhibitions" className="transition hover:text-[#c4ad70]">
              Exhibitions
            </a>
            <a href="#archive" className="transition hover:text-[#c4ad70]">
              Archive
            </a>
          </nav>

          <button className="border border-white/40 px-4 py-2 text-xs tracking-wider transition hover:bg-white hover:text-black">
            UA / EN
          </button>

        </header>

        {/* Hero content */}
        <div className="relative z-10 flex flex-1 items-center px-6 pb-6 pt-6 md:px-20">

          <div className="max-w-3xl">

            <p className="mb-7 text-xs uppercase tracking-[0.35em] text-[#c4ad70] md:text-sm">
              Preserving history. Honoring memory.
            </p>

            <h1 className="mb-5 text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              HISTORY THAT<br />MUST BE REMEMBERED.
            </h1>

            <p className="mb-10 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Discover the stories, people and events that shaped
              our military history. Explore the past and preserve
              its legacy for future generations.
            </p>

            <a
              href="#history"
              className="inline-block bg-[#b6a36a] px-8 py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-[#d0bd80]"
            >
              Explore the history →
            </a>

          </div>
        </div>

        {/* Bottom information */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/20 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-white/60 md:px-12">
          <span>Military history collection</span>
          <span>Explore · Discover · Remember</span>
        </div>

      </section>
      <Timeline/>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-t border-white/10 bg-[#1b1e19] px-6 py-10 md:px-20 md:py-14"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT: TEXT */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#b6a36a]">
              About the Regiment
            </p>

            <h2 className="mb-5 max-w-xl text-2xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
              A history shaped by courage and duty.
            </h2>

            <p className="mb-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              The 156th Anti-Aircraft Missile Regiment named after
              Maksym Kryvonis has a history that reaches back to
              the formation of Ukraine's independent Armed Forces.
            </p>

            <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base">
              Through decades of service and challenging moments
              in Ukraine's history, generations of military personnel
              have contributed to the regiment's legacy. This museum
              preserves their stories, documents, photographs and
              achievements for future generations.
            </p>

            <a
              href="#history"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#b6a36a] pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a36a] transition hover:text-white"
            >
              Discover our history <span>→</span>
            </a>
          </div>

          {/* RIGHT: PHOTOGRAPH */}
          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full border border-[#b6a36a]/40" />

            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/about.webp"
                alt="156th Anti-Aircraft Missile Regiment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </div>

            <p className="mt-4 text-right text-[10px] uppercase tracking-[0.2em] text-white/40">
              156th Anti-Aircraft Missile Regiment
            </p>
          </div>
        </div>

        {/* KEY FACTS */}
        <div className="mt-10 grid grid-cols-1 border-t border-white/10 pt-5 sm:grid-cols-3">

          <div className="border-b border-white/10 py-6 sm:border-b-0 sm:border-r sm:pr-8">
            <p className="text-4xl font-bold text-[#b6a36a] md:text-5xl">
              1992
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
              Historical origins
            </p>
          </div>

          <div className="border-b border-white/10 py-6 sm:border-b-0 sm:border-r sm:px-8">
            <p className="text-4xl font-bold text-[#b6a36a] md:text-5xl">
              156th
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
              Anti-Aircraft Missile Regiment
            </p>
          </div>

          <div className="py-6 sm:pl-8">
            <p className="text-2xl font-bold uppercase text-[#b6a36a] md:text-3xl">
              Maksym Kryvonis
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">
              Honorary name
            </p>
          </div>

        </div>
      </section>

      {/* EXHIBITIONS SECTION */}
    <section
      id="exhibitions"
      className="border-t border-white/10 bg-[#171916] px-6 py-12 md:px-20 md:py-16"
    >
      {/* SECTION HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#b6a36a]">
            Explore our collection
          </p>

          <h2 className="text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Exhibitions
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
            Discover the key aspects of the 156th Anti-Aircraft Missile
            Regiment named after Maksym Kryvonis through our curated exhibitions.
          </p>
        </div>

        <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a36a] md:block">
          Four collections / One history
        </span>
      </div>

        {/* EXHIBITION CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {/* CARD 01 */}
          <article className="group overflow-hidden border border-white/10 bg-[#1d201a] transition hover:border-[#b6a36a]/60">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/exhibition-air-defence.webp"
                alt="Illustrative air defence system"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-5">
              <p className="mb-3 text-xs font-semibold tracking-widest text-[#b6a36a]">
                01 — COLLECTION
              </p>
              <h3 className="mb-3 text-lg font-bold uppercase leading-tight">
                Air Defence Systems
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                Discover the technology, equipment and evolution of Ukraine's air defence.
              </p>
            </div>
          </article>

          {/* CARD 02 */}
          <article className="group overflow-hidden border border-white/10 bg-[#1d201a] transition hover:border-[#b6a36a]/60">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/exhibition-combat-history.webp"
                alt="Illustrative military combat history scene"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-5">
              <p className="mb-3 text-xs font-semibold tracking-widest text-[#b6a36a]">
                02 — COLLECTION
              </p>
              <h3 className="mb-3 text-lg font-bold uppercase leading-tight">
                Combat History
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                Follow the regiment's journey through key events, operations and milestones.
              </p>
            </div>
          </article>

          {/* CARD 03 */}
          <article className="group overflow-hidden border border-white/10 bg-[#1d201a] transition hover:border-[#b6a36a]/60">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/exhibition-people-memory.webp"
                alt="Illustrative portrait of a Ukrainian servicemember"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-5">
              <p className="mb-3 text-xs font-semibold tracking-widest text-[#b6a36a]">
                03 — COLLECTION
              </p>
              <h3 className="mb-3 text-lg font-bold uppercase leading-tight">
                People & Memory
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                Stories of servicemembers, heroes and generations who shaped the regiment.
              </p>
            </div>
          </article>

          {/* CARD 04 */}
          <article className="group overflow-hidden border border-white/10 bg-[#1d201a] transition hover:border-[#b6a36a]/60">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/exhibition-documents-artefacts.webp"
                alt="Illustrative historical military documents and medal"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-5">
              <p className="mb-3 text-xs font-semibold tracking-widest text-[#b6a36a]">
                04 — COLLECTION
              </p>
              <h3 className="mb-3 text-lg font-bold uppercase leading-tight">
                Documents & Artefacts
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                Explore historical photographs, documents, awards and personal belongings.
              </p>
            </div>
          </article>

        </div>
      </section>



{/* DIGITAL ARCHIVE SECTION */}
<section
  id="archive"
  className="border-t border-white/10 bg-[#1b1e19] px-6 py-12 md:px-20 md:py-16"
>
  {/* HEADER */}
  <div className="mb-10">
    <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#b6a36a]">
      Preserving the past
    </p>

    <h2 className="text-3xl font-bold uppercase tracking-tight md:text-5xl">
      Digital Archive
    </h2>

    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
      Discover the people, moments and stories that preserve
      the history and legacy of the regiment.
    </p>
  </div>

  {/* ARCHIVE COLLECTIONS */}
  <div className="grid gap-5 md:grid-cols-2">

    {/* PHOTOGRAPHIC ARCHIVE */}
    <a
  href="/archive/photos"
  className="group relative isolate flex min-h-[320px] cursor-pointer flex-col justify-end overflow-hidden border border-white/10 p-7 transition hover:border-[#b6a36a]/60 md:min-h-[380px] md:p-10"
>
      <Image
        src="/images/buk.webp"
        alt="Buk air defence system"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="pointer-events-none object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition duration-500 group-hover:via-black/70" />

      <div className="relative z-10">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#b6a36a]">
          01 / COLLECTION
        </p>

        <h3 className="text-2xl font-bold uppercase tracking-wide md:text-3xl">
          Photographic Archive
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
          Historical and contemporary photographs documenting
          the regiment's history, military service, people
          and significant events.
        </p>

        <span className="mt-7 inline-block text-xs font-semibold uppercase tracking-widest text-[#b6a36a] transition group-hover:translate-x-2">
          Explore collection →
        </span>
      </div>
    </a>

    {/* PERSONAL STORIES */}
    <a href="/archive/stories"
  className="group relative isolate flex min-h-[320px] cursor-pointer flex-col justify-end overflow-hidden border border-white/10 p-7 transition hover:border-[#b6a36a]/60 md:min-h-[380px] md:p-10"
>
      <Image
        src="/images/persona.webp"
        alt="Personal stories of servicemembers"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition duration-500 group-hover:via-black/70" />

      <div className="relative z-10">
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#b6a36a]">
          02 / COLLECTION
        </p>

        <h3 className="text-2xl font-bold uppercase tracking-wide md:text-3xl">
          Personal Stories
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
          Biographies, memories, interviews and personal
          accounts of the servicemembers who shaped
          the regiment's history.
        </p>

        <span className="mt-7 inline-block text-xs font-semibold uppercase tracking-widest text-[#b6a36a] transition group-hover:translate-x-2">
          Explore collection →
        </span>
      </div>
    </a>

  </div>

  {/* FOOTNOTE */}
  <div className="mt-8 flex flex-col justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-white/30 sm:flex-row">
    <span>156th Anti-Aircraft Missile Regiment</span>
    <span>Preserving history for future generations</span>
  </div>
</section>


      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-8 text-center text-sm text-gray-500">
        © 2026 156th Anti-Aircraft Missile Regiment. All rights reserved.
      </footer>

    </main>
  );
}
