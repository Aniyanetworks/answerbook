import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { PhoneLink, EmailLink } from "@/components/ContactLinks";

const niches = [
  { href: "/hvac-ontario", label: "HVAC Contractors" },
  { href: "/appliance-repair-ontario", label: "Appliance Repair" },
  { href: "/plumbing-ontario", label: "Plumbing Contractors" },
];

const company = [
  { href: "/blog", label: "Blog" },
  { href: "/proof", label: "Proof" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export default function Footer() {
  return (
    <footer className="bg-grid-dark mt-auto border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/wordmark-dark.png"
                alt="answer&book"
                // Intrinsic size ~= rendered size (h-8), so next/image's
                // srcset tops out at a few hundred px instead of 3840px.
                width={173}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-sm">
              Missed-call recovery, speed-to-lead follow-up, and review
              automation for Ontario home-service contractors.
            </p>
            {siteConfig.social.youtube && (
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="answer&book on YouTube"
                className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-colors hover:text-accent"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.376.55A3.017 3.017 0 00.502 6.186 31.5 31.5 0 000 12a31.5 31.5 0 00.502 5.814 3.016 3.016 0 002.122 2.136C4.495 20.5 12 20.5 12 20.5s7.505 0 9.376-.55a3.016 3.016 0 002.122-2.136A31.5 31.5 0 0024 12a31.5 31.5 0 00-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z" />
                </svg>
              </a>
            )}
            <p className="mt-3 text-[15px] text-slate-500">
              {siteConfig.brandName} is a product of{" "}
              <a
                href="https://aniyanetworks.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 underline underline-offset-2 transition-colors hover:text-accent"
              >
                Aniya Network Solutions Inc.
              </a>
            </p>
          </div>

          {/* These links should not have to expose in home page now */}
          {/* <div>
            <p className="text-sm font-semibold text-white">For Contractors</p>
            <ul className="mt-3 space-y-2">
              {niches.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-slate-400 transition-colors hover:text-accent">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          <div>
            <p className="text-sm font-semibold text-white">Company</p>
            <ul className="mt-2 space-y-1">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="inline-block py-1.5 text-base text-slate-400 transition-colors hover:text-accent sm:text-sm">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            {/* TODO: confirm final business phone and email before launch. */}
            <ul className="mt-2 space-y-1 text-base text-slate-400 sm:text-sm">
              <li>
                <PhoneLink className="inline-block py-1.5 transition-colors hover:text-accent" />
              </li>
              <li>
                <EmailLink className="inline-block break-all py-1.5 transition-colors hover:text-accent" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[15px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All
            rights reserved.
          </p>
          <p>Serving home-service contractors across Ontario, Canada.</p>
        </div>

        <p className="mt-4 text-center text-[15px] text-slate-500">
          Designed &amp; Developed by{" "}
          <a
            href="https://aniyanetworks.net"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent transition-colors hover:text-white"
          >
            &copy; {new Date().getFullYear()} Aniya Network Solutions Inc.
          </a>
        </p>
      </div>
    </footer>
  );
}
