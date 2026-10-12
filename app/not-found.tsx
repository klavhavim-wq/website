import Link from "next/link";
import { PageTitle } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageTitle title="העמוד לא נמצא" lead="הקישור ישן או שגוי. הנה הדרך חזרה." />
      <section className="mx-auto max-w-3xl px-4">
        <Link href="/" className="btn">
          לעמוד הראשי
        </Link>
      </section>
    </>
  );
}
