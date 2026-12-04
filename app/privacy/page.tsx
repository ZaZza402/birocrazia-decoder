import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | BurZero",
  description: "Informativa Privacy - dati locali e navigazione su BurZero",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-stone-50 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* â”€â”€ HEADER â”€â”€ */}
        <div className="mb-10 border-b border-zinc-200 pb-6">
          <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-2">
            Privacy Policy - BurZero
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-none">
            I tuoi dati restano tuoi
          </h1>
          <p className="mt-3 text-base text-zinc-500 max-w-xl">
            Gli strumenti elaborano i calcoli nel browser. Il sito utilizza
            Google Analytics e alcuni dati possono comparire negli URL.
          </p>
        </div>

        {/* â”€â”€ HIGHLIGHT â”€â”€ */}
        <div className="bg-white border border-zinc-200 border-l-4 border-l-zinc-950 p-5 mb-10">
          <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-1">
            In breve
          </p>
          <p className="text-sm text-zinc-700 leading-relaxed">
            Alcuni strumenti salvano i dati sul dispositivo. Il simulatore può
            includere fatturato, spese e altri valori nell&apos;URL: questi
            possono essere trasmessi al server e ai servizi di analisi.
          </p>
        </div>

        <div className="space-y-8">
          {/* 1 */}
          <section className="border-b border-zinc-100 pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              01
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">
              Titolare del Trattamento
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              <strong className="text-zinc-900">BurZero</strong> è uno strumento
              gestito da <strong className="text-zinc-900">Alem Studio</strong>{" "}
              - per qualsiasi richiesta:{" "}
              <a
                href="mailto:info@alemstudio.it?subject=Privacy%20BurZero"
                className="underline underline-offset-2 hover:text-zinc-900 transition-colors"
              >
                info@alemstudio.it
              </a>
            </p>
          </section>

          {/* 2 */}
          <section className="border-b border-zinc-100 pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              02
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">
              Dati Trattati
            </h2>
            <div className="space-y-4">
              <div className="bg-white border border-zinc-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-editorial text-zinc-600 mb-1">
                  Dati inseriti dall&apos;utente
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  I calcoli vengono elaborati{" "}
                  <strong className="text-zinc-900">
                    nel browser
                  </strong>
                  . Il simulatore può riportare i valori nell&apos;URL; fai
                  attenzione prima di condividere il link.
                </p>
              </div>
              <div className="bg-white border border-zinc-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-editorial text-zinc-600 mb-1">
                  Dati tecnici
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Il provider di hosting (Vercel) può trattare dati tecnici,
                  inclusi indirizzi IP e URL richiesti, per sicurezza e
                  diagnostica.
                </p>
              </div>
            </div>
          </section>

          {/* 3 */}
          <section className="border-b border-zinc-100 pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              03
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">
              Cookie e Local Storage
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Usiamo il <strong className="text-zinc-900">Local Storage</strong>{" "}
              del browser per salvare dati e preferenze locali, ad esempio
              quelli del Tax Cliff Monitor, la chiusura del banner e la
              preferenza di visualizzazione della proposta nel simulatore. Puoi
              eliminarli dalle impostazioni del browser. Il sito carica anche
              Google Analytics, che può raccogliere dati di navigazione e URL,
              inclusi gli eventuali parametri dei calcoli, e utilizzare cookie.
              Il pulsante &quot;Ho capito&quot; chiude il banner: non gestisce
              il consenso a Google Analytics.
            </p>
          </section>

          {/* 4 */}
          <section className="border-b border-zinc-100 pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              04
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">
              I Tuoi Diritti
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Puoi eliminare i dati salvati localmente dalle impostazioni del
              browser. Per richieste relative al trattamento dei dati, contatta
              il titolare all&apos;indirizzo indicato sopra.
            </p>
          </section>

          {/* 5 */}
          <section className="border-b border-zinc-100 pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              05
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">Sicurezza</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              I calcoli sono eseguiti nel browser. Non esistono sistemi di
              account, autenticazione o archiviazione di dati di pagamento.
            </p>
          </section>

          {/* 6 */}
          <section className="pb-8">
            <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
              06
            </p>
            <h2 className="text-xl font-black text-zinc-950 mb-3">Modifiche</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Ci riserviamo il diritto di aggiornare questa informativa per
              riflettere modifiche alle pratiche o alla normativa. L&apos;ultima
              revisione sar&agrave; sempre disponibile su questa pagina.
            </p>
          </section>
        </div>

        {/* â”€â”€ FOOTER ROW â”€â”€ */}
        <div className="mt-8 pt-6 border-t border-zinc-200 flex items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">Ultima revisione: Dicembre 2026</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-editorial text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
