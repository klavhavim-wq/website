import type { Metadata } from "next";
import Image from "next/image";
import { organizations } from "@/content/site";
import { PageTitle, Section, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "מוסדות וארגונים",
  description: "תוכניות כלבנות טיפולית לבתי ספר, לחינוך מיוחד ולצהרונים, והרצאות וסדנאות לצוותי חינוך, לארגונים ולכנסים.",
};

export default function OrganizationsPage() {
  return (
    <>
      <PageTitle title={organizations.title} lead={organizations.lead} />
      <section className="mx-auto max-w-6xl px-4">
        <div className="card relative overflow-hidden aspect-[21/9]">
          <Image src={organizations.image} alt={organizations.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </section>
      {organizations.sections.map((s) => (
        <Section key={s.title} title={s.title} text={s.text} bullets={s.bullets} extra={s.extra} />
      ))}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="card bg-sand-pale p-6 sm:p-8">
          <h2 className="text-2xl font-bold">{organizations.institutions.title}</h2>
          <p className="mt-2">{organizations.institutions.text}</p>
        </div>
      </section>
      <CtaBand label={organizations.cta} href="/contact" />
    </>
  );
}
