"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import VideoEmbed from "@/components/VideoEmbed";
import CaseStudyModal from "@/components/CaseStudyModal";
import { caseStudies } from "@/lib/caseStudies";

interface ProofSectionProps {
  // Home page renders this mid-page under other <h2> sections, so its own
  // heading is an h2 there; the standalone /proof page renders this as the
  // page's only heading, so it needs to be an h1 there instead.
  headingTag?: "h1" | "h2";
  // Home page keeps "Show details" as a modal (quick in-context preview).
  // The standalone /proof page instead links to the case study's own
  // indexable page (/case-study/[slug]), since that's the real SEO page.
  linkToPage?: boolean;
}

// A video per case study plus a "Show details" control. On the home page
// (app/page.tsx) it opens the full write-up in a modal (CaseStudyModal).
// On the standalone /proof page (app/proof/page.tsx, linkToPage) it links
// to that case study's own page at /case-study/[slug] instead.
export default function ProofSection({ headingTag = "h2", linkToPage = false }: ProofSectionProps) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const activeCaseStudy = caseStudies.find((c) => c.slug === openSlug) ?? null;
  const Heading = headingTag;

  return (
    <section id="proof" className="bg-grid-dark px-4 py-20 sm:px-6">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Proof</p>
        <Heading className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Real numbers, not promises
        </Heading>
        <p className="mt-4 text-lg text-slate-400">
          See the actual call data behind what we build — no names, just the numbers.
        </p>
      </Reveal>

      <RevealGroup className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 sm:mt-14 md:grid-cols-2">
        {caseStudies.map((cs, i) => (
          <RevealItem key={cs.slug}>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <VideoEmbed url={cs.videoUrl} title={cs.videoTitle} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{cs.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{cs.subhead}</p>
                {linkToPage ? (
                  <Link
                    href={`/case-study/${cs.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 self-end text-sm font-semibold text-accent transition-colors hover:text-white"
                  >
                    Show details
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpenSlug(cs.slug)}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 self-end text-sm font-semibold text-accent transition-colors hover:text-white cursor-pointer"
                  >
                    Show details
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {!linkToPage && activeCaseStudy && (
        <CaseStudyModal
          caseStudy={activeCaseStudy}
          open={!!openSlug}
          onClose={() => setOpenSlug(null)}
        />
      )}
    </section>
  );
}
