import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/content/site";
import { PageTitle, CtaBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "מי אני",
  description: "דפי נודל: כלבנות טיפולית ואילוף כלבים מ-2019, מנחה את קורס ההסמכה לכלבנות טיפולית באוניברסיטת תל אביב. המשק בבית יהושע.",
};

export default function AboutPage() {
  return (
    <>
      <PageTitle title={about.title} />
      <section className="mx-auto max-w-6xl px-4">
        <div className="card overflow-hidden grid md:grid-cols-2">
          <div className="relative min-h-72">
            <Image src={about.image} alt={about.imageAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-8 prose-site">
            <h2 className="text-2xl font-bold">{about.name}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="mt-3">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6" aria-labelledby="creds">
        <div className="card p-6 sm:p-8">
          <h2 id="creds" className="text-2xl font-bold">
            {about.credentialsTitle}
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {about.credentials.map((c) => (
              <li key={c} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-2" aria-labelledby="farm">
        <div className="card overflow-hidden grid md:grid-cols-2">
          <div className="p-6 sm:p-8 md:order-2">
            <h2 id="farm" className="text-2xl font-bold">
              {about.farmTitle}
            </h2>
            <p className="mt-3">{about.farm}</p>
          </div>
          <div className="relative min-h-72">
            <Image src={about.farmImage} alt={about.farmImageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <CtaBand label="בואו נדבר" />
    </>
  );
}
