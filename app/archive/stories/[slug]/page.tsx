
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getStoryBySlug, stories } from "../data";

export function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug,
  }));
}

async function StoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#D5D4CC] text-[#242720]">
      {/* HEADER */}
      <header className="border-b border-[#242720]/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link
            href="/archive/stories"
            className="text-sm uppercase tracking-[0.18em] text-[#55564D] transition hover:text-[#81794F]"
          >
            ← Personal Stories
          </Link>

          <span className="text-xs uppercase tracking-[0.2em] text-[#77734F]">
            156th Regiment Museum
          </span>
        </div>
      </header>

      {/* STORY INTRO */}
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
        <p className="mb-6 text-xs uppercase tracking-[0.22em] text-[#81794F]">
          {story.category}
        </p>

        <h1 className="max-w-4xl text-4xl leading-[1.12] font-medium tracking-tight md:text-6xl">
          {story.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#55564D] md:text-xl">
          {story.subtitle}
        </p>

        <div className="mt-10 border-t border-[#242720]/20 pt-6">
          <p className="text-lg font-medium">{story.name}</p>
          <p className="mt-1 text-sm text-[#66675D]">{story.role}</p>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative aspect-[16/9] overflow-hidden bg-[#B9B9AF]">
          <Image
            src={story.image}
            alt={story.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </section>

      {/* STORY CONTENT */}
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:pt-24">
        {/* INTRODUCTION */}
        <div className="space-y-6">
          {story.introduction.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-[1.85] text-[#3F4039]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* INTERVIEW */}
        <div className="mt-20 space-y-16">
          {story.interview.map((item, index) => (
            <section key={index}>
              <h2 className="mb-6 text-2xl leading-snug font-medium md:text-3xl">
                {item.question}
              </h2>

              <div className="space-y-5">
                {item.answer.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="text-lg leading-[1.85] text-[#3F4039]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CONCLUSION */}
        {story.conclusion && (
  <div className="mt-20 border-t border-[#242720]/20 pt-10">
    <div className="space-y-5">
      {Array.isArray(story.conclusion) ? (
        story.conclusion.map((paragraph, index) => (
          <p
            key={index}
            className="text-lg leading-[1.85] text-[#3F4039]"
          >
            {paragraph}
          </p>
        ))
      ) : (
        <p className="text-lg leading-[1.85] text-[#3F4039]">
          {story.conclusion}
        </p>
      )}
    </div>
  </div>
)}

        {/* BACK LINK */}
        <div className="mt-20 border-t border-[#242720]/20 pt-8">
          <Link
            href="/archive/stories"
            className="text-sm uppercase tracking-[0.16em] text-[#77734F] transition hover:text-[#242720]"
          >
            ← Back to all stories
          </Link>
        </div>
      </article>
    </main>
  );
}

export default function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-[#D5D4CC]" />}
    >
      <StoryContent params={params} />
    </Suspense>
  );
}
