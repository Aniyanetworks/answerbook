import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleJsonLd } from "@/components/JsonLd";
import GetStartedSection from "@/components/GetStartedSection";
import PageGlowBackground from "@/components/PageGlowBackground";
import VideoEmbed from "@/components/VideoEmbed";
import { getCaseStudy } from "@/lib/caseStudies";
import { siteConfig } from "@/lib/config";

const TITLE = "14 Estimates Booked From Unworked Leads: US Painting Case Study";
const DESCRIPTION =
  "An AI voice agent worked a US painting company's unworked lead list: 1,000+ leads, 5,400+ dial attempts, 14 booked estimates. Real numbers, no revenue claims.";

export const metadata: Metadata = {
  // Plain string, no manual brand suffix — the root layout's title.template
  // ("%s | answer&book") appends it once. Adding the brand here too would
  // double it up.
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/case-study/us-pro-paint" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/case-study/us-pro-paint`,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function UsProPaintCaseStudyPage() {
  const caseStudy = getCaseStudy("us-pro-paint");
  if (!caseStudy) notFound();

  return (
    <>
      <PageGlowBackground />
      <ArticleJsonLd headline={caseStudy.title} description={DESCRIPTION} path="/case-study/us-pro-paint" />

      <section className="bg-grid-dark relative -mt-28 overflow-hidden">
        <article className="relative mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
          <h1 className="text-4xl font-bold tracking-tight text-white">{caseStudy.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{caseStudy.subhead}</p>

          <VideoEmbed url={caseStudy.videoUrl} title={caseStudy.videoTitle} className="mt-8" />

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-300">
            <section>
              <h2 className="text-xl font-semibold text-white">The problem</h2>
              <p className="mt-3">{caseStudy.problem}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">What the agent did</h2>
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
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {caseStudy.result.projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
              <p className="mt-3">{caseStudy.result.closing}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">What this does not show</h2>
              <p className="mt-3">{caseStudy.whatThisDoesNotShow}</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">If you run HVAC, plumbing or roofing</h2>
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
