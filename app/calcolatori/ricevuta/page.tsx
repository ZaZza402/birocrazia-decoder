import type { Metadata } from "next";
import RicevutaPageClient from "./RicevutaPageClient";

export const metadata: Metadata = {
  title: "Ricevuta Prestazione Occasionale: Generatore PDF | BurZero",
  description:
    "Prepara una ricevuta per lavoro autonomo occasionale, calcola l'eventuale ritenuta d'acconto e scarica il PDF.",
  alternates: { canonical: "/calcolatori/ricevuta" },
  openGraph: {
    title: "Ricevuta Prestazione Occasionale: Generatore PDF | BurZero",
    description:
      "Prepara una ricevuta per lavoro autonomo occasionale e scarica il PDF.",
    url: "https://burzero.alemstudio.it/calcolatori/ricevuta",
    type: "website",
  },
};

export default function RicevutaPage() {
  return <RicevutaPageClient />;
}
