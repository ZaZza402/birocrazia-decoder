"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { GIORNALE_ENTRIES_KEY } from "@/lib/giornale-utils";
import type { GiornaleData } from "@/lib/giornale-utils";
import { formatCurrency } from "@/lib/forfettario-utils";
import {
  FORFETTARIO_ENTRY_LIMIT,
  FORFETTARIO_EXIT_CLIFF,
  TAX_YEAR,
} from "@/lib/tax-constants-2026";
import InfoTooltip from "@/components/InfoTooltip";

const MONTHS_IT = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const STORAGE_KEY = "burzero_cliff_2026";
const CLIFF = FORFETTARIO_EXIT_CLIFF;
const WARN_RED = FORFETTARIO_ENTRY_LIMIT;
const WARN_AMBER = 70_000;

function readStoredMonths(): Record<number, number | undefined> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const stored = raw ? (JSON.parse(raw) as Record<number, number>) : {};
    const normalized: Record<number, number | undefined> = {};
    for (let m = 1; m <= 12; m++) {
      if (stored[m] !== undefined) normalized[m] = stored[m];
    }
    return normalized;
  } catch {
    return {};
  }
}

function buildInitialInputVals(
  stored: Record<number, number | undefined>,
): Record<number, string> {
  const vals: Record<number, string> = {};
  for (let m = 1; m <= 12; m++) {
    vals[m] = stored[m] !== undefined ? String(stored[m]) : "";
  }
  return vals;
}

function readGiornaleMonths(): Set<number> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(GIORNALE_ENTRIES_KEY);
    if (!raw) return new Set();
    const data = JSON.parse(raw) as GiornaleData;
    const months = new Set<number>();
    for (const [k, v] of Object.entries(data)) {
      if (Array.isArray(v) && v.length > 0) months.add(Number(k));
    }
    return months;
  } catch {
    return new Set();
  }
}

export default function CliffTracker() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const storedMonths = useMemo(
    () => (mounted ? readStoredMonths() : {}),
    [mounted],
  );
  const initialInputVals = useMemo(
    () => buildInitialInputVals(storedMonths),
    [storedMonths],
  );
  const [editedMonths, setMonths] = useState<Record<number, number | undefined> | null>(null);
  const [editedInputVals, setInputVals] = useState<Record<number, string> | null>(null);
  const months = editedMonths ?? storedMonths;
  const inputVals = editedInputVals ?? initialInputVals;

  const currentMonth = new Date().getMonth() + 1;
  const giornaleMonths = useMemo(
    () => (mounted ? readGiornaleMonths() : new Set<number>()),
    [mounted],
  );
  const [warnedMonth, setWarnedMonth] = useState<number | null>(null);

  const persist = (newMonths: Record<number, number | undefined>) => {
    const toSave: Record<number, number> = {};
    for (const [k, v] of Object.entries(newMonths)) {
      if (v !== undefined) toSave[Number(k)] = v;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  };

  const handleReset = () => {
    if (!window.confirm("Azzerare tutti i dati del fatturato?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setMonths({});
    const empty: Record<number, string> = {};
    for (let m = 1; m <= 12; m++) empty[m] = "";
    setInputVals(empty);
  };

  const updateMonth = (m: number, raw: string) => {
    setInputVals((prev) => ({ ...(prev ?? initialInputVals), [m]: raw }));
    const trimmed = raw.trim().replace(",", ".");
    const num = parseFloat(trimmed);
    const val = trimmed === "" ? undefined : Math.max(0, isNaN(num) ? 0 : num);
    const newMonths = { ...months, [m]: val };
    setMonths(newMonths);
    persist(newMonths);
  };

  let total = 0;
  let enteredCount = 0;
  for (let m = 1; m <= 12; m++) {
    const v = months[m];
    if (v !== undefined) {
      total += v;
      enteredCount++;
    }
  }

  const avgMonthly = enteredCount > 0 ? total / enteredCount : 0;
  const remainingMonths = 12 - enteredCount;
  const projectedTotal = Math.round(total + avgMonthly * remainingMonths);

  const progressPct = Math.min(100, (total / CLIFF) * 100);
  const barColor =
    total >= WARN_RED
      ? "bg-red-500"
      : total >= WARN_AMBER
        ? "bg-amber-500"
        : "bg-emerald-500";

  const statusLabel =
    total >= CLIFF
      ? "Limite superato - valuta il Regime Ordinario"
      : total >= WARN_RED
        ? `Zona rossa - ${formatCurrency(CLIFF - total)} al limite`
        : total >= WARN_AMBER
          ? "Zona attenzione - crescita sostenuta"
          : "In zona sicura";

  const statusColor =
    total >= CLIFF
      ? "text-red-600"
      : total >= WARN_RED
        ? "text-red-500"
        : total >= WARN_AMBER
          ? "text-amber-500"
          : "text-emerald-600";

  const clampRev = (v: number) =>
    Math.round(Math.max(20000, Math.min(120000, v || 50000)));

  return (
    <div className="min-h-screen bg-stone-50 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-5">
          <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600">
            Tax Cliff Monitor {TAX_YEAR}
          </p>
          <h1 className="sr-only">Traccia il Fatturato</h1>
          <p className="sr-only">
            Inserisci il fatturato mensile e monitora la distanza dalla Tax
            Cliff di €{CLIFF.toLocaleString("it-IT")}. Nessun account, nessun
            server.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* ── LEFT PANEL ── */}
          <div className="lg:col-span-1 space-y-3 sm:space-y-5">
            {/* YTD Total */}
            <div className="bg-white border border-zinc-200 p-4 sm:p-6">
              <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-2">
                Fatturato {TAX_YEAR}
              </p>
              <p
                className={`text-4xl sm:text-5xl font-black font-mono tabular leading-none break-words ${statusColor}`}
              >
                {formatCurrency(total)}
              </p>
              <p className={`text-xs font-semibold mt-2 ${statusColor}`}>
                {statusLabel}
              </p>
            </div>

            {/* Progress bar */}
            <div className="bg-white border border-zinc-200 p-4 sm:p-6">
              <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3 sm:mb-4">
                Avanzamento verso €{CLIFF.toLocaleString("it-IT")}
              </p>
              <div className="relative h-3 bg-zinc-100 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${progressPct}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-px bg-amber-400/70"
                  style={{ left: `${(WARN_AMBER / CLIFF) * 100}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-px bg-red-400/70"
                  style={{ left: `${(WARN_RED / CLIFF) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-zinc-600 mt-1.5">
                <span>€0</span>
                <span className="text-amber-500">€70k</span>
                <span className="text-red-500">
                  €{WARN_RED.toLocaleString("it-IT")}
                </span>
                <span className="text-red-600 font-bold">
                  €{CLIFF.toLocaleString("it-IT")}
                </span>
              </div>
              <div className="mt-3 pt-3 sm:mt-4 sm:pt-4 border-t border-zinc-100">
                <p className="text-2xl font-black font-mono tabular text-zinc-950">
                  {formatCurrency(Math.max(0, CLIFF - total))}
                </p>
                <p className="text-xs text-zinc-600 mt-0.5 flex items-center">
                  rimangono alla cliff
                  <InfoTooltip
                    content={`La \u201ccliff\u201d è il precipizio fiscale a €${CLIFF.toLocaleString("it-IT")}. Se superi questa soglia nell'anno corrente, esci dal Regime Forfettario nell'anno in corso e applichi l'IVA alle operazioni che determinano il superamento.`}
                    side="top"
                  />
                </p>
              </div>
            </div>

            {/* Projection - show when at least 2 months entered */}
            {enteredCount >= 2 && (
              <div className="bg-white border border-zinc-200 p-4 sm:p-6">
                <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-3">
                  Proiezione Fine Anno
                </p>
                <p
                  className={`text-3xl font-black font-mono tabular ${
                    projectedTotal >= CLIFF
                      ? "text-red-600"
                      : projectedTotal >= WARN_RED
                        ? "text-amber-500"
                        : "text-zinc-950"
                  }`}
                >
                  {formatCurrency(projectedTotal)}
                </p>
                <p className="text-[11px] text-zinc-600 mt-1">
                  Media {formatCurrency(Math.round(avgMonthly))}/mese ×{" "}
                  {remainingMonths} mesi rimanenti
                </p>
                {projectedTotal >= CLIFF && (
                  <p className="mt-3 text-xs text-red-600 font-semibold border-l-2 border-red-500 pl-2">
                    Al ritmo attuale supererai €{CLIFF.toLocaleString("it-IT")}.
                    Simula il Regime Ordinario.
                  </p>
                )}
                {enteredCount < 12 && (
                  <Link
                    href={`/calcolatori/forfettario?rev=${clampRev(projectedTotal)}`}
                    className="mt-3 inline-block text-xs font-bold text-zinc-500 hover:text-zinc-900 underline underline-offset-2"
                  >
                    Simula con proiezione →
                  </Link>
                )}
              </div>
            )}

            {/* CTA to simulator */}
            <Link
              href={`/calcolatori/forfettario?rev=${clampRev(total)}`}
              className="block bg-zinc-950 hover:bg-zinc-800 text-white p-4 sm:p-5 transition-colors"
            >
              <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-1">
                Simulatore Fiscale
              </p>
              <p className="text-sm font-bold">
                Apri il simulatore con {formatCurrency(total)} →
              </p>
            </Link>

            {/* Privacy note */}
            <div className="flex items-start gap-2 border border-zinc-200 bg-zinc-50 p-3 sm:p-4">
              <Lock className="w-3.5 h-3.5 text-zinc-600 mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                I tuoi dati rimangono solo nel tuo browser - nessun server,
                nessun account. Si azzerano se svuoti la cache.
              </p>
            </div>
          </div>

          {/* ── RIGHT: MONTHLY GRID ── */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-zinc-200 p-4 sm:p-6">
              <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-4 sm:mb-5">
                Fatturato Mensile - {TAX_YEAR}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {MONTHS_IT.map((name, idx) => {
                  const m = idx + 1;
                  const isCurrent = m === currentMonth;
                  const hasValue =
                    inputVals[m] !== "" && inputVals[m] !== undefined;

                  return (
                    <div
                      key={m}
                      className={`relative min-w-0 border p-2.5 sm:p-3 transition-colors ${
                        isCurrent
                          ? "border-zinc-950 bg-zinc-950/[0.03]"
                          : "border-zinc-200 hover:border-zinc-300"
                      }`}
                    >
                      <label
                        htmlFor={`month-${m}`}
                        className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-editorial mb-1 cursor-pointer ${
                          isCurrent ? "text-zinc-950" : "text-zinc-600"
                        }`}
                      >
                        {name}
                        {isCurrent && (
                          <span className="text-[8px] bg-zinc-950 text-white px-1 py-0.5 leading-tight">
                            ORA
                          </span>
                        )}
                      </label>
                      {giornaleMonths.has(m) && (
                        <span className="inline-block text-[8px] bg-blue-50 text-blue-500 border border-blue-200 px-1 py-0.5 leading-tight font-semibold mb-1.5">
                          da Giornale
                        </span>
                      )}
                      <div className="relative flex items-center">
                        <span className="text-xs text-zinc-600 font-mono mr-1">
                          €
                        </span>
                        <input
                          id={`month-${m}`}
                          type="text"
                          inputMode="numeric"
                          value={inputVals[m] ?? ""}
                          onChange={(e) => updateMonth(m, e.target.value)}
                          onFocus={() => {
                            if (giornaleMonths.has(m)) setWarnedMonth(m);
                          }}
                          onBlur={(e) => {
                            setWarnedMonth(null);
                            const num = parseFloat(
                              e.target.value.replace(",", "."),
                            );
                            if (!isNaN(num)) {
                              setInputVals((prev) => ({
                                ...(prev ?? initialInputVals),
                                [m]: String(num),
                              }));
                            }
                          }}
                          placeholder="0"
                          className={`flex-1 min-w-0 py-1 border-b bg-transparent text-base sm:text-sm font-mono tabular focus:outline-none ${
                            isCurrent
                              ? "border-zinc-700 text-zinc-950"
                              : "border-zinc-200 text-zinc-600"
                          }`}
                        />
                      </div>
                      {warnedMonth === m && (
                        <p className="mt-1 text-[9px] text-amber-600 leading-tight font-medium">
                          Gestito dal Registro Incassi - modificando qui
                          sovrascriverai il totale automatico.
                        </p>
                      )}
                      {hasValue && (
                        <div
                          className={`absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full ${
                            giornaleMonths.has(m)
                              ? "bg-blue-400"
                              : (months[m] ?? 0) > 0
                                ? "bg-emerald-400"
                                : "bg-zinc-300"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Running total */}
              {enteredCount > 0 && (
                <div className="mt-5 pt-4 border-t border-zinc-100 flex flex-wrap gap-2 items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-600 uppercase tracking-editorial">
                    Totale inserito
                  </span>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xl font-black font-mono tabular ${statusColor}`}
                    >
                      {formatCurrency(total)}
                    </span>
                    <button
                      onClick={handleReset}
                      className="text-[11px] font-semibold uppercase tracking-editorial text-zinc-600 hover:text-red-600 transition-colors"
                    >
                      Azzera tutto
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
