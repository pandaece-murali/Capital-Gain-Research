"use client";

import React from "react";

// Telegram link configuration
const TELEGRAM_LINK = "https://t.me/+BEcIgfYGRcVlNGU1";
const MEMBER_COUNT = "12.9K+";

const benefits = [
  {
    title: "Understanding Options Markets",
    desc: "Learn options concepts through research-backed educational content.",
  },
  {
    title: "Research & Market Analysis",
    desc: "Research coverage on selected companies and sectors.",
  },
  {
    title: "Market Research Support",
    desc: "Research support for platform-related queries.",
  },
  {
    title: "Educational Content",
    desc: "Research explainers, market observations and educational webinars.",
  },
];

export default function CapitalGainsLandingPage() {
  const handleCtaClick = (sourceId: "cta-primary" | "cta-secondary" | "cta-sticky") => {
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
    <div className="min-h-screen bg-[#0a1628] text-[#f5f8ff] antialiased pb-24 relative overflow-x-hidden">
      {/* Subtle radial background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(26,53,96,0.7) 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 80% 80%, rgba(200,151,42,0.08) 0%, transparent 60%)",
        }}
      />

      {/* TOP BAR */}
      <div className="relative z-10 flex items-center justify-center gap-2.5 py-3 px-4 bg-[#c8972a]/12 border-b border-[#c8972a]/25 text-[11px] sm:text-xs font-semibold tracking-[0.05em] text-[#e8b84b] uppercase text-center">
        <span className="w-2 h-2 rounded-full bg-[#e8b84b] animate-pulse shrink-0" />
        <span>
          SEBI Registered Research Analyst &bull;{" "}
          <strong className="font-mono text-white bg-[#c8972a]/30 border border-[#e8b84b]/40 px-2 py-0.5 rounded-full">
            INH000030986
          </strong>
        </span>
      </div>

      <main className="relative z-10 max-w-[520px] mx-auto px-5 pt-6 pb-8">
        {/* HERO */}
        <section className="text-center pb-5">
          {/* Logo Avatar Ring */}
          <div className="relative inline-block mb-4">
            <div className="w-[136px] h-[136px] sm:w-[152px] sm:h-[152px] rounded-full bg-gradient-to-br from-[#c8972a] to-[#1a3560] p-[4px] flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(200,151,42,0.25)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#112240]">
                <img
                  src="/Logo.jpeg"
                  alt="Capital Gains Research"
                  className="w-full h-full object-cover rounded-full block"
                />
              </div>
            </div>
            <div className="absolute -bottom-1.5 -right-2 bg-[#c8972a] text-[#0a1628] text-[11px] font-bold px-2.5 py-0.5 rounded-full tracking-[0.06em] uppercase whitespace-nowrap border-2 border-[#0a1628]">
              &#10003; SEBI Reg.
            </div>
          </div>

          <p className="text-[11px] tracking-[0.18em] uppercase text-[#c8972a] font-semibold mb-2">
            Research &amp; Market Education
          </p>

          <h1 className="text-[clamp(26px,6.5vw,38px)] font-extrabold leading-[1.15] text-[#f5f8ff] mb-2">
            Learn with
            <br />
            <span className="text-[#e8b84b]">Capital Gains Research</span>
          </h1>

          <p className="text-[14px] sm:text-[15px] text-[#8899bb] leading-[1.5] mb-5">
            Daily Market Research &bull; Equity Research &bull; Educational
            Insights
          </p>

          {/* ABOVE-FOLD CTA */}
          <a
            id="cta-primary"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-primary")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 w-full max-w-[440px] mx-auto bg-gradient-to-br from-[#0284c7] to-[#0369a1] hover:from-[#0369a1] hover:to-[#075985] text-white text-[18px] sm:text-[19px] font-extrabold py-5 px-8 rounded-[16px] shadow-[0_10px_34px_rgba(2,132,199,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Join Research Community &mdash; Free</span>
          </a>

          <p className="text-[11px] text-[#8899bb] mt-2.5">
            Access research updates and educational content.
          </p>

          {/* SOCIAL PROOF */}
          <div className="flex items-center justify-center gap-2 text-[12px] text-[#8899bb] mt-3.5">
            <div className="flex">
              {["R", "S", "A", "P", "+"].map((letter, idx) => (
                <div
                  key={idx}
                  className={`w-6 h-6 rounded-full bg-[#1a3560] border-2 border-[#0a1628] flex items-center justify-center text-[10px] text-[#c8972a] font-bold ${
                    idx > 0 ? "-ml-1.5" : ""
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
            <span>
              Join our growing{" "}
              <strong className="text-[#f5f8ff]">research</strong> community (
              {MEMBER_COUNT})
            </span>
          </div>
        </section>

        {/* TRUST PILLS */}
        <section className="flex justify-center gap-2.5 flex-wrap my-6">
          <div className="flex items-center gap-1.5 bg-[#0e1e3a] border border-[#c8972a]/20 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f5f8ff]">
            <span>&#127963;&#65039;</span> SEBI Registered
          </div>
          <div className="flex items-center gap-1.5 bg-[#0e1e3a] border border-[#c8972a]/20 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f5f8ff]">
            <span>&#128202;</span> Market Research
          </div>
          <div className="flex items-center gap-1.5 bg-[#0e1e3a] border border-[#c8972a]/20 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f5f8ff]">
            <span>&#127470;&#127475;</span> Made for Indian Markets
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-[#0e1e3a] border border-white/[0.06] rounded-[18px] p-5 sm:p-6 mb-6">
          <p className="text-[12px] tracking-[0.1em] uppercase text-[#c8972a] font-semibold mb-4">
            What you get inside
          </p>
          <div className="divide-y divide-white/[0.05]">
            {benefits.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="w-[22px] h-[22px] rounded-full bg-[#c8972a]/15 flex items-center justify-center text-[#e8b84b] text-xs font-bold shrink-0 mt-0.5">
                  &#10003;
                </div>
                <p className="text-[14px] text-[#f5f8ff] leading-[1.5]">
                  <strong className="text-[#e8b84b] font-semibold">
                    {item.title}
                  </strong>{" "}
                  &mdash; {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SEBI BOX */}
        <section className="flex items-center gap-3.5 bg-[#c8972a]/[0.07] border border-[#c8972a]/30 rounded-[14px] p-4 mb-6">
          <div className="text-[26px] shrink-0">&#128737;&#65039;</div>
          <div className="text-[13px] leading-[1.5] text-[#f5f8ff]">
            <strong className="text-[#e8b84b] block mb-0.5 text-[14px]">
              SEBI Registered Research Analyst
            </strong>
            Capital Gains Research is a SEBI Registered Research Analyst
            (Registration No.{" "}
            <strong className="text-white font-mono">INH000030986</strong>).
            Research services are offered in accordance with applicable SEBI
            regulations.
          </div>
        </section>

        {/* SECONDARY CTA */}
        <section className="text-center mb-4">
          <a
            id="cta-secondary"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-secondary")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 w-full max-w-[440px] mx-auto bg-gradient-to-br from-[#0284c7] to-[#0369a1] hover:from-[#0369a1] hover:to-[#075985] text-white text-[18px] sm:text-[19px] font-extrabold py-5 px-8 rounded-[16px] shadow-[0_10px_34px_rgba(2,132,199,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Join Research Community &mdash; Free</span>
          </a>
          <p className="text-[11px] text-[#8899bb] mt-2.5">
            Access research updates and educational content.
          </p>
        </section>

        {/* FOOTER / SEBI DISCLAIMER */}
        <footer className="text-center pt-6 border-t border-white/[0.06] text-[10px] text-[#8899bb]/70 leading-[1.6]">
          <p className="font-semibold text-[#8899bb] mb-1">
            &copy; 2026 Capital Gains Research. All rights reserved.
          </p>
          <p className="mb-2">
            SEBI Registered Research Analyst &bull; Reg. No.{" "}
            <strong className="text-[#e8b84b] font-mono">INH000030986</strong>
          </p>
          <p>
            Investments in securities are subject to market risks. Research
            services are intended for educational and informational purposes and
            should not be construed as assured returns or guaranteed investment
            outcomes. Please read all related documents carefully before
            investing.
          </p>
        </footer>
      </main>

      {/* STICKY BOTTOM CTA */}
      <aside className="fixed bottom-0 inset-x-0 z-50 bg-[#0a1628]/95 backdrop-blur-md border-t border-[#c8972a]/25 py-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.45)]">
        <div className="max-w-[520px] mx-auto">
          <a
            id="cta-sticky"
            href={TELEGRAM_LINK}
            onClick={() => handleCtaClick("cta-sticky")}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[440px] mx-auto text-center bg-gradient-to-br from-[#0284c7] to-[#0369a1] hover:from-[#0369a1] hover:to-[#075985] text-white text-[17px] sm:text-[18px] font-extrabold py-4 px-7 rounded-[14px] shadow-[0_8px_24px_rgba(2,132,199,0.4)] transition-all cursor-pointer"
          >
            Join Research Community &mdash; Free
          </a>
        </div>
      </aside>
    </div>
  );
}
