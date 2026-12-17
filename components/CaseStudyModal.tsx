"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { CaseStudy } from "@/lib/caseStudies";

interface CaseStudyModalProps {
  caseStudy: CaseStudy;
  open: boolean;
  onClose: () => void;
}

// Full case study write-up as a modal (triggered from a "Show details"
// button on a ProofSection card) instead of an inline accordion — content
// comes from lib/caseStudies.ts, the same data the standalone
// /case-study/[slug] page renders, so the two never drift apart.
export default function CaseStudyModal({ caseStudy, open, onClose }: CaseStudyModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-mount flag to gate document.body portal access (unavailable during SSR)
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="case-study-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={caseStudy.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-90 flex items-start justify-center overflow-y-auto bg-navy-950/80 px-3 py-16 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute -top-13 right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-800 shadow-lg transition-colors hover:bg-surface hover:text-navy-900 sm:right-3 sm:top-3 sm:shadow-none"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
              </svg>
            </button>

            <div className="max-h-[calc(90dvh-3.5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-navy-900 p-6 shadow-2xl sm:max-h-[85dvh] sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {caseStudy.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{caseStudy.subhead}</p>

              <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-300">
                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                    {caseStudy.problemHeading ?? "The problem"}
                  </h3>
                  <p className="mt-2">{caseStudy.problem}</p>
                </section>

                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                    {caseStudy.whatWeDidHeading ?? "What the agent did"}
                  </h3>
                  <p className="mt-2">{caseStudy.whatAgentDid.intro}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {caseStudy.whatAgentDid.stats.map((stat) => (
                      <li key={stat}>{stat}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                    {caseStudy.result.heading}
                  </h3>
                  <p className="mt-2">{caseStudy.result.intro}</p>
                  {caseStudy.result.projects.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5">
                      {caseStudy.result.projects.map((project) => (
                        <li key={project}>{project}</li>
                      ))}
                    </ul>
                  )}
                  {caseStudy.result.closing && <p className="mt-2">{caseStudy.result.closing}</p>}
                </section>

                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                    What this does not show
                  </h3>
                  <p className="mt-2">{caseStudy.whatThisDoesNotShow}</p>
                </section>

                <section>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                    {caseStudy.otherTradesHeading ?? "If you run HVAC, plumbing or roofing"}
                  </h3>
                  <p className="mt-2">{caseStudy.ifYouRunOtherTrades}</p>
                </section>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-base text-slate-300">{caseStudy.seeProof}</p>
                <a
                  href="#get-started"
                  onClick={onClose}
                  className="mt-4 inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-colors hover:bg-accent-hover"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
