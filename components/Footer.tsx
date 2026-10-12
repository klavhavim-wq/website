import Link from "next/link";
import { contact, footer, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-wordmark text-2xl font-bold text-heading">דפי והכלבהבים</p>
          <p className="mt-2 text-ink-soft">כלבנות טיפולית ואילוף כלבים</p>
          <p className="mt-1">{contact.location}</p>
        </div>
        <div>
          <h2 className="text-lg font-bold">דרכים להגיע אליי</h2>
          <ul className="mt-2 space-y-1">
            <li>
              <a className="underline" href={contact.whatsapp} target="_blank" rel="noopener">וואטסאפ</a>
            </li>
            <li>
              <a className="underline" href={contact.phoneHref} dir="ltr">{contact.phoneDisplay}</a>
            </li>
            <li>
              <a className="underline" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
            </li>
            <li>
              <a className="underline" href={contact.facebook} target="_blank" rel="noopener">פייסבוק</a>
              {" | "}
              <a className="underline" href={contact.instagram} target="_blank" rel="noopener">אינסטגרם</a>
            </li>
          </ul>
        </div>
        <nav aria-label="ניווט בתחתית">
          <h2 className="text-lg font-bold">באתר</h2>
          <ul className="mt-2 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="underline" href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link className="underline" href="/accessibility">הצהרת נגישות</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line-soft px-4 py-4 text-center text-sm text-ink-soft">
        <p>{footer.rights}</p>
        <p>{footer.rights2}</p>
      </div>
    </footer>
  );
}
