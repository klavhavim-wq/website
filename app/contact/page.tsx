import type { Metadata } from "next";
import { contact, contactPage } from "@/content/site";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "צרו קשר",
  description: "וואטסאפ, טלפון, מייל או טופס. דפי והכלבהבים, המשק בבית יהושע.",
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title={contactPage.title} lead={contactPage.lead} />
      <section className="mx-auto max-w-6xl px-4 grid gap-6 md:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl font-bold">ישירות</h2>
          <div className="mt-4 flex flex-col gap-3">
            <a href={contact.whatsapp} className="btn" target="_blank" rel="noopener">
              וואטסאפ
            </a>
            <a href={contact.phoneHref} className="btn btn-primary">
              <span>טלפון</span>
              <span dir="ltr">{contact.phoneDisplay}</span>
            </a>
            <a href={`mailto:${contact.email}`} className="btn btn-ghost">
              <span>מייל</span>
              <span dir="ltr">{contact.email}</span>
            </a>
          </div>
          <h2 className="mt-8 text-xl font-bold">{contactPage.whereTitle}</h2>
          <p className="mt-2">{contactPage.where}</p>
          <p className="mt-4">
            <a className="underline" href={contact.facebook} target="_blank" rel="noopener">פייסבוק</a>
            {" | "}
            <a className="underline" href={contact.instagram} target="_blank" rel="noopener">אינסטגרם</a>
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl font-bold">בטופס</h2>
          <form name="contact" method="POST" data-netlify="true" action="/contact/sent" className="mt-4 flex flex-col gap-4">
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                אל תמלאו: <input name="bot-field" />
              </label>
            </p>
            <div>
              <label htmlFor="name" className="block font-semibold text-heading">
                {contactPage.form.name}
              </label>
              <input id="name" name="name" className="field mt-1" required autoComplete="name" />
            </div>
            <div>
              <label htmlFor="phone" className="block font-semibold text-heading">
                {contactPage.form.phone}
              </label>
              <input id="phone" name="phone" type="tel" className="field mt-1" required autoComplete="tel" dir="ltr" />
            </div>
            <div>
              <label htmlFor="topic" className="block font-semibold text-heading">
                {contactPage.form.topic}
              </label>
              <select id="topic" name="topic" className="field mt-1" defaultValue="">
                <option value="" disabled>
                  בחרו
                </option>
                {contactPage.form.topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block font-semibold text-heading">
                {contactPage.form.message}
              </label>
              <textarea id="message" name="message" rows={4} className="field mt-1" />
            </div>
            <button type="submit" className="btn self-start">
              {contactPage.form.submit}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

