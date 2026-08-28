import { PRIMARY_PHONE } from "@/lib/constants";

interface ServiceSchemaProps {
  serviceName: string;
  serviceDescription: string;
  serviceUrl: string;
  image?: string;
}

const BASE_URL = "https://www.dtsp.co.ke";

export function SecurityServiceSchema({
  serviceName,
  serviceDescription,
  serviceUrl,
  image,
}: ServiceSchemaProps) {
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${BASE_URL}${image}`
    : undefined;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${BASE_URL}${serviceUrl}#service`,
    "name": serviceName,
    "description": serviceDescription,
    "url": `${BASE_URL}${serviceUrl}`,
    ...(absoluteImage ? { image: absoluteImage } : {}),
    "serviceType": "SecurityService",
    "category": "Security Services",
    "provider": {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/#localbusiness`,
      "name": "Diamond Trail Security",
    },
    "areaServed": [
      { "@type": "Country", "name": "Kenya" },
      { "@type": "City", "name": "Nairobi" },
      { "@type": "City", "name": "Mombasa" },
      { "@type": "City", "name": "Kisumu" },
      { "@type": "City", "name": "Nakuru" },
      { "@type": "City", "name": "Eldoret" },
    ],
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": `${BASE_URL}${serviceUrl}`,
      "servicePhone": PRIMARY_PHONE,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
