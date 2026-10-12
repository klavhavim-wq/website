"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, contact } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b-2 border-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" className="flex items-center gap-3" aria-label="דפי והכלבהבים, לעמוד הראשי">
          <Image src="/images/logo.png" alt="" width={64} height={58} priority className="h-14 w-auto" />
          <span className="font-wordmark text-xl font-bold text-heading hidden sm:inline">דפי והכלבהבים</span>
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const current = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[0.95rem] font-semibold transition-colors ${
                  current ? "bg-primary text-white" : "text-heading hover:bg-pink-pale"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={contact.whatsapp} className="btn hidden md:inline-flex" target="_blank" rel="noopener">
            וואטסאפ
          </a>
          <button
            type="button"
            className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 border-ink bg-surface px-3 font-semibold text-heading"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "סגירה" : "תפריט"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="ניווט" className="lg:hidden border-t-2 border-line-soft bg-surface px-4 pb-4">
          <ul className="flex flex-col">
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center rounded-xl px-3 font-semibold ${
                      current ? "bg-primary text-white" : "text-heading hover:bg-pink-pale"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <a href={contact.whatsapp} className="btn w-full" target="_blank" rel="noopener">
                דברו איתי בוואטסאפ
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
