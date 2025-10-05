import { Hero } from "@/components/sections/Hero";
import { ScamTypesGrid } from "@/components/sections/ScamTypesGrid";
import { AlertList } from "@/components/sections/AlertList";

export default function Home() {
  // Structured data for SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GotScammed.org",
    "url": "https://gotscammed.org",
    "logo": "https://gotscammed.org/images/logo.png",
    "description": "Professional, trustworthy resource hub for recognizing, avoiding, and recovering from scams.",
    "sameAs": [
      "https://twitter.com/gotscammed",
      "https://github.com/gotscammed"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Support",
      "url": "https://gotscammed.org/contact"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "GotScammed.org",
    "url": "https://gotscammed.org",
    "description": "Scam awareness, prevention, and recovery resource hub",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://gotscammed.org/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      
      <Hero />
      <ScamTypesGrid />
      <AlertList />
    </>
  );
}
