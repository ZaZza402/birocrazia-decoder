import type { Metadata } from "next";
import { OG_IMAGES, ogImages, twitterMeta } from "@/lib/page-images";
import RicevutaPageClient from "./RicevutaPageClient";
import ImageJsonLd from "@/components/ImageJsonLd";
import ToolInfo from "@/components/ToolInfo";

export const metadata: Metadata = {
  twitter: twitterMeta(OG_IMAGES.ricevuta),
  title: "Ricevuta Prestazione Occasionale: Generatore PDF | BurZero",
  description:
    "Prepara una ricevuta per lavoro autonomo occasionale, calcola l'eventuale ritenuta d'acconto e scarica il PDF.",
  alternates: { canonical: "/calcolatori/ricevuta" },
  openGraph: {
    title: "Ricevuta Prestazione Occasionale: Generatore PDF | BurZero",
    description:
      "Prepara una ricevuta per lavoro autonomo occasionale e scarica il PDF.",
    url: "https://burzero.alemstudio.it/calcolatori/ricevuta",
    images: ogImages(OG_IMAGES.ricevuta),
    type: "website",
  },
};

export default function RicevutaPage() {
  return (
    <>
      <ImageJsonLd
        image={OG_IMAGES.ricevuta}
        pageUrl="https://burzero.alemstudio.it/calcolatori/ricevuta"
      />
      <ToolInfo tool="ricevuta" />
      <RicevutaPageClient />
    </>
  );
}
