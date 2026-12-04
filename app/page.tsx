"use client";

import React from "react";

// Telegram link configuration
const TELEGRAM_LINK = "https://t.me/+BEcIgfYGRcVlNGU1";
// Replace with your real channel member count (e.g. "5,200+")
const MEMBER_COUNT = "12.9K+";

const proofItems = [
  "Nifty 50, Sensex & Bank Nifty daily updates and key points",
  "IPO announcements and issue details as they happen",
  "Quarterly earnings, simplified into plain language",
  "Technical analysis and price-action education",
];

export default function CapitalGainsLandingPage() {
  const handleCtaClick = (sourceId: "cta-primary" | "cta-sticky") => {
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
    <div className="min-h-screen bg-white text-[#0b2b22] antialiased pb-20">
      <main className="max-w-[720px] mx-auto px-4 py-3 sm:py-5">
        {/* ===== COMPACT ABOVE-THE-FOLD HERO ===== */}
        <section className="flex flex-col justify-center text-center pt-1 pb-5 sm:py-5">
          <div className="mb-2">
            <img
              src="/Logo.jpeg"
              alt="Capital Gains Research"
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl object-contain mx-auto border border-[#d7e3de] shadow-2xs"
            />
          </div>

          <div>
            <span className="inline-flex flex-wrap items-center justify-center gap-1.5 border border-[#0f6b4f]/30 bg-[#f3f8f6] text-[#0b2b22] text-[11px] font-semibold tracking-[0.04em] uppercase px-3 py-1 rounded-full mb-2.5">
              <span>SEBI Registered Research Analyst &bull; Reg. No.</span>
              <span className="bg-[#0f6b4f] text-white font-mono font-bold px-2 py-0.5 rounded-full tracking-wider">
                INH000030986
              </span>
            </span>
          </div>

          <h1 className="text-[clamp(24px,6vw,40px)] font-extrabold leading-[1.15] tracking-[-0.02em] mb-4 text-[#0b2b22]">
            Daily Indian Market Updates &mdash;{" "}
            <span className="text-[#0f6b4f]">Free on Telegram.</span>
          </h1>

          <a
            id="cta-primary"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-primary")}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[420px] mx-auto bg-[#0284c7] hover:bg-[#0369a1] text-white no-underline text-[16px] sm:text-[18px] font-bold py-3.5 sm:py-4 px-5 rounded-[12px] shadow-[0_6px_18px_rgba(2,132,199,0.28)] hover:shadow-[0_10px_24px_rgba(2,132,199,0.36)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
          >
            Join Free Telegram Channel &rarr;
          </a>

          <p className="text-[12px] text-[#5a6b65] mt-2">
            Opens in Telegram. No signup, no payment, leave anytime.
          </p>

          <p className="text-[12px] text-[#0b2b22] font-semibold mt-1 mb-4">
            Join {MEMBER_COUNT} readers &bull; Updated daily
          </p>

          <p className="text-[14px] sm:text-[17px] text-[#5a6b65] leading-[1.4] max-w-[520px] mx-auto mb-3.5">
            Nifty 50, Sensex, IPO notes, earnings breakdowns and chart setups,
            explained simply in English, Telugu and Hindi. No fees. No tips. No
            spam.
          </p>

          <ul className="list-none max-w-[420px] w-full mx-auto mb-4 text-left">
            {proofItems.map((item, idx) => (
              <li
                key={idx}
                className="text-[13.5px] sm:text-[15px] py-1.5 pl-6 relative border-b border-[#eef3f1] last:border-b-0 text-[#0b2b22]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1 top-1.5 text-[#0f6b4f] font-bold"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* ===== SEBI DISCLAIMER (BOTTOM FOOTER) ===== */}
        <footer className="border-t border-[#eef3f1] pt-4 pb-2 text-center max-w-[600px] mx-auto">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5a6b65] mb-1">
            Important SEBI Disclaimer
          </p>
          <p className="text-[10px] text-[#8a9893] leading-[1.45] space-y-1">
            Capital Gains Research is a SEBI Registered Research Analyst
            (Registration No.:{" "}
            <strong className="text-[#0b2b22] font-mono font-bold">
              INH000030986
            </strong>
            ). The information and research
            content shared through this platform are subject to applicable SEBI
            regulations and are intended strictly for informational and
            educational purposes. Market-related information, research and
            analysis should not be considered a guarantee of future performance.
            Investments in securities markets are subject to market risks. Past
            performance is not indicative of future results. Investors should
            read all relevant documents carefully and consider their financial
            objectives and risk tolerance before making investment decisions.
            SEBI registration does not guarantee the performance of the Research
            Analyst or assure returns to investors.
          </p>
        </footer>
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
            className="block w-full max-w-[420px] mx-auto text-center bg-[#0284c7] hover:bg-[#0369a1] text-white no-underline text-[16px] sm:text-[17px] font-bold py-3.5 px-6 rounded-[12px] shadow-[0_4px_14px_rgba(2,132,199,0.28)] transition-all cursor-pointer"
          >
            Join Free Telegram Channel &rarr;
          </a>
        </div>
      </aside>
    </div>
  );
}
