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
  // Section headings below default to the original "AI voice agent, call
  // recovery" case study's wording when omitted, so us-pro-paint needs no
  // changes. A differently-shaped case study (not an agent placing calls,
  // not trades-specific) can override them.
  problemHeading?: string; // default "The problem"
  problem: string;
  whatWeDidHeading?: string; // default "What the agent did"
  whatAgentDid: {
    intro: string;
    stats: string[];
  };
  result: {
    heading: string;
    intro: string;
    // Both optional in practice — leave projects: [] and closing: "" when a
    // case study has no itemized list or no closing line (see templates,
    // which skip rendering them when empty).
    projects: string[];
    closing: string;
  };
  whatThisDoesNotShow: string;
  otherTradesHeading?: string; // default "If you run HVAC, plumbing or roofing"
  ifYouRunOtherTrades: string;
  seeProof: string;
}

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
    videoUrl: "https://youtu.be/SVE64RMLeBY",
    videoTitle: "AI Voice Agent for Home Services: 14 Booked Estimates From an Unworked Lead List",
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
  {
    slug: "review-requests",
    tags: ["Review Requests", "Google Reviews", "Customer Follow-Up"],
    title: "Automatic review requests after every checkout",
    subhead:
      "A customer pays, and about a minute later gets a text and an email asking them to rate the visit — with safeguards so nobody gets asked twice, and checkout lines that aren't visits get skipped.",
    seoTitle: "Automatic Review Requests After Every Checkout: Case Study",
    seoDescription:
      "See how an automated flow sends a review request about a minute after each payment, routes happy and unhappy customers differently, and skips checkout lines that aren't visits.",
    videoUrl: "https://youtu.be/xs0yobMfi1U",
    videoTitle: "Automatic Review Requests After Every Checkout: How It Works",
    problem:
      "Review requests usually go out blind. Every checkout line gets treated the same, whether it was an actual visit or something like a card fee, and a customer who had a bad experience gets pushed straight toward a public review with no chance to flag the problem first.",
    whatWeDidHeading: "What we built",
    whatAgentDid: {
      intro: "We built an automated review-request flow that triggers directly off each payment:",
      stats: [
        "A text and email go out about a minute after the customer pays, asking them to rate the visit",
        "A happy rating gets a direct link to leave a Google review",
        "A bad rating sends an apology to the customer, and alerts the owner by text and email with a follow-up task — not a public review request",
        "Each customer is asked only once, and checkout lines that aren't visits, like card fees, are skipped",
      ],
    },
    result: {
      heading: "The outcome",
      intro:
        "This has been tested on real checkouts: correctly skipping non-visit charges, asking each customer once, and routing happy and unhappy ratings differently.",
      projects: [],
      closing: "",
    },
    whatThisDoesNotShow:
      "This shows the review-request flow working correctly on real checkouts: correct timing, correct routing, and non-visit charges skipped. It does not show a count of five-star reviews, revenue, or ranking changes, because we aren't claiming those numbers here.",
    otherTradesHeading: "Works for any checkout-based business",
    ifYouRunOtherTrades:
      "This isn't specific to one trade. Any business that checks customers out — a salon, a shop, a clinic, a contractor — can run the same pattern: trigger off the payment, skip non-visit charges, and route unhappy customers to the owner instead of a public review.",
    seeProof: "We'll show you the actual message flow and the safeguards in action.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
