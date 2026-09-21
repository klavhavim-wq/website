export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center">
        <p className="text-sm tracking-widest text-muted">כלבנות טיפולית ואילוף</p>

        <h1 className="mt-4 text-5xl font-bold text-foreground sm:text-6xl">
          דפי והכלבהבים
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-muted">
          האתר החדש בבנייה. בינתיים אפשר להמשיך ליצור קשר בדרכים הרגילות,
          והתוכן המלא יעלה כאן בקרוב.
        </p>

        <div className="mx-auto mt-10 h-px w-24 bg-accent/40" />

        <p className="mt-10 text-sm text-muted">
          עמוד זה הוא עמוד זמני. התוכן האמיתי ייכתב בהמשך.
        </p>
      </div>
    </main>
  );
}
