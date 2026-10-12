import type { Metadata } from "next";
import Link from "next/link";
import { contactPage, contact } from "@/content/site";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "ההודעה נשלחה", robots: { index: false } };

export default function SentPage() {
  return (
    <>
      <PageTitle title="תודה" lead={contactPage.form.success} />
      <section className="mx-auto max-w-3xl px-4 flex flex-wrap gap-3">
        <a href={contact.whatsapp} className="btn" target="_blank" rel="noopener">דחוף? וואטסאפ</a>
        <Link href="/" className="btn btn-ghost">לעמוד הראשי</Link>
      </section>
    </>
  );
}
