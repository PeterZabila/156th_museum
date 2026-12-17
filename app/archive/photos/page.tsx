
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = [
  "All photographs",
  "Equipment",
  "People",
  "Operations",
  "Historical moments",
];

const photographs = [
  {
    id: 1,
    src: "/images/buk.webp",
    title: "Buk Air Defence System",
    category: "Equipment",
    description:
      "An air defence system preserved in the regiment's photographic archive.",
    year: "—",
  },
];

export default function PhotographicArchive() {
  const [activeCategory, setActiveCategory] = useState("All photographs");
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof photographs)[number] | null
  >(null);

  const filteredPhotos =
    activeCategory === "All photographs"
      ? photographs
      : photographs.filter(
          (photo) => photo.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#171916] text-white">

      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-6 md:px-16">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a36a] transition hover:text-white"
        >
          ← Back to museum
        </Link>

        <span className="hidden text-xs uppercase tracking-[0.2em] text-white/40 sm:block">
          156th Anti-Aircraft Missile Regiment
        </span>
      </header>

      {/* PAGE INTRO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 md:px-16 md:py-24">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(181,161,107,0.09),transparent_70%)]" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#b6a36a]">
            Digital Archive / Collection 01
          </p>

          <h1 className="text-4xl font-bold uppercase leading-tight tracking-tight md:text-6xl">
            Photographic
            <br />
            <span className="text-[#b6a36a]">Archive</span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/55 md:text-base">
            A visual record of the regiment's history, military
            equipment, service members and significant moments.
            Photographs preserve the details that written history
            cannot always convey.
          </p>
        </div>

        <div className="relative z-10 mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-6">
          <div>
            <p className="text-2xl font-bold text-[#b6a36a]">
              {photographs.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
              Photographs
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-[#b6a36a]">
              {categories.length - 1}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
              Categories
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 py-12 md:px-16 md:py-16">

        {/* FILTERS */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] transition ${
                activeCategory === category
                  ? "border-[#b6a36a] bg-[#b6a36a] text-black"
                  : "border-white/15 text-white/50 hover:border-[#b6a36a] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PHOTO GRID */}
        {filteredPhotos.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#20231d]">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70 transition group-hover:opacity-100" />

                  <span className="absolute bottom-4 right-4 text-xs uppercase tracking-widest text-white opacity-0 transition group-hover:opacity-100">
                    View photograph ↗
                  </span>
                </div>

                <div className="border-b border-white/10 py-5">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#b6a36a]">
                    {photo.category}
                  </p>

                  <h2 className="text-base font-semibold uppercase tracking-wide">
                    {photo.title}
                  </h2>

                  <p className="mt-2 text-xs text-white/40">
                    {photo.year}
                  </p>
                </div>
              </button>
            ))}

          </div>
        ) : (
          <div className="border border-dashed border-white/15 px-6 py-20 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[#b6a36a]">
              Collection in preparation
            </p>
            <p className="mt-3 text-sm text-white/40">
              Photographs for this category will be added soon.
            </p>
          </div>
        )}
      </section>

      {/* IMAGE VIEWER */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5 md:p-12"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute right-6 top-6 z-20 text-3xl text-white/70 transition hover:text-[#b6a36a]"
            aria-label="Close photograph"
          >
            ×
          </button>

          <div
            className="w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] max-h-[75vh] overflow-hidden">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#b6a36a]">
                {selectedPhoto.category}
              </p>
              <h2 className="mt-2 text-xl font-bold uppercase">
                {selectedPhoto.title}
              </h2>
              <p className="mt-2 text-sm text-white/50">
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-white/30">
        © 2026 156th Anti-Aircraft Missile Regiment
      </footer>

    </main>
  );
}
