import { COMPANY_CONTACTS, COMPANY_EMAIL } from "@/lib/constants";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.dtsp.co.ke/#organization",
    "name": "Diamond Trail Security",
    "url": "https://www.dtsp.co.ke",
    "logo": "https://www.dtsp.co.ke/Images/logo.webp",
    "description": "Licensed private security company serving all of Kenya with professional manned guarding, mobile patrols, alarm response, CCTV surveillance, and event security services.",
    "foundingDate": "2022",
    "telephone": COMPANY_CONTACTS.phones.map(p => p.number),
    "email": COMPANY_EMAIL,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Nairobi",
      "addressLocality": "Nairobi",
      "addressCountry": "KE"
    },
    "contactPoint": COMPANY_CONTACTS.phones.map((phone, index) => ({
      "@type": "ContactPoint",
      "telephone": phone.number,
      "contactType": index === 0 ? "customer service" : "sales",
      "availableLanguage": ["English", "Swahili"],
      "areaServed": "KE"
    })),
    "areaServed": [
      { "@type": "Country", "name": "Kenya" },
      { "@type": "City", "name": "Nairobi" },
      { "@type": "City", "name": "Mombasa" },
      { "@type": "City", "name": "Kisumu" },
      { "@type": "City", "name": "Nakuru" },
      { "@type": "City", "name": "Eldoret" }
    ],
    "sameAs": [
      "https://www.facebook.com/diamondtrailsecurity",
      "https://www.linkedin.com/company/diamond-trail-security",
      "https://www.instagram.com/diamondtrailsecurity",
      ...COMPANY_CONTACTS.phones.map(p => `https://wa.me/${p.whatsapp}`)
    ],
    "priceRange": "$$"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
