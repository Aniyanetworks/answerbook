import type { Metadata } from "next";
import { ArticleJsonLd } from "@/components/JsonLd";
import GetStartedSection from "@/components/GetStartedSection";
import PageGlowBackground from "@/components/PageGlowBackground";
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

const projects = [
  "Kitchen refinishing, Dorchester",
  "Deck replacement, Sutton",
  "Exterior painting, Brockton",
  "Cabinet painting, Hull",
  "Siding, Attleboro",
  "Roof snow removal, Norwood",
];

export default function UsProPaintCaseStudyPage() {
  return (
    <>
      <PageGlowBackground />
      <ArticleJsonLd headline="14 estimates booked from leads nobody was calling back" description={DESCRIPTION} path="/case-study/us-pro-paint" />

      <section className="bg-grid-dark relative -mt-28 overflow-hidden">
        <article className="relative mx-auto max-w-3xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            14 estimates booked from leads nobody was calling back
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            How an AI voice agent worked an unworked lead list for a US
            painting and renovation company, and what it did and did not
            prove.
          </p>

          <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-300">
            <section>
              <h2 className="text-xl font-semibold text-white">The problem</h2>
              <p className="mt-3">
                US Pro Paint &amp; Renovation is a painting and renovation
                contractor in Massachusetts. Like most trades businesses, it
                had a list of leads nobody was working. It was busy season,
                and follow-up on older leads kept slipping. That list was
                full of people who had already asked for a quote, and then
                nobody called back.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">What the agent did</h2>
              <p className="mt-3">
                We put an AI voice agent, Jessica, on that list. She called
                evenings and weekends and kept following up, which is the
                part a person rarely sustains alongside a full workload.
                This is call recovery: reaching the people who already
                raised their hand.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>1,000+ leads worked (1,061 received at least one call attempt)</li>
                <li>5,400+ dial attempts logged</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">The result: 14 booked estimates</h2>
              <p className="mt-3">
                14 confirmed estimate appointments, each with the
                homeowner&rsquo;s name, address, project type, date/time and
                email captured on the call. A few of the projects (town and
                project type only):
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
              <p className="mt-3">
                That is 14 booked estimates from 1,061 leads, about 1.3%. We
                think you should see the real ratio.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">What this does not show</h2>
              <p className="mt-3">
                These are booked estimates. We are not claiming closed jobs,
                revenue or ROI, because the data doesn&rsquo;t show them. It
                shows real appointments with real homeowners, recovered from
                a list that was going nowhere.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">If you run HVAC, plumbing or roofing</h2>
              <p className="mt-3">
                This client is a painting and renovation company, not HVAC.
                The problem is the same missed-lead problem every trades
                business has: old quote lists, missed calls, requests nobody
                followed up on.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">See the proof</h2>
              <p className="mt-3">
                We&rsquo;ll show you the call log and play you the actual
                recordings, with customer details removed.
              </p>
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
