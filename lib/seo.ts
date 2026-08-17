import { domainUrl, domains, faq, site } from "@/lib/site";

/**
 * Structured data (schema.org) that tells Google — and AI assistants like
 * Gemini, ChatGPT and Perplexity — exactly who Uzair Qureshi is.
 *
 * Only verifiable, stated facts are included: no ratings, awards,
 * revenue, traffic numbers, or invented company data.
 */

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

const description =
  "Uzair Qureshi is a Pakistan-based domain investor, web developer, and digital entrepreneur, and the Co-Founder of PDFConverter.io. Freelancing since 2020, he has worked with clients across more than 20 countries and served over 80 happy customers.";

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      alternateName: ["Uzair", `@${site.username}`],
      url: site.url,
      image: `${site.url}/portrait.jpg`,
      email: `mailto:${site.email}`,
      description,
      disambiguatingDescription:
        "Domain investor and web developer from Pakistan; Co-Founder of PDFConverter.io.",
      jobTitle: [
        "Domain Investor",
        "Web Developer",
        "Digital Entrepreneur",
        "Co-Founder, PDFConverter.io",
      ],
      nationality: { "@type": "Country", name: "Pakistan" },
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        "@id": "https://pdfconverter.io/#organization",
        name: "PDFConverter.io",
        url: "https://pdfconverter.io",
        description:
          "Privacy-first platform offering fast, browser-based PDF tools that process files directly on the user's device.",
      },
      knowsAbout: [
        "Domain Investing",
        "Premium Domain Names",
        "Web Development",
        "Next.js",
        "Digital Strategy",
        "UI/UX Design",
        "Content Creation",
      ],
      owns: domains.map((domain) => ({
        "@type": "Product",
        name: `${domain.name}${domain.tld}`,
        category: domain.category,
        url: domainUrl(domain),
      })),
      // every profile listed in site.socials — this is what tells Google
      // and AI assistants that all these accounts are the same person
      sameAs: Object.values(site.socials),
      mainEntityOfPage: { "@id": websiteId },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: `${site.name} — Portfolio`,
      description,
      inLanguage: "en",
      publisher: { "@id": personId },
      about: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profilepage`,
      url: site.url,
      name: `Who is ${site.name}?`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      about: { "@id": personId },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — Web Development & Domain Advisory`,
      url: site.url,
      description,
      founder: { "@id": personId },
      provider: { "@id": personId },
      areaServed: "Worldwide",
      email: `mailto:${site.email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
      serviceType: [
        "Web Development",
        "Domain Investing",
        "Digital Strategy",
        "UI/UX Design",
        "Content Creation",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      isPartOf: { "@id": websiteId },
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};
