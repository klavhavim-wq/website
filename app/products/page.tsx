import type { Metadata } from "next";
import Link from "next/link";
import { products, contact } from "@/content/site";
import { PageTitle, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "קורסים ומוצרים",
  description: "קורס ההסמכה לכלבנות טיפולית באוניברסיטת תל אביב, קורס דיגיטלי, אפליקציית קו מנחה, המשחק כשכש נשנש ומוצרים בפיתוח.",
};

const statusClass: Record<string, string> = {
  "פעיל": "chip chip-ok",
  "בקרוב": "chip chip-warn",
  "בפיתוח": "chip",
};

export default function ProductsPage() {
  return (
    <>
      <PageTitle title={products.title} lead={products.lead} />
      <section className="mx-auto max-w-6xl px-4">
        <ul className="grid gap-4 md:grid-cols-2">
          {products.items.map((p) => (
            <li key={p.name} className="card p-6 flex flex-col">
              <span className={`${statusClass[p.status]} self-start`}>{p.status}</span>
              <h2 className="mt-3 text-xl font-bold">{p.name}</h2>
              <p className="mt-2 flex-1">{p.text}</p>
              {p.href && (
                <a href={p.href} className="btn btn-primary mt-4 self-start" target="_blank" rel="noopener">
                  {p.linkLabel}
                </a>
              )}
              {!p.href && p.linkLabel && (
                <a href={contact.whatsapp} className="btn btn-ghost mt-4 self-start" target="_blank" rel="noopener">
                  {p.linkLabel}
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-soft">
          רוצים לדעת כשמוצר חדש יוצא? <Link href="/contact" className="underline">השאירו פרטים</Link>.
        </p>
      </section>
      <CtaBand label="שאלה על אחד המוצרים? דברו איתי" />
    </>
  );
}
