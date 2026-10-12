import type { Metadata } from "next";
import { families } from "@/content/site";
import { PageTitle, Section, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "משפחות וילדים",
  description: "מפגשים אישיים בכלבנות טיפולית, התמודדות עם פחד מכלבים, אילוף הכלב המשפחתי וליווי בבחירת כלב. במשק בבית יהושע או אצלכם.",
};

export default function FamiliesPage() {
  return (
    <>
      <PageTitle title={families.title} lead={families.lead} />
      {families.sections.map((s, i) => (
        <Section key={s.title} title={s.title} text={s.text} bullets={s.bullets} image={s.image} alt={s.alt} flip={i % 2 === 1} />
      ))}
      <section className="mx-auto max-w-6xl px-4 py-6" aria-labelledby="how">
        <div className="card bg-primary-pale p-6 sm:p-8">
          <h2 id="how" className="text-2xl font-bold">
            {families.how.title}
          </h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {families.how.steps.map((step, i) => (
              <li key={i} className="rounded-xl bg-surface p-4">
                <span className="chip">{i + 1}</span>
                <p className="mt-2">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand label={families.cta} note={families.note} />
    </>
  );
}
