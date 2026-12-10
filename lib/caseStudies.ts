// Single source of truth for case study content — shared by the homepage
// Proof section/modal (components/ProofSection.tsx, CaseStudyModal.tsx) and
// the standalone long-form page (app/case-study/[slug]/page.tsx) so the two
// presentations never drift out of sync with each other.
export interface CaseStudy {
  slug: string;
  tags: string[];
  title: string;
  subhead: string;
  // Falls back to title/subhead when omitted — set these when the on-page
  // H1/subhead don't make a great <title>/meta description on their own
  // (see app/case-study/[slug]/page.tsx).
  seoTitle?: string;
  seoDescription?: string;
  // Any YouTube link (watch/youtu.be/shorts), Google Drive share link
  // (.../file/d/<id>/...), or direct video file URL — see VideoEmbed.
  videoUrl: string;
  videoTitle: string;
  problem: string;
  whatAgentDid: {
    intro: string;
    stats: string[];
  };
  result: {
    heading: string;
    intro: string;
    projects: string[];
    closing: string;
  };
  whatThisDoesNotShow: string;
  ifYouRunOtherTrades: string;
  seeProof: string;
}

// Placeholder — the real walkthrough recording hasn't been made yet. Swap
// for the final YouTube link, a Google Drive share link, or a direct video
// file URL once it exists; VideoEmbed resolves any of those automatically.
const PLACEHOLDER_VIDEO_URL = "https://www.youtube.com/watch?v=EBg0Buy1hHw";

export const caseStudies: CaseStudy[] = [
  {
    slug: "us-pro-paint",
    tags: ["Painting & Renovation", "Call Recovery", "AI Voice Agent"],
    title: "14 estimates booked from leads nobody was calling back",
    subhead:
      "How an AI voice agent worked an unworked lead list for a US painting and renovation company, and what it did and did not prove.",
    seoTitle: "14 Estimates Booked From Unworked Leads: US Painting Case Study",
    seoDescription:
      "An AI voice agent worked a US painting company's unworked lead list: 1,000+ leads, 5,400+ dial attempts, 14 booked estimates. Real numbers, no revenue claims.",
    videoUrl: PLACEHOLDER_VIDEO_URL,
    videoTitle: "US Pro Paint case study walkthrough",
    problem:
      "US Pro Paint & Renovation is a painting and renovation contractor in Massachusetts. Like most trades businesses, it had a list of leads nobody was working. It was busy season, and follow-up on older leads kept slipping. That list was full of people who had already asked for a quote, and then nobody called back.",
    whatAgentDid: {
      intro:
        "We put an AI voice agent, Jessica, on that list. She called evenings and weekends and kept following up, which is the part a person rarely sustains alongside a full workload. This is call recovery: reaching the people who already raised their hand.",
      stats: [
        "1,000+ leads worked (1,061 received at least one call attempt)",
        "5,400+ dial attempts logged",
      ],
    },
    result: {
      heading: "The result: 14 booked estimates",
      intro:
        "14 confirmed estimate appointments, each with the homeowner's name, address, project type, date/time and email captured on the call. A few of the projects (town and project type only):",
      projects: [
        "Kitchen refinishing, Dorchester",
        "Deck replacement, Sutton",
        "Exterior painting, Brockton",
        "Cabinet painting, Hull",
        "Siding, Attleboro",
        "Roof snow removal, Norwood",
      ],
      closing:
        "That is 14 booked estimates from 1,061 leads, about 1.3%. We think you should see the real ratio.",
    },
    whatThisDoesNotShow:
      "These are booked estimates. We are not claiming closed jobs, revenue or ROI, because the data doesn't show them. It shows real appointments with real homeowners, recovered from a list that was going nowhere.",
    ifYouRunOtherTrades:
      "This client is a painting and renovation company, not HVAC. The problem is the same missed-lead problem every trades business has: old quote lists, missed calls, requests nobody followed up on.",
    seeProof:
      "We'll show you the call log and play you the actual recordings, with customer details removed.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
