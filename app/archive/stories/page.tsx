
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { stories, type Story } from "./data";

const categories = [
  "All stories",
  "Voices of the Regiment",
  "Stories of Service",
  "Memory and Legacy",
];

function StoryCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/archive/stories/${story.slug}`}
      className="block"
    >
      <article className="group flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#B9B9AF]">
          <Image
            src={story.image}
            alt={story.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#777A67]">
            {story.category}
          </p>

          <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight transition-opacity group-hover:opacity-65 md:text-2xl">
            {story.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#242720]/70">
            {story.subtitle}
          </p>

          <div className="mt-auto border-t border-[#242720]/15 pt-4 mt-7">
            <span className="text-[10px] uppercase tracking-[0.15em] text-[#555947]">
              Read story →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function PersonalStoriesPage() {
  const [activeCategory, setActiveCategory] = useState("All stories");

  // First story is displayed as the featured story.
  const featuredStory = stories[0];

  // Remaining stories appear in the filtered collection.
  const filteredStories = stories.slice(1).filter(
    (story) =>
      activeCategory === "All stories" ||
      story.category === activeCategory
  );

  return (
    <main className="min-h-screen bg-[#D5D4CC] text-[#242720]">
      {/* HEADER */}
      <header className="border-b border-[#242720]/15 px-6 py-5 md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            ← Back to museum
          </Link>

          <span className="text-xs uppercase tracking-[0.2em] text-[#242720]/65">
            156th Anti-Aircraft Missile Regiment
          </span>
        </div>
      </header>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-16 md:pb-16 md:pt-24">
        <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#777A67]">
          Digital Archive / Collection 02
        </p>

        <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          Personal
          <br />
          Stories<span className="text-[#85866E]">.</span>
        </h1>

        <div className="mt-8 max-w-xl border-l border-[#85866E] pl-5">
          <p className="text-base leading-relaxed text-[#242720]/75 md:text-lg">
            Behind every chapter of history are people, experiences
            and memories worth preserving.
          </p>
        </div>
      </section>

      {/* FEATURED STORY */}
      {featuredStory && (
        <section className="mx-auto max-w-7xl px-6 md:px-16">
          <Link
            href={`/archive/stories/${featuredStory.slug}`}
            className="group block"
          >
            <div className="grid gap-8 border-t border-[#242720]/20 pt-8 md:grid-cols-2 md:gap-14">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#B9B9AF]">
                <Image
                  src={featuredStory.image}
                  alt={featuredStory.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-col justify-center py-4 md:py-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#777A67]">
                  Featured story / 01
                </p>

                <h2 className="mt-6 max-w-lg text-3xl font-medium leading-tight tracking-tight transition-opacity group-hover:opacity-65 md:text-5xl">
                  {featuredStory.title}
                </h2>

                <p className="mt-6 max-w-md text-base leading-relaxed text-[#242720]/70">
                  {featuredStory.subtitle}
                </p>

                <div className="mt-8">
                  <span className="inline-block border-b border-[#85866E] pb-2 text-xs uppercase tracking-[0.15em] text-[#555947]">
                    {featuredStory.category}
                  </span>
                </div>

                <p className="mt-8 text-xs uppercase tracking-[0.15em] text-[#555947]">
                  Read the story →
                </p>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* STORY COLLECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 md:px-16 md:pb-28">
        <div className="flex flex-col gap-8 border-t border-[#242720]/20 pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#777A67]">
              Collection 02
            </p>

            <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">
              Stories from the regiment
            </h2>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`border px-4 py-2 text-xs transition-colors ${
                  activeCategory === category
                    ? "border-[#34382C] bg-[#34382C] text-[#E8E7DE]"
                    : "border-[#242720]/25 text-[#242720]/70 hover:border-[#34382C] hover:text-[#242720]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* STORY GRID */}
        <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStories.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>

        {filteredStories.length === 0 && (
          <p className="mt-12 text-sm text-[#242720]/60">
            No stories in this collection yet.
          </p>
        )}
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#242720]/20 px-6 py-8 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-[#242720]/60 md:flex-row md:items-center md:justify-between">
          <span>© 2026 156th Anti-Aircraft Missile Regiment</span>
          <span>Digital Archive / Personal Stories</span>
        </div>
      </footer>
    </main>
  );
}
