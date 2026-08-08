import { COMPANY } from "@/config/company";
import { serviceGroups } from "@/data/services";

const SITE = `https://${COMPANY.website}`;

/**
 * LocalBusiness structured data. Both live numbers are published: the primary
 * as `telephone`, the secondary as an additional contactPoint.
 */
export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE}/#business`,
    name: "ORJ Technical Services L.L.C",
    alternateName: COMPANY.nameArabic,
    url: SITE,
    email: COMPANY.email,
    telephone: `+${COMPANY.phone1WA}`,
    image: `${SITE}/emblem.png`,
    logo: `${SITE}/logo.png`,
    description:
      "Electrical, plumbing, air conditioning, automation, security and specialist equipment installation across Dubai and the UAE.",
    identifier: {
      "@type": "PropertyValue",
      name: "Trade Licence",
      value: COMPANY.tradeLicense,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Twin Tower, 12th Floor, Office No. 43, Deira",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${COMPANY.phone1WA}`,
        contactType: "customer service",
        areaServed: "AE",
        availableLanguage: ["English", "Arabic"],
      },
      {
        "@type": "ContactPoint",
        telephone: `+${COMPANY.phone2WA}`,
        contactType: "customer service",
        areaServed: "AE",
        availableLanguage: ["English", "Arabic"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Technical services",
      itemListElement: serviceGroups.map((group) => ({
        "@type": "OfferCatalog",
        name: group.title,
        itemListElement: group.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.description },
        })),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Structured data is generated from local constants only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
