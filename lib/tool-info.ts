import type { SiteImage } from "@/lib/page-images";

export type ToolInfoId =
  | "forfettario"
  | "cliff"
  | "ateco"
  | "giornale"
  | "acconto"
  | "fattura"
  | "ricevuta";

export type ToolInfo = {
  eyebrow: string;
  title: string;
  intro: string;
  image: SiteImage;
  sections: { heading: string; items: string[] }[];
  links: { href: string; label: string }[];
};

const img = (name: string, alt: string): SiteImage => ({
  src: `/images/${name}.webp`,
  width: 1280,
  height: 714,
  alt,
});

export const TOOL_INFO: Record<ToolInfoId, ToolInfo> = {
  forfettario: {
    eyebrow: "Simulatore Fiscale 2026",
    title: "Forfettario vs Ordinario",
    intro:
      "Inserisci i tuoi dati per scoprire quale regime ti lascia più soldi in tasca, con il confronto completo di imposte e contributi.",
    image: img(
      "forfettario-vs-ordinario",
      "Confronto tra Regime Forfettario al 15% e Regime Ordinario con IRPEF e INPS",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Scegli il codice ATECO: determina il coefficiente di redditività.",
          "Indica cassa previdenziale, tipo di clientela (B2B o B2C) e se l'attività è nuova.",
          "Inserisci fatturato previsto e spese reali: servono per il confronto con l'ordinario.",
          "Scarica il report PDF da portare al commercialista.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Oltre €85.000 di ricavi il forfettario termina l'anno successivo; oltre €100.000 termina nell'anno in corso.",
          "La simulazione applica solo le regole 2026 ed è indicativa: non sostituisce una consulenza professionale.",
          "Il pulsante Condividi crea un link che contiene i dati della simulazione.",
        ],
      },
    ],
    links: [
      { href: "/calcolatori/ateco", label: "Trova il tuo codice ATECO" },
      { href: "/calcolatori/cliff", label: "Monitora la soglia degli €85.000" },
    ],
  },
  cliff: {
    eyebrow: "Tax Cliff Monitor 2026",
    title: "Traccia il Fatturato",
    intro:
      "Inserisci il fatturato mensile e monitora la distanza dalla Tax Cliff del Regime Forfettario. Nessun account, nessun server.",
    image: img(
      "cliff-hero",
      "Dodici mesi di fatturato da gennaio a dicembre che si avvicinano alla soglia degli 85.000 euro",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Inserisci gli incassi mese per mese.",
          "Controlla quanto manca alla soglia e come si muove il totale dell'anno.",
          "Aggiorna i valori ogni volta che incassi: i dati restano nel tuo browser.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Superare €85.000 comporta l'uscita dal forfettario l'anno successivo; oltre €100.000 l'uscita è immediata.",
          "Se usi il Registro Incassi, questo monitor si aggiorna automaticamente.",
        ],
      },
    ],
    links: [
      { href: "/calcolatori/giornale", label: "Registro Incassi" },
      { href: "/calcolatori/forfettario", label: "Simula il passaggio di regime" },
    ],
  },
  ateco: {
    eyebrow: "Codici ATECO 2026",
    title: "Trova il tuo Codice ATECO",
    intro:
      "Cerca per professione e ottieni il codice con il coefficiente di redditività forfettario.",
    image: img(
      "ateco-hero",
      "Schedario con le schede dei codici ATECO e una scheda evidenziata in rosso",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Cerca la tua professione nella lista.",
          "Apri il codice per vedere coefficiente e calcolo di esempio.",
          "Usa il codice nel Simulatore Forfettario per il netto completo.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Il catalogo segue la nomenclatura ATECO ufficiale; le regole fiscali applicate sono quelle 2026.",
          "Per l'attività effettivamente svolta, verifica sempre il codice con il tuo commercialista.",
        ],
      },
    ],
    links: [
      { href: "/calcolatori/forfettario", label: "Apri il Simulatore Forfettario" },
    ],
  },
  giornale: {
    eyebrow: "Registro Incassi 2026",
    title: "Logga ogni incasso",
    intro:
      "Registra ogni pagamento ricevuto, vedi subito quanto puoi spendere e quanto accantonare. Il Tax Cliff Monitor si aggiorna automaticamente.",
    image: img(
      "giornale-hero",
      "Registro degli incassi con importi in euro e riga del totale evidenziata",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Imposta il tuo profilo (ATECO, cassa, tipo di attività).",
          "Aggiungi ogni incasso nel mese in cui lo ricevi.",
          "Controlla la quota da accantonare e il totale annuo.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "I dati sono salvati nel browser di questo dispositivo: svuotare i dati del sito li elimina.",
        ],
      },
    ],
    links: [{ href: "/calcolatori/cliff", label: "Tax Cliff Monitor" }],
  },
  acconto: {
    eyebrow: "Acconto Imposta Sostitutiva 2026",
    title: "Calcola il tuo Acconto",
    intro:
      "Quanto devi versare di acconto sull'imposta sostitutiva? Calcola le rate e le scadenze.",
    image: img(
      "acconto-hero",
      "Calendario con le scadenze dell'acconto: 30 giugno e 30 novembre",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Scegli il metodo di calcolo dell'acconto.",
          "Inserisci i dati richiesti dell'anno precedente.",
          "Leggi importo e scadenze delle due rate.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Le rate dell'acconto scadono il 30 giugno e il 30 novembre.",
          "Il risultato è indicativo: conferma gli importi con il tuo commercialista prima di versare.",
        ],
      },
    ],
    links: [{ href: "/calcolatori/forfettario", label: "Simulatore Forfettario" }],
  },
  fattura: {
    eyebrow: "Strumento 05 - Emetti",
    title: "Pro-Forma / Avviso di Parcella",
    intro:
      "Documento di richiesta pagamento: non è una fattura fiscale. La fattura elettronica parte solo a incasso avvenuto.",
    image: img(
      "fattura-hero",
      "Documento pro-forma con tabella, totale e indicazione PDF",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Inserisci i tuoi dati, quelli del cliente e le voci da addebitare.",
          "Aggiungi il logo se vuoi personalizzare il documento.",
          "Scarica il PDF e invialo al cliente.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Il pro-forma non ha valore fiscale e non sostituisce la fattura elettronica.",
        ],
      },
    ],
    links: [{ href: "/calcolatori/ricevuta", label: "Ricevuta prestazione occasionale" }],
  },
  ricevuta: {
    eyebrow: "Ricevuta Prestazione Occasionale",
    title: "Ricevuta per prestazione occasionale",
    intro:
      "Inserisci i dati, controlla il compenso e scarica la ricevuta in PDF. Il documento viene creato nel browser, senza inviare i dati del modulo.",
    image: img(
      "ricevuta-hero",
      "Ricevuta di prestazione occasionale con timbro ritenuta 20%",
    ),
    sections: [
      {
        heading: "Come si usa",
        items: [
          "Compila i dati di chi presta e di chi riceve la prestazione.",
          "Controlla compenso ed eventuale ritenuta d'acconto calcolata.",
          "Scarica la ricevuta in PDF.",
        ],
      },
      {
        heading: "Da sapere",
        items: [
          "Il PDF è generato localmente nel tuo browser.",
          "Verifica con il tuo commercialista se la ritenuta e gli altri adempimenti si applicano al tuo caso.",
        ],
      },
    ],
    links: [{ href: "/calcolatori/fattura", label: "Pro-Forma / Avviso di Parcella" }],
  },
};
