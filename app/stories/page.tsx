import type { Metadata } from "next";
import { stories } from "@/content/site";
import { PageTitle, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "לקוחות מספרים",
  description: "מה שמשפחות ומוסדות שעבדו עם דפי והכלבהבים מספרים.",
};

export default function StoriesPage() {
  return (
    <>
      <PageTitle title={stories.title} lead={stories.lead} />
      <section className="mx-auto max-w-6xl px-4">
        <ul className="grid gap-4 md:grid-cols-2">
          {stories.items.map((s) => (
            <li key={s.name} className="card p-6">
              <blockquote>
                <p className="text-lg">{s.text}</p>
                <footer className="mt-4 font-semibold text-heading">
                  {s.name} <span className="font-normal text-ink-soft">| {s.role}</span>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand label={stories.cta} />
    </>
  );
}
