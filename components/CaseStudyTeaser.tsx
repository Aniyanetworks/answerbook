import Link from "next/link";
import { Reveal } from "@/components/Reveal";

interface CaseStudyTeaserProps {
  heading: string;
  body: string;
}

// Short link-out block to /case-study/us-pro-paint, placed before the final
// CTASection on each landing page. Deliberately plain (no bullets, no CTA
// button) — it's a pointer to the case study, not another conversion block.
export default function CaseStudyTeaser({ heading, body }: CaseStudyTeaserProps) {
  return (
    <section className="bg-grid-dark px-4 py-16 sm:px-6">
      <Reveal className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-300">
          {body}
        </p>
        <Link
          href="/case-study/us-pro-paint"
          className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-accent transition-colors hover:text-white"
        >
          Read the case study
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L11.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 11-1.04-1.08l3.158-2.96H3.75A.75.75 0 013 10z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </Reveal>
    </section>
  );
}
