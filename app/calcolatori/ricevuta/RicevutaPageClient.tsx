"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FileText, Loader2 } from "lucide-react";
import type { RicevutaData } from "@/components/RicevutaDocument";
import {
  BOLLO_CENTS,
  calculateRicevuta,
  formatEuroCents,
  parseEuroCents,
} from "@/lib/ricevuta-utils";

const fieldClass =
  "mt-2 w-full min-w-0 border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-950 focus:outline-none focus:ring-2 focus:ring-red-600";
const labelClass = "block text-sm font-semibold text-zinc-800";

export default function RicevutaPageClient() {
  const [number, setNumber] = useState("");
  const [date, setDate] = useState("");
  const [prestatore, setPrestatore] = useState("");
  const [committente, setCommittente] = useState("");
  const [description, setDescription] = useState("");
  const [gross, setGross] = useState("");
  const [previous, setPrevious] = useState("");
  const [withholding, setWithholding] = useState<"" | "yes" | "no">("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [download, setDownload] = useState<{ url: string; fileName: string } | null>(null);
  const formRevision = useRef(0);

  const grossCents = parseEuroCents(gross);
  const previousCents = parseEuroCents(previous);
  const totals =
    grossCents !== null && grossCents > 0 && previousCents !== null && withholding !== ""
      ? calculateRicevuta(grossCents, previousCents, withholding === "yes")
      : null;

  useEffect(() => {
    return () => {
      if (download) URL.revokeObjectURL(download.url);
    };
  }, [download]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!number.trim() || !date || !prestatore.trim() || !committente.trim() || !description.trim()) {
      setError("Completa tutti i dati della ricevuta prima di scaricare il PDF.");
      return;
    }
    if (grossCents === null || grossCents <= 0 || previousCents === null) {
      setError("Inserisci importi validi: usa cifre e al massimo due decimali. Il compenso deve essere maggiore di zero.");
      return;
    }
    if (!totals) {
      setError("Indica se il committente applica la ritenuta d'acconto.");
      return;
    }
    if (totals.exceedsThreshold) {
      setError("Il PDF non è disponibile oltre la franchigia INPS: consulta un professionista per calcolare i contributi dovuti.");
      return;
    }

    const revision = formRevision.current;
    setGenerating(true);
    try {
      const [{ pdf }, { default: RicevutaDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/RicevutaDocument"),
      ]);
      const data: RicevutaData = {
        number: number.trim(),
        date,
        prestatore: prestatore.trim(),
        committente: committente.trim(),
        description: description.trim(),
        grossCents,
        withholding: withholding === "yes",
        withholdingCents: totals.withholdingCents,
        netCents: totals.netCents,
        bolloRequired: totals.bolloRequired,
      };
      const blob = await pdf(<RicevutaDocument data={data} />).toBlob();
      if (revision !== formRevision.current) {
        setError("I dati sono cambiati durante la creazione del PDF. Scarica di nuovo la ricevuta.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const fileName = `ricevuta-occasionale-${date}.pdf`;
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setDownload({ url, fileName });
    } catch (cause) {
      console.error("Errore nella generazione della ricevuta PDF:", cause);
      setError("Non è stato possibile creare il PDF. Riprova; se il problema persiste, usa un altro browser.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <main className="min-h-screen bg-stone-50 px-4 pb-16 pt-20 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5">
          <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600">
            Ricevuta Prestazione Occasionale
          </p>
          <h1 className="sr-only">Ricevuta per prestazione occasionale</h1>
          <p className="sr-only">
            Inserisci i dati, controlla il compenso e scarica la ricevuta in PDF.
            Il documento viene creato nel browser, senza inviare i dati del modulo.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          onChange={() => {
            formRevision.current += 1;
            setDownload(null);
            setError("");
          }}
          className="grid items-start gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
        >
          <div className="space-y-4 sm:space-y-6">
            <section className="border border-zinc-200 bg-white p-4 sm:p-7">
              <h2 className="text-xl font-bold text-zinc-950">Dati della ricevuta</h2>
              <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Numero ricevuta
                  <input className={fieldClass} value={number} onChange={(e) => setNumber(e.target.value)} maxLength={30} required />
                </label>
                <label className={labelClass}>
                  Data
                  <input className={fieldClass} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </label>
                <label className={labelClass}>
                  Prestatore
                  <span className="mt-1 block font-normal text-zinc-600">Nome, indirizzo e codice fiscale</span>
                  <textarea className={fieldClass} rows={4} maxLength={300} value={prestatore} onChange={(e) => setPrestatore(e.target.value)} required />
                </label>
                <label className={labelClass}>
                  Committente
                  <span className="mt-1 block font-normal text-zinc-600">Nome o ragione sociale, indirizzo e codice fiscale o partita IVA</span>
                  <textarea className={fieldClass} rows={4} maxLength={300} value={committente} onChange={(e) => setCommittente(e.target.value)} required />
                </label>
                <label className={`${labelClass} sm:col-span-2`}>
                  Descrizione della prestazione
                  <textarea className={fieldClass} rows={3} maxLength={500} value={description} onChange={(e) => setDescription(e.target.value)} required />
                </label>
              </div>
            </section>

            <section className="border border-zinc-200 bg-white p-4 sm:p-7">
              <h2 className="text-xl font-bold text-zinc-950">Compenso e ritenuta</h2>
              <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Compenso lordo (€)
                  <input className={fieldClass} inputMode="decimal" placeholder="Es. 500,00" value={gross} onChange={(e) => setGross(e.target.value)} required />
                </label>
                <label className={labelClass}>
                  Altri compensi occasionali nell&apos;anno (€)
                  <span className="mt-1 block font-normal text-zinc-600">Da tutti i committenti, escluso questo compenso. Inserisci 0 se non ne hai ricevuti.</span>
                  <input className={fieldClass} inputMode="decimal" placeholder="Es. 0" value={previous} onChange={(e) => setPrevious(e.target.value)} required />
                </label>
              </div>
              <fieldset className="mt-4 sm:mt-6">
                <legend className="text-sm font-semibold text-zinc-800">Il committente applica la ritenuta d&apos;acconto?</legend>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                  In genere la applica un committente sostituto d&apos;imposta; un privato normalmente no. Se hai dubbi, chiedi al committente o a un professionista.
                </p>
                <div className="mt-3 flex flex-wrap gap-5 text-sm text-zinc-800">
                  <label className="flex min-h-11 sm:min-h-0 items-center gap-2"><input type="radio" name="withholding" value="yes" checked={withholding === "yes"} onChange={() => setWithholding("yes")} required /> Sì, 20%</label>
                  <label className="flex min-h-11 sm:min-h-0 items-center gap-2"><input type="radio" name="withholding" value="no" checked={withholding === "no"} onChange={() => setWithholding("no")} /> No</label>
                </div>
              </fieldset>
            </section>
          </div>

          <aside className="border border-zinc-200 bg-white p-4 sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-zinc-950">Riepilogo</h2>
            {totals && grossCents !== null ? (
              <div className="mt-5 space-y-3 text-sm text-zinc-700">
                <div className="flex justify-between gap-3"><span>Compenso lordo</span><strong>{formatEuroCents(grossCents)}</strong></div>
                <div className="flex justify-between gap-3"><span>Ritenuta {withholding === "yes" ? "20%" : "non applicata"}</span><strong>- {formatEuroCents(totals.withholdingCents)}</strong></div>
                <div className="flex justify-between gap-3 border-t border-zinc-200 pt-4 text-base text-zinc-950"><span className="font-bold">Netto da corrispondere</span><strong>{formatEuroCents(totals.netCents)}</strong></div>
                <p className="leading-relaxed text-zinc-600">
                  {totals.bolloRequired
                    ? `Bollo di ${formatEuroCents(BOLLO_CENTS)} sull'originale: a carico del prestatore, non incluso nel netto.`
                    : "Bollo non richiesto per questo importo."}
                </p>
                {totals.exceedsThreshold && (
                  <p role="alert" className="border-l-4 border-red-600 bg-red-50 p-3 leading-relaxed text-red-900">
                    Il totale supera €5.000. Questa versione non calcola i contributi INPS: il PDF è bloccato. Consulta un professionista.
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">Inserisci gli importi e scegli se applicare la ritenuta per vedere il riepilogo.</p>
            )}
            <button type="submit" disabled={generating} className="mt-6 flex w-full items-center justify-center gap-2 bg-red-700 px-5 py-3.5 text-sm font-bold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-60">
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              {generating ? "Creazione PDF..." : "Scarica ricevuta PDF"}
            </button>
            {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
            {download && (
              <p role="status" className="mt-3 text-sm text-zinc-700">
                PDF creato. <a className="font-semibold underline" href={download.url} download={download.fileName}>Scaricalo di nuovo</a>.
              </p>
            )}
          </aside>
        </form>

        <section className="mt-8 max-w-3xl border-t border-zinc-200 pt-6 text-sm leading-relaxed text-zinc-700">
          <h2 className="text-lg font-bold text-zinc-950">Prima di usare la ricevuta</h2>
          <p className="mt-3">
            Questo strumento riguarda il lavoro autonomo occasionale, non il Libretto Famiglia o il Contratto di prestazione occasionale INPS. I €5.000 sono una franchigia contributiva annuale, non un limite che determina da solo l&apos;occasionalità dell&apos;attività.
            Per prudenza il controllo usa i compensi lordi indicati e blocca il PDF se la somma supera la soglia; non calcola contributi o situazioni particolari.
          </p>
          <p className="mt-3">
            Il risultato è indicativo: verifica dati, ritenuta, bollo e obblighi previdenziali con un professionista.
            {" "}<a className="font-semibold underline" href="https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49893.i-contributi-dei-lavoratori-autonomi-occasionali.html" target="_blank" rel="noopener noreferrer">Approfondimento INPS sulla franchigia</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
