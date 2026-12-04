"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { TOOL_INFO, type ToolInfoId } from "@/lib/tool-info";

export default function ToolInfo({ tool }: { tool: ToolInfoId }) {
  const info = TOOL_INFO[tool];
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const tabRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // The portal keeps position: fixed working: the page wrapper keeps a
  // transform from its enter animation, which would become the containing block.

  const close = useCallback(() => {
    setOpen(false);
    tabRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!mounted) return null;

  return createPortal(
    <>
      <button
        ref={tabRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Info: ${info.title}`}
        className={`fixed right-0 top-1/4 z-40 min-w-8 rounded-l-md border border-r-0 border-zinc-950 bg-zinc-950 px-1 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-[transform,background-color] hover:bg-red-600 hover:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 md:px-1.5 md:py-4 md:text-[11px] ${
          open ? "translate-x-full" : ""
        }`}
        style={{ writingMode: "vertical-rl" }}
      >
        Info
      </button>

      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={close}
          className={`absolute inset-0 bg-zinc-950/60 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={info.title}
          inert={!open}
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-stone-50 shadow-2xl transition-transform duration-300 ease-out sm:max-w-lg ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-editorial text-zinc-600">
              {info.eyebrow}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Chiudi info"
              className="-mr-2 p-2 text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-6">
            <h2 className="text-2xl font-black leading-tight tracking-tight text-zinc-950">
              {info.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {info.intro}
            </p>

            <div className="mt-6 border border-zinc-200">
              <Image
                src={info.image.src}
                alt={info.image.alt}
                width={info.image.width}
                height={info.image.height}
                sizes="(min-width: 640px) 512px, 100vw"
                quality={85}
                className="block h-auto w-full"
              />
            </div>

            {info.sections.map((section) => (
              <section key={section.heading} className="mt-8">
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-editorial text-zinc-600">
                  {section.heading}
                </h3>
                <ul className="space-y-3 border-l-2 border-red-500 pl-4">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-zinc-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className="mt-8 border-t border-zinc-200 pt-5">
              {info.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-editorial text-zinc-950 transition-colors hover:text-red-600"
                >
                  {link.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>,
    document.body,
  );
}
