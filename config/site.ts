/**
 * Site configuration for GotScammed.org
 */

export const siteConfig = {
  name: "GotScammed.org",
  title: "GotScammed.org - Scam Awareness & Prevention Hub",
  description: "Professional, trustworthy resource hub for recognizing, avoiding, and recovering from scams. Get help, learn protection strategies, and find official reporting channels.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gotscammed.org",
  ogImage: "/images/og-image.jpg",
  links: {
    github: "https://github.com/gotscammed",
    twitter: "https://twitter.com/gotscammed",
  },
  keywords: [
    "scam awareness",
    "scam prevention",
    "fraud protection",
    "phishing",
    "online safety",
    "scam recovery",
    "report scam",
    "consumer protection",
  ],
  author: {
    name: "GotScammed.org Team",
    url: "https://gotscammed.org/about",
  },
  locale: "en",
  defaultLocale: "en",
  locales: ["en", "gr", "fr", "de"], // Phase 2+
};

export const navigation = {
  main: [
    { name: "About", href: "/about" },
    { name: "Scam Types", href: "/scams" },
    { name: "Protection Guides", href: "/guides" },
    { name: "Recovery", href: "/recovery" },
    { name: "Alerts", href: "/alerts" },
    { name: "Resources", href: "/resources" },
    { name: "Report", href: "/report" },
    { name: "Contact", href: "/contact" },
  ],
  footer: {
    main: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Resources", href: "/resources" },
      { name: "Scam Alerts", href: "/alerts" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/legal/privacy" },
      { name: "Terms of Service", href: "/legal/terms" },
      { name: "Cookie Policy", href: "/legal/cookies" },
    ],
    social: [
      { name: "Twitter", href: "https://twitter.com/gotscammed", icon: "Twitter" },
      { name: "Facebook", href: "https://facebook.com/gotscammed", icon: "Facebook" },
    ],
  },
};

export const reportingAuthorities = {
  US: [
    { name: "FBI Internet Crime Complaint Center", url: "https://www.ic3.gov/", acronym: "IC3" },
    { name: "Federal Trade Commission", url: "https://reportfraud.ftc.gov/", acronym: "FTC" },
  ],
  EU: [
    { name: "Europol", url: "https://www.europol.europa.eu/report-a-crime", acronym: "Europol" },
  ],
  GR: [
    { name: "Greek Cyber Crime Unit", url: "https://www.cybercrimeunit.gov.gr/", acronym: "CCU" },
  ],
  UK: [
    { name: "Action Fraud", url: "https://www.actionfraud.police.uk/", acronym: "AF" },
  ],
  // Add more as needed
};
