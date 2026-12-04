import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://join.capitalgainsresearch.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Capital Gains Research | SEBI Registered Research Analyst (INH000030986)",
    template: "%s | Capital Gains Research",
  },
  description:
    "Official portal of Capital Gains Research (SEBI Reg. No. INH000030986). Indian Stock Market updates, technical analysis, quarterly earnings, IPO reviews, and market learning in English & Telugu.",
  applicationName: "Capital Gains Research",
  authors: [{ name: "Capital Gains Research", url: siteUrl }],
  creator: "Capital Gains Research",
  publisher: "Capital Gains Research",
  category: "Finance & Market Education",
  keywords: [
    "Capital Gains Research",
    "SEBI Registered Research Analyst",
    "INH000030986",
    "Indian Stock Market Updates",
    "Telugu Stock Market Learning",
    "Stock Market Learning Telugu",
    "Nifty 50 Technical Analysis",
    "Bank Nifty Research",
    "Indian Stock Market Research",
    "IPO Analysis India",
    "Quarterly Earnings Results",
    "Price Action Trading Concepts",
    "SEBI Research Analyst Telegram",
    "Financial Market Education India",
  ],
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-IN": siteUrl,
      "te-IN": `${siteUrl}/telugu-stock-market-learning`,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
      { url: "/Logo.jpeg" },
    ],
    apple: [
      { url: "/apple-icon.png" },
      { url: "/Logo.jpeg" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Capital Gains Research | SEBI Registered Research Analyst (INH000030986)",
    description:
      "Indian Stock Market Updates, Explained Simply. Educational insights, quarterly earnings, IPOs, and technical analysis on Telegram.",
    url: siteUrl,
    siteName: "Capital Gains Research",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/Logo.jpeg",
        width: 640,
        height: 640,
        alt: "Capital Gains Research - SEBI Registered Research Analyst INH000030986",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capital Gains Research | SEBI Registered Research Analyst",
    description:
      "Simplified Indian stock market updates, IPO information, and technical analysis education.",
    images: ["/Logo.jpeg"],
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.3850;78.4867",
    "ICBM": "17.3850, 78.4867",
    "rating": "General",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E441F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Comprehensive Structured Data (SEO + GEO + AEO + AXO)
  const financialServiceSchema = {
    "@context": "https://schema.org",
    "@type": ["FinancialService", "EducationalOrganization"],
    "@id": `${siteUrl}/#organization`,
    name: "Capital Gains Research",
    legalName: "Capital Gains Research",
    alternateName: ["CGR", "Capital Gains Research Analyst"],
    url: siteUrl,
    logo: `${siteUrl}/Logo.jpeg`,
    image: `${siteUrl}/Logo.jpeg`,
    description:
      "Capital Gains Research is a SEBI Registered Research Analyst (INH000030986) providing educational research and simplified Indian stock market analysis.",
    identifier: "INH000030986",
    taxID: "INH000030986",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "SEBI Research Analyst Registration",
      credentialCategory: "SEBI Registered Research Analyst",
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "Securities and Exchange Board of India (SEBI)",
        url: "https://www.sebi.gov.in",
      },
      validIn: {
        "@type": "AdministrativeArea",
        name: "India",
      },
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Indian Stock Market",
      "Technical Analysis",
      "Price Action",
      "IPO Analysis",
      "Corporate Earnings",
      "Financial Market Education",
      "Nifty 50 and Bank Nifty Trends",
      "Telugu Stock Market Learning",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    sameAs: [
      "https://t.me/capitalgainsresearch",
      "https://join.capitalgainsresearch.com",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Capital Gains Research",
    description: "Indian Stock Market Updates and Technical Analysis, Explained Simply.",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: ["en-IN", "te-IN"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Capital Gains Research a SEBI registered entity?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Capital Gains Research is a SEBI Registered Research Analyst under Registration Number INH000030986, operating as an Individual research analyst in compliance with applicable SEBI regulations.",
        },
      },
      {
        "@type": "Question",
        name: "What type of stock market content does Capital Gains Research provide?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Capital Gains Research provides simplified educational insights, Indian stock market updates, company quarterly earnings announcements, IPO research, and technical analysis concepts including chart reading and price action.",
        },
      },
      {
        "@type": "Question",
        name: "Does Capital Gains Research offer Telugu stock market learning?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Capital Gains Research provides stock market learning and market research updates for Telugu-speaking audiences through dedicated educational channels and pages.",
        },
      },
      {
        "@type": "Question",
        name: "Does SEBI registration guarantee returns or market performance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. SEBI registration does not guarantee the performance of the Research Analyst or assure returns to investors. All investments in securities markets are subject to market risks, and all content is intended strictly for educational and informational purposes.",
        },
      },
      {
        "@type": "Question",
        name: "How can I join the official Capital Gains Research Telegram channel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can join the verified official Telegram channel directly through the Join buttons on the official Capital Gains Research website at https://join.capitalgainsresearch.com.",
        },
      },
    ],
  };

  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(financialServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#F8FAF8] text-[#141A16] antialiased selection:bg-[#0E441F] selection:text-white"
        suppressHydrationWarning
      >
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1504339398459073&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1504339398459073');
            fbq('track', 'PageView');
          `}
        </Script>
        {/* End Meta Pixel Code */}
      </body>
    </html>
  );
}
