import type { Metadata } from "next";
import { contact } from "@/content/site";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: "הצהרת הנגישות של אתר דפי והכלבהבים.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageTitle title="הצהרת נגישות" />
      <section className="mx-auto max-w-3xl px-4">
        <div className="card p-6 sm:p-8 prose-site">
          <p>
            האתר נבנה כך שיהיה נגיש לכולם, לפי הנחיות WCAG 2.1 ברמה AA ותקן ישראלי 5568: ניווט מלא במקלדת, סימון פוקוס גלוי,
            ניגודיות צבעים מספקת, טקסט חלופי לתמונות, כותרות מסודרות ותמיכה בקוראי מסך.
          </p>
          <p>
            אם נתקלתם בקושי כלשהו בשימוש באתר, אשמח לשמוע ולתקן. אפשר לכתוב למייל{" "}
            <a className="underline" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a> או לשלוח הודעת וואטסאפ.
          </p>
          <p>ההצהרה עודכנה באוקטובר 2026.</p>
        </div>
      </section>
    </>
  );
}
