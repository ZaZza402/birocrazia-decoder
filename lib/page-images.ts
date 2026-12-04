export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const SITE_URL = "https://burzero.alemstudio.it";

export const PAGE_IMAGES = {
  heroHome: {
    src: "/images/hero-home.webp",
    width: 1920,
    height: 1072,
    alt: "Scala di gradini bianchi che sale verso il bordo di una scogliera con una linea rossa luminosa: il salto degli 85.000 euro del regime forfettario",
  },
  notFound: {
    src: "/images/404-image.webp",
    width: 1920,
    height: 1434,
    alt: "Errore 404: pagina non trovata",
  },
} satisfies Record<string, SiteImage>;

const og = (name: string, alt: string): SiteImage => ({
  src: `/og/${name}.jpg`,
  width: 1200,
  height: 630,
  alt,
});

export const OG_IMAGES = {
  home: og("og-home", "BurZero - Forfettario o Ordinario? Simulatore 2026"),
  default: og("og-default", "BurZero - Strumenti gratuiti per partita IVA forfettaria"),
  forfettario: og("og-forfettario", "Simulatore Regime Forfettario 2026 - BurZero"),
  ateco: og("og-ateco", "Trova il tuo Codice ATECO - BurZero"),
  cliff: og("og-cliff", "Tax Cliff Monitor - Non superare gli 85.000 euro"),
  giornale: og("og-giornale", "Registro Incassi - BurZero"),
  acconto: og("og-acconto", "Acconto Imposta Sostitutiva 2026 - BurZero"),
  fattura: og("og-fattura", "Pro-Forma / Avviso di Parcella - BurZero"),
  ricevuta: og("og-ricevuta", "Ricevuta Prestazione Occasionale - BurZero"),
  scenarioTech: og("og-scenario-tech", "Calcolo Tasse Forfettario per freelance digitali"),
  scenarioProfessionisti: og(
    "og-scenario-professionisti",
    "Calcolo Tasse Forfettario per liberi professionisti",
  ),
  scenarioSalute: og("og-scenario-salute", "Calcolo Tasse Forfettario per salute e benessere"),
  scenarioArtigiani: og("og-scenario-artigiani", "Calcolo Tasse Forfettario per artigiani e mestieri"),
} satisfies Record<string, SiteImage>;

const SCENARIO_OG: Record<string, SiteImage> = {
  "commercialista-55k": OG_IMAGES.scenarioProfessionisti,
  "avvocato-65k": OG_IMAGES.scenarioProfessionisti,
  "architetto-48k": OG_IMAGES.scenarioProfessionisti,
  "fisioterapista-38k": OG_IMAGES.scenarioSalute,
  "personal-trainer-28k": OG_IMAGES.scenarioSalute,
  "psicologo-35k": OG_IMAGES.scenarioSalute,
  "elettricista-50k": OG_IMAGES.scenarioArtigiani,
  "idraulico-48k": OG_IMAGES.scenarioArtigiani,
};

export function scenarioOgImage(slug: string): SiteImage {
  return SCENARIO_OG[slug] ?? OG_IMAGES.scenarioTech;
}

export const STATIC_PAGE_IMAGES: Record<string, SiteImage[]> = {
  "/": [OG_IMAGES.home, PAGE_IMAGES.heroHome],
  "/calcolatori/forfettario": [OG_IMAGES.forfettario],
  "/calcolatori/ateco": [OG_IMAGES.ateco],
  "/calcolatori/cliff": [OG_IMAGES.cliff],
  "/calcolatori/giornale": [OG_IMAGES.giornale],
  "/calcolatori/acconto": [OG_IMAGES.acconto],
  "/calcolatori/ricevuta": [OG_IMAGES.ricevuta],
  "/calcolatori/fattura": [OG_IMAGES.fattura],
};

// Child routes replace (not merge) the parent's openGraph/twitter objects,
// so every page must set its own images.
export function ogImages(image: SiteImage) {
  return [
    {
      url: image.src,
      width: image.width,
      height: image.height,
      alt: image.alt,
      type: "image/jpeg",
    },
  ];
}

export function twitterMeta(image: SiteImage) {
  return {
    card: "summary_large_image" as const,
    images: [{ url: image.src, alt: image.alt }],
  };
}
