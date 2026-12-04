import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PAGE_IMAGES } from "@/lib/page-images";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-lg w-full">
        {/* ── HEADER ── */}
        <div className="mb-10 border-b border-zinc-200 pb-6">
          <p className="text-xs uppercase tracking-editorial font-semibold text-zinc-600 mb-2">
            Errore
          </p>
          <h1 className="text-8xl md:text-9xl font-black text-zinc-950 tracking-tight leading-none">
            404
          </h1>
          <p className="mt-4 text-base text-zinc-500">
            La pagina che cerchi non esiste o &egrave; stata spostata.
          </p>
        </div>

        {/* ── CTAs ── */}
        <div className="mb-10 border border-zinc-200">
          <Image
            src={PAGE_IMAGES.notFound.src}
            alt={PAGE_IMAGES.notFound.alt}
            width={PAGE_IMAGES.notFound.width}
            height={PAGE_IMAGES.notFound.height}
            sizes="(min-width: 512px) 512px, 100vw"
            quality={85}
            priority
            className="w-full h-auto"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-editorial px-6 py-3.5 transition-colors"
          >
            <Home className="w-4 h-4" />
            Torna alla Home
          </Link>
          <Link
            href="/calcolatori/forfettario"
            className="inline-flex items-center justify-center gap-2 border border-zinc-300 hover:border-zinc-700 text-zinc-700 hover:text-zinc-950 font-bold text-sm uppercase tracking-editorial px-6 py-3.5 transition-colors"
          >
            Apri il Simulatore
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="mt-8 text-xs text-zinc-600">
          Pensi sia un errore?{" "}
          <a
            href="mailto:info@alemstudio.it?subject=Errore%20404%20su%20BurZero"
            className="underline underline-offset-2 hover:text-zinc-700 transition-colors"
          >
            Scrivici
          </a>
        </p>
      </div>
    </div>
  );
}
