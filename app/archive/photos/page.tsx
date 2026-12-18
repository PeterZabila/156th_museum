
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const categories = [
  "All photographs",
  "Equipment",
  "People",
  "Operations",
  "Historical moments",
];

// Temporary demo photographs.
// Replace these with real archive images when ready.
const photographs = [
  // EQUIPMENT — AIR DEFENCE SYSTEMS
  {
    id: 1,
    src: "/images/buk.webp",
    title: "Buk Air Defence System",
    category: "Equipment",
    description:
      "A sample photograph of the Buk air defence system.",
  },

  // PEOPLE
  {
    id: 4,
    src: "/images/mvg.webp",
    title: "People Behind the Mission",
    category: "People",
    description:
      "A sample image representing the people who serve in the regiment.",
  },
  {
    id: 5,
    src: "/images/persona.webp",
    title: "Portraits of Service",
    category: "People",
    description:
      "A placeholder for portraits and personal stories of service members.",
  },

  // OPERATIONS
  {
    id: 6,
    src: "/images/shilka.webp",
    title: "Field Operations",
    category: "Operations",
    description:
      "A sample image representing the operational history of the unit.",
  },
  
  // HISTORICAL MOMENTS
  {
    id: 8,
    src: "/images/history.webp",
    title: "The Road Through History",
    category: "Historical moments",
    description:
      "A sample image representing important moments in the regiment's history.",
  }
];

type Photograph = (typeof photographs)[number];

export default function PhotographicArchive() {
  const [activeCategory, setActiveCategory] =
    useState("All photographs");

  const [selectedCollection, setSelectedCollection] =
    useState<string | null>(null);

  const [selectedPhoto, setSelectedPhoto] =
    useState<Photograph | null>(null);

  // Filter photographs according to the active category.
  const filteredPhotos =
    activeCategory === "All photographs"
      ? photographs
      : photographs.filter(
          (photo) => photo.category === activeCategory
        );

  // Equipment has one collection: Air Defence Systems.
  const showEquipmentCollection =
    activeCategory === "Equipment" && !selectedCollection;

  // Lock page scrolling and support Escape key in the image viewer.
  useEffect(() => {
    if (!selectedPhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSelectedCollection(null);
  };

  return (
    <main className="min-h-screen bg-[#D5D4CC] text-[#242720]">

      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-[#242720]/15 px-6 py-6 md:px-16">
        <a
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#77734F] transition hover:text-[#242720]"
        >
          ← Back to museum
        </a>

        <span className="hidden text-xs uppercase tracking-[0.2em] text-[#242720]/45 sm:block">
          156th Anti-Aircraft Missile Regiment
        </span>
      </header>

      {/* PAGE INTRO */}
      <section className="relative overflow-hidden border-b border-[#242720]/15 px-6 py-16 md:px-16 md:py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(130,120,75,0.12),transparent_70%)]" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#81794F]">
            Digital Archive / Collection 01
          </p>

          <h1 className="text-4xl font-bold uppercase leading-tight tracking-tight md:text-6xl">
            Photographic
            <br />
            <span className="text-[#81794F]">Archive</span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-[#242720]/65 md:text-base">
            A visual record of the regiment's history, military
            equipment, service members and significant moments.
            Photographs preserve the details that written history
            cannot always convey.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 py-12 md:px-16 md:py-16">

        {/* SECTION HEADING */}
        <div className="mb-8 border-b border-[#242720]/15 pb-5">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#81794F]">
            Collection 01
          </p>

          <h2 className="mt-2 text-xl font-semibold uppercase tracking-wide md:text-2xl">
            Archive collection
          </h2>
        </div>

        {/* FILTERS */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              aria-pressed={activeCategory === category}
              className={`border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                activeCategory === category
                  ? "border-[#81794F] bg-[#81794F] text-white"
                  : "border-[#242720]/20 text-[#242720]/60 hover:border-[#81794F] hover:text-[#242720]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* EQUIPMENT COLLECTION */}
        {showEquipmentCollection && (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

            <button
              type="button"
              onClick={() =>
                setSelectedCollection("Air Defence Systems")
              }
              className="group text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-[#242720]/15 bg-[#BDBDB3]">
                <Image
                  src="/images/buk.webp"
                  alt="Air Defence Systems collection"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />

                <span className="absolute bottom-5 right-5 border border-white/50 bg-black/25 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-sm transition group-hover:bg-[#81794F]">
                  Open collection ↗
                </span>
              </div>

              <div className="border border-t-0 border-[#242720]/15 bg-[#E0DFD7] p-6">
                <p className="mb-4 border-b border-[#242720]/15 pb-3 text-[10px] uppercase tracking-[0.2em] text-[#81794F]">
                  Equipment
                </p>

                <h3 className="text-lg font-bold uppercase leading-tight tracking-tight md:text-xl">
                  Air Defence Systems
                </h3>

                <p className="mt-4 text-sm leading-6 text-[#242720]/60">
                  Photographic collection documenting the air defence
                  systems and equipment of the regiment.
                </p>

                <p className="mt-7 border-t border-[#242720]/15 pt-4 text-[9px] uppercase tracking-[0.2em] text-[#81794F]">
                  156th Regiment Archive
                </p>
              </div>
            </button>

          </div>
        )}

        {/* SELECTED EQUIPMENT COLLECTION */}
        {activeCategory === "Equipment" && selectedCollection && (
          <div>
            <button
              type="button"
              onClick={() => setSelectedCollection(null)}
              className="mb-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#81794F] transition hover:text-[#242720]"
            >
              ← Back to equipment collections
            </button>

            <div className="mb-8 border-b border-[#242720]/15 pb-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#81794F]">
                Equipment / Collection 01
              </p>

              <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight md:text-3xl">
                Air Defence Systems
              </h3>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredPhotos.map((photo, index) => (
                <article
                  key={photo.id}
                  className="group overflow-hidden border border-[#242720]/15 bg-[#E0DFD7]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`View ${photo.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#BDBDB3] text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      unoptimized={photo.src.startsWith("http")}
                      priority={index === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                    <span className="absolute bottom-4 right-4 border border-white/50 bg-black/25 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-sm transition group-hover:bg-[#81794F]">
                      View photograph ↗
                    </span>
                  </button>

                  <div className="p-6">
                    <p className="mb-4 border-b border-[#242720]/15 pb-3 text-[10px] uppercase tracking-[0.2em] text-[#81794F]">
                      Air Defence Systems
                    </p>

                    <h4 className="text-lg font-bold uppercase leading-tight tracking-tight md:text-xl">
                      {photo.title}
                    </h4>

                    <p className="mt-4 text-sm leading-6 text-[#242720]/60">
                      {photo.description}
                    </p>

                    <p className="mt-7 border-t border-[#242720]/15 pt-4 text-[9px] uppercase tracking-[0.2em] text-[#81794F]">
                      156th Regiment Archive
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* GENERAL PHOTO GRID */}
        {activeCategory !== "Equipment" && (
          filteredPhotos.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredPhotos.map((photo, index) => (
                <article
                  key={photo.id}
                  className="group overflow-hidden border border-[#242720]/15 bg-[#E0DFD7]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`View ${photo.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#BDBDB3] text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      unoptimized={photo.src.startsWith("http")}
                      priority={index === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                    <span className="absolute bottom-4 right-4 border border-white/50 bg-black/25 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-sm transition group-hover:bg-[#81794F]">
                      View photograph ↗
                    </span>
                  </button>

                  <div className="p-6">
                    <p className="mb-4 border-b border-[#242720]/15 pb-3 text-[10px] uppercase tracking-[0.2em] text-[#81794F]">
                      {photo.category}
                    </p>

                    <h3 className="text-lg font-bold uppercase leading-tight tracking-tight md:text-xl">
                      {photo.title}
                    </h3>

                    <p className="mt-4 text-sm leading-6 text-[#242720]/60">
                      {photo.description}
                    </p>

                    <p className="mt-7 border-t border-[#242720]/15 pt-4 text-[9px] uppercase tracking-[0.2em] text-[#81794F]">
                      156th Regiment Archive
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#242720]/25 px-6 py-20 text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-[#81794F]">
                Collection in preparation
              </p>

              <p className="mt-3 text-sm text-[#242720]/50">
                Photographs for this category will be added soon.
              </p>
            </div>
          )
        )}

      </section>

      {/* IMAGE VIEWER */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5 md:p-12"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute right-6 top-6 z-20 text-3xl text-white/70 transition hover:text-[#b6a36a]"
            aria-label="Close photograph"
          >
            ×
          </button>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-title"
            className="w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] max-h-[75vh] overflow-hidden">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                unoptimized={selectedPhoto.src.startsWith("http")}
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#b6a36a]">
                {selectedPhoto.category}
              </p>

              <h2
                id="photo-title"
                className="mt-2 text-xl font-bold uppercase text-white"
              >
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
      <footer className="border-t border-[#242720]/15 px-6 py-8 text-center text-xs text-[#242720]/40">
        © 2026 156th Anti-Aircraft Missile Regiment
      </footer>

    </main>
  );
}
