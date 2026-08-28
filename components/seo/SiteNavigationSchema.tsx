const BASE_URL = 'https://www.dtsp.co.ke';

const navigationItems = [
  { name: "Home", url: "/", position: 1 },
  { name: "About Us", url: "/about", position: 2 },
  { name: "Security Services", url: "/services", position: 3 },
  { name: "Industries We Serve", url: "/industries", position: 4 },
  { name: "Testimonials", url: "/testimonials", position: 5 },
  { name: "Security Resources", url: "/resources", position: 6 },
  { name: "Contact Us", url: "/contact", position: 7 },
];

export function SiteNavigationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": navigationItems.map((item) => ({
      "@type": "SiteNavigationElement",
      "position": item.position,
      "name": item.name,
      "url": `${BASE_URL}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
