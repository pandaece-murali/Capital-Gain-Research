"use client";

import React from "react";

// Telegram link configuration
const TELEGRAM_LINK = "https://t.me/+BEcIgfYGRcVlNGU1";
// Replace with your real channel member count (e.g. "5,200+")
const MEMBER_COUNT = "12.9K+";

const proofItems = [
  "IPO announcements and issue details as they happen",
  "Quarterly earnings, simplified into plain language",
  "Technical analysis and price-action education",
];

const previewShots = [
  {
    src: "/images/ipo-information.svg",
    alt: "Telegram post: IPO issue details breakdown",
  },
  {
    src: "/images/company-earnings.svg",
    alt: "Telegram post: quarterly earnings summary",
  },
  {
    src: "/images/technical-analysis.svg",
    alt: "Telegram post: price action chart explanation",
  },
];

export default function CapitalGainsLandingPage() {
  const handleCtaClick = (
    sourceId: "cta-primary" | "cta-secondary" | "cta-sticky"
  ) => {
    if (typeof window === "undefined") return;

    const win = window as unknown as {
      fbq?: (...args: unknown[]) => void;
      gtag?: (...args: unknown[]) => void;
    };

    if (typeof win.fbq === "function") {
      try {
        win.fbq("track", "Lead", {
          content_name: "telegram_join",
          source: sourceId,
        });
      } catch (err) {
        console.warn("Meta Pixel track error:", err);
      }
    }

    if (typeof win.gtag === "function") {
      try {
        win.gtag("event", "telegram_join_click", {
          button: sourceId,
        });
      } catch (err) {
        console.warn("GA4 track error:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0b2b22] antialiased pb-24">
      <main className="max-w-[720px] mx-auto px-5 py-5">
        {/* ===== ONE-SCREEN HERO ===== */}
        <section className="min-h-[100svh] flex flex-col justify-center text-center py-6">
          <div>
            <span className="inline-block border border-[#d7e3de] bg-[#f3f8f6] text-[#0f6b4f] text-xs font-semibold tracking-[0.04em] uppercase px-3.5 py-[7px] rounded-full mb-[22px]">
              SEBI Registered Research Analyst &bull; Reg. No. INH000030986
            </span>
          </div>

          <h1 className="text-[clamp(28px,7vw,44px)] font-extrabold leading-[1.15] tracking-[-0.02em] mb-3.5 text-[#0b2b22]">
            Daily Indian Market Updates &mdash;{" "}
            <span className="text-[#0f6b4f]">Free on Telegram.</span>
          </h1>

          <p className="text-[clamp(15px,4vw,18px)] text-[#5a6b65] leading-[1.5] max-w-[520px] mx-auto mb-[26px]">
            IPO notes, earnings breakdowns and chart setups, explained simply in
            English and Telugu. No fees. No tips. No spam.
          </p>

          <ul className="list-none max-w-[420px] w-full mx-auto mb-[30px] text-left">
            {proofItems.map((item, idx) => (
              <li
                key={idx}
                className="text-[15px] py-[9px] pl-[30px] relative border-b border-[#eef3f1] last:border-b-0 text-[#0b2b22]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1 top-[9px] text-[#0f6b4f] font-bold"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            id="cta-primary"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-primary")}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[420px] mx-auto bg-[#0f6b4f] hover:bg-[#0d5c44] text-white no-underline text-[18px] font-bold py-[18px] px-6 rounded-[12px] shadow-[0_6px_18px_rgba(15,107,79,0.28)] hover:shadow-[0_10px_24px_rgba(15,107,79,0.34)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
          >
            Get Today&apos;s Market Update &rarr; Free
          </a>

          <p className="text-[13px] text-[#5a6b65] mt-3">
            Opens in Telegram. No signup, no payment, leave anytime.
          </p>

          <p className="text-[13px] text-[#0b2b22] font-semibold mt-2">
            Join {MEMBER_COUNT} readers &bull; Updated daily
          </p>

          <p className="text-[11px] text-[#8a9893] leading-[1.5] mt-[34px] max-w-[560px] mx-auto">
            SEBI Registered Research Analyst (Individual) &bull; Reg. No.
            INH000030986 &bull; Educational content only. Investments are
            subject to market risks. SEBI registration does not guarantee
            returns.
          </p>
        </section>

        {/* ===== PROOF SECTION (below the fold) ===== */}
        <section className="py-14 border-t border-[#eef3f1] text-center">
          <h2 className="text-2xl font-bold text-[#0b2b22] mb-2">
            See what you&apos;ll actually get.
          </h2>
          <p className="text-[clamp(15px,4vw,18px)] text-[#5a6b65] leading-[1.5] max-w-[520px] mx-auto mb-6">
            Real posts from the channel &mdash; not promises.
          </p>

          <div className="my-6 grid grid-cols-2 gap-3 sm:gap-4">
            {previewShots.map((shot, idx) => (
              <img
                key={idx}
                src={shot.src}
                alt={shot.alt}
                className={`w-full border border-[#e3ebe8] rounded-[12px] block shadow-2xs ${
                  idx === 2 ? "col-span-2 max-w-[calc(50%-0.5rem)] mx-auto" : ""
                }`}
              />
            ))}
          </div>

          <a
            id="cta-secondary"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-secondary")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#0b2b22] hover:bg-[#133d31] text-white no-underline font-bold py-[15px] px-[30px] rounded-[10px] mt-2.5 transition-colors cursor-pointer"
          >
            Join the Channel Free &rarr;
          </a>
        </section>
      </main>

      {/* ===== STICKY BOTTOM CTA ===== */}
      <aside className="fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#d7e3de] py-3 px-4 shadow-[0_-4px_16px_rgba(11,43,34,0.08)]">
        <div className="max-w-[720px] mx-auto">
          <a
            id="cta-sticky"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-sticky")}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[420px] mx-auto text-center bg-[#0f6b4f] hover:bg-[#0d5c44] text-white no-underline text-[16px] sm:text-[17px] font-bold py-3.5 px-6 rounded-[12px] shadow-[0_4px_14px_rgba(15,107,79,0.28)] transition-all cursor-pointer"
          >
            Join the Channel Free &rarr;
          </a>
        </div>
      </aside>
    </div>
  );
}
