import Image from "next/image";
import Link from "next/link";
import { home, dogs, contact } from "@/content/site";
import { CtaBand } from "@/components/ui";

const tones: Record<string, string> = {
  pink: "bg-pink-pale",
  teal: "bg-primary-pale",
  sand: "bg-sand-pale",
};

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="card overflow-hidden grid md:grid-cols-5">
          <div className="p-6 sm:p-10 md:col-span-2 flex flex-col justify-center">
            <h1 className="font-wordmark text-4xl sm:text-5xl font-bold">{home.title}</h1>
            <p className="mt-3 text-xl text-ink-soft">{home.tagline}</p>
            <p className="mt-5">{home.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={contact.whatsapp} className="btn" target="_blank" rel="noopener">
                {home.cta}
              </a>
              <Link href="/contact" className="btn btn-ghost">
                דרכים נוספות
              </Link>
            </div>
          </div>
          <div className="relative min-h-72 md:col-span-3">
            <Image
              src="/images/hero-trailer.jpg"
              alt="דפי יושבת על עגלה חקלאית ישנה במשק עם שלושת הכלבים: סטר אדום, פפיון וקאיירן טרייר"
              fill
              priority
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10" aria-labelledby="for-whom">
        <h2 id="for-whom" className="text-2xl font-bold">
          למי זה מתאים
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {home.audiences.map((a) => (
            <Link key={a.href} href={a.href} className={`card ${tones[a.tone]} p-6 hover:-translate-y-0.5 transition-transform`}>
              <h3 className="text-xl font-bold">{a.title}</h3>
              <p className="mt-2">{a.text}</p>
              <span className="mt-4 inline-block font-semibold text-primary">לפרטים</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12" aria-labelledby="why">
        <div className="card p-6 sm:p-8">
          <h2 id="why" className="text-2xl font-bold">
            {home.whyTitle}
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {home.why.map((w, i) => (
              <li key={i} className="rounded-xl bg-canvas p-4">
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg font-medium text-heading">{home.belief}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12" aria-labelledby="dogs">
        <h2 id="dogs" className="text-2xl font-bold">
          {home.dogsTitle}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {dogs.map((d) => (
            <article key={d.name} className="card overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image src={d.image} alt={d.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold">
                  {d.name} <span className="text-base font-normal text-ink-soft">{d.breed}</span>
                </h3>
                <p className="mt-2">{d.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand label={home.cta} note="או בטלפון, במייל ובטופס בעמוד צרו קשר" />
    </>
  );
}
