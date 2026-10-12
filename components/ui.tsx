import Image from "next/image";
import type { ReactNode } from "react";
import { contact } from "@/content/site";

export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 pb-4">
      <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
      {lead && <p className="mt-3 text-lg text-ink-soft">{lead}</p>}
    </div>
  );
}

export function Section({
  title,
  text,
  bullets,
  extra,
  image,
  alt,
  flip,
}: {
  title: string;
  text: string;
  bullets?: string[];
  extra?: string;
  image?: string;
  alt?: string;
  flip?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className={`card overflow-hidden grid gap-0 ${image ? "md:grid-cols-2" : ""}`}>
        {image && (
          <div className={`relative min-h-64 ${flip ? "md:order-2" : ""}`}>
            <Image src={image} alt={alt ?? ""} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        )}
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="mt-3">{text}</p>
          {bullets && bullets.length > 0 && (
            <ul className="mt-4 space-y-2">
              {bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-action" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {extra && <p className="mt-4 text-ink-soft">{extra}</p>}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ label, href = contact.whatsapp, note }: { label: string; href?: string; note?: string }) {
  const external = href.startsWith("http");
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="card bg-pink-pale p-6 sm:p-8 text-center">
        <a href={href} className="btn text-lg" target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>
          {label}
        </a>
        {note && <p className="mt-3 text-ink-soft">{note}</p>}
      </div>
    </section>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}
