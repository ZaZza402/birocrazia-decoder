"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import Link from "next/link";

const subscribe = () => () => {};
const getDismissed = () => Boolean(localStorage.getItem("buro_cookie_consent"));
const getServerDismissed = () => true;

export default function CookieBanner() {
  const [closed, setClosed] = useState(false);
  const dismissed = useSyncExternalStore(subscribe, getDismissed, getServerDismissed);

  const acknowledge = () => {
    localStorage.setItem("buro_cookie_consent", "true");
    setClosed(true);
  };

  if (closed || dismissed) return null;

  return (
    <aside
      aria-label="Informazioni sulla privacy"
      className="fixed bottom-3 left-3 right-3 z-50 border border-zinc-300 bg-white p-4 text-zinc-950 shadow-lg sm:bottom-5 sm:left-auto sm:right-5 sm:w-80"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-sm font-bold">Privacy e dati di navigazione</h2>
        <button
          onClick={() => setClosed(true)}
          className="text-zinc-500 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          aria-label="Chiudi banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
        Il sito usa Google Analytics e salva alcuni dati nel browser.
      </p>
      <div className="mt-4 flex items-center gap-4">
        <button
          onClick={acknowledge}
          className="bg-zinc-950 px-4 py-2 text-sm font-bold text-white hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Ho capito
        </button>
        <Link
          href="/privacy"
          className="text-sm font-semibold text-zinc-700 underline underline-offset-4 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Informativa privacy
        </Link>
      </div>
    </aside>
  );
}
