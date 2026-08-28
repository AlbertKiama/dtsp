const BASE_URL = "https://www.dtsp.co.ke";

export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "Diamond Trail Security",
    url: BASE_URL,
    description:
      "Professional security services across Kenya. Manned guarding, mobile patrols, alarm response, CCTV surveillance, and event security.",
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
