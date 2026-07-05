import { company } from "@/data/company";

export const siteMetadata = {
  title: {
    default: `${company.name} | Industrial Engineering & Automation`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  keywords: [...company.keywords],
  authors: [{ name: company.name }],
  creator: company.name,
  metadataBase: new URL(company.url),
  alternates: {
    canonical: company.url,
  },
  openGraph: {
    type: "website" as const,
    locale: "en_US",
    url: company.url,
    siteName: company.name,
    title: company.tagline,
    description: company.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${company.name} - ${company.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: company.tagline,
    description: company.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  },
};

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.url,
    logo: `${company.url}/logo.svg`,
    foundingDate: company.founded.toString(),
    description: company.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: company.phone,
      email: company.email,
      contactType: "customer service",
    },
    areaServed: company.countries.map((country) => ({
      "@type": "Country",
      name: country,
    })),
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: company.url,
    description: company.description,
    publisher: {
      "@type": "Organization",
      name: company.name,
    },
  };
}

export function generateServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.name,
    description: company.description,
    url: company.url,
    telephone: company.phone,
    email: company.email,
    foundingDate: company.founded.toString(),
    areaServed: company.countries,
    serviceType: [
      "Custom Machinery",
      "Feed Plants",
      "Industrial Automation",
      "Turnkey Industrial Projects",
    ],
  };
}
