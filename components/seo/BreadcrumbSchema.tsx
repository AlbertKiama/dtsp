const BASE_URL = 'https://www.dtsp.co.ke';

export interface BreadcrumbItem {
  name: string;
  url?: string;
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => {
      const isLast = index === items.length - 1;
      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        ...(isLast ? {} : { "item": `${BASE_URL}${item.url}` }),
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
