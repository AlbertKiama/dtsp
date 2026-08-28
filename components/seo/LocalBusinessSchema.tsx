import { COMPANY_CONTACTS, COMPANY_EMAIL, PRIMARY_PHONE } from "@/lib/constants";

const BASE_URL = "https://www.dtsp.co.ke";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "additionalType": "https://schema.org/SecurityService",
    "@id": `${BASE_URL}/#localbusiness`,
    "name": "Diamond Trail Security",
    "alternateName": "DTSP",
    "description":
      "Licensed private security company serving all of Kenya with manned guarding, mobile patrols, alarm response, CCTV surveillance, risk assessment, and event security.",
    "url": BASE_URL,
    "logo": `${BASE_URL}/Images/logo.webp`,
    "image": `${BASE_URL}/Images/logo.webp`,
    "telephone": PRIMARY_PHONE,
    "email": COMPANY_EMAIL,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Nairobi",
      "addressLocality": "Nairobi",
      "addressRegion": "Nairobi County",
      "postalCode": "00100",
      "addressCountry": "KE",
    },
    "contactPoint": COMPANY_CONTACTS.phones.map((phone, index) => ({
      "@type": "ContactPoint",
      "telephone": phone.number,
      "contactType": index === 0 ? "customer service" : "sales",
      "availableLanguage": ["English", "Swahili"],
      "areaServed": "KE",
    })),
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        "opens": "00:00",
        "closes": "23:59",
      },
    ],
    "areaServed": [
      { "@type": "Country", "name": "Kenya" },
      { "@type": "City", "name": "Nairobi" },
      { "@type": "City", "name": "Mombasa" },
      { "@type": "City", "name": "Kisumu" },
      { "@type": "City", "name": "Nakuru" },
      { "@type": "City", "name": "Eldoret" },
      { "@type": "Place", "name": "Westlands, Nairobi" },
      { "@type": "Place", "name": "Karen, Nairobi" },
      { "@type": "Place", "name": "Kilimani, Nairobi" },
    ],
    "sameAs": [
      "https://www.facebook.com/diamondtrailsecurity",
      "https://www.linkedin.com/company/diamond-trail-security",
      "https://www.instagram.com/diamondtrailsecurity",
      ...COMPANY_CONTACTS.phones.map((p) => `https://wa.me/${p.whatsapp}`),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
