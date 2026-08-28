interface PersonSchemaProps {
  name: string;
  jobTitle: string;
  image: string;
  description?: string;
}

const SITE_URL = "https://www.dtsp.co.ke";

export function PersonSchema({ name, jobTitle, image, description }: PersonSchemaProps) {
  const absoluteImage = image.startsWith("http") ? image : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    image: absoluteImage,
    ...(description ? { description } : {}),
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
