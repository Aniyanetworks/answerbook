import type { Metadata } from "next";
import PageGlowBackground from "@/components/PageGlowBackground";
import ProofSection from "@/components/ProofSection";
import GetStartedSection from "@/components/GetStartedSection";
import { siteConfig } from "@/lib/config";

const TITLE = "Proof: Real Call Data From Our Automation Builds";
const DESCRIPTION =
  "See the actual call data behind what we build for home-service contractors — real numbers, no invented results.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/proof" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/proof`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ProofPage() {
  return (
    <>
      <PageGlowBackground />
      <ProofSection headingTag="h1" linkToPage />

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
