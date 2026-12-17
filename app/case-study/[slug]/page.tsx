import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleJsonLd } from "@/components/JsonLd";
import GetStartedSection from "@/components/GetStartedSection";
import PageGlowBackground from "@/components/PageGlowBackground";
import VideoEmbed from "@/components/VideoEmbed";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { siteConfig } from "@/lib/config";

// One of these per case study in lib/caseStudies.ts — add an entry there and
// its page, sitemap entry, and metadata all appear automatically.
export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return {};

  // Plain string, no manual brand suffix — the root layout's title.template
  // ("%s | answer&book") appends it once. Adding the brand here too would
  // double it up.
  const title = caseStudy.seoTitle ?? caseStudy.title;
  const description = caseStudy.seoDescription ?? caseStudy.subhead;

  return {
    title,
    description,
    alternates: { canonical: `/case-study/${slug}` },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/case-study/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();

  const description = caseStudy.seoDescription ?? caseStudy.subhead;

  return (
    <>
      <PageGlowBackground />
      <ArticleJsonLd headline={caseStudy.title} description={description} path={`/case-study/${slug}`} />

      <section className="bg-grid-dark relative -mt-28 overflow-hidden">
        <article className="relative mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
          <Link
            href="/proof"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
                clipRule="evenodd"
              />
            </svg>
            Back to Proof
          </Link>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white">{caseStudy.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{caseStudy.subhead}</p>

          <VideoEmbed url={caseStudy.videoUrl} title={caseStudy.videoTitle} className="mt-8" />

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-300">
            <section>
              <h2 className="text-xl font-semibold text-white">
                {caseStudy.problemHeading ?? "The problem"}
              </h2>
              <p className="mt-3">{caseStudy.problem}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                {caseStudy.whatWeDidHeading ?? "What the agent did"}
              </h2>
              <p className="mt-3">{caseStudy.whatAgentDid.intro}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {caseStudy.whatAgentDid.stats.map((stat) => (
                  <li key={stat}>{stat}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">{caseStudy.result.heading}</h2>
              <p className="mt-3">{caseStudy.result.intro}</p>
              {caseStudy.result.projects.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {caseStudy.result.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
              )}
              {caseStudy.result.closing && <p className="mt-3">{caseStudy.result.closing}</p>}
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">What this does not show</h2>
              <p className="mt-3">{caseStudy.whatThisDoesNotShow}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                {caseStudy.otherTradesHeading ?? "If you run HVAC, plumbing or roofing"}
              </h2>
              <p className="mt-3">{caseStudy.ifYouRunOtherTrades}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">See the proof</h2>
              <p className="mt-3">{caseStudy.seeProof}</p>
              <a
                href="#get-started"
                className="mt-6 inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-7 py-3 text-base font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-colors hover:bg-accent-hover"
              >
                Book a Call
              </a>
            </section>
          </div>
        </article>
      </section>

      <GetStartedSection
        heading="Get started today"
        subheading="Tell us about your business and we'll reach out to get your automation system live."
        bullets={[
          "Missed-call text-back (automatic, 24/7)",
          "Speed-to-lead follow-up sequences",
          "Appointment reminders (SMS + email)",
          "Automated review requests after every job",
        ]}
        formId={siteConfig.ghl.formIds.home}
        formTitle="Get Started Form"
      />
    </>
  );
}
