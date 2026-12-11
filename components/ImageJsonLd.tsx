import { SITE_URL, type SiteImage } from "@/lib/page-images";

export default function ImageJsonLd({
  image,
  pageUrl,
}: {
  image: SiteImage;
  pageUrl: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${SITE_URL}${image.src}`,
    contentUrl: `${SITE_URL}${image.src}`,
    url: `${SITE_URL}${image.src}`,
    width: image.width,
    height: image.height,
    caption: image.alt,
    name: image.alt,
    inLanguage: "it-IT",
    encodingFormat: image.src.endsWith(".webp") ? "image/webp" : "image/jpeg",
    creator: { "@type": "Organization", name: "BurZero" },
    copyrightHolder: { "@type": "Organization", name: "BurZero" },
    creditText: "BurZero",
    copyrightNotice: "BurZero",
    license: `${SITE_URL}/termini#proprieta-intellettuale`,
    acquireLicensePage: `${SITE_URL}/termini#proprieta-intellettuale`,
    representativeOfPage: true,
    mainEntityOfPage: pageUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
