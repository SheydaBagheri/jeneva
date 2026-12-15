export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold">۴۰۴</h1>

      <h2 className="text-xl font-semibold">صفحه پیدا نشد!</h2>

      <p className="text-muted-foreground">
        صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.
      </p>

      <a
        href="/"
        className="rounded-lg bg-primary px-5 py-2.5 text-primary-foreground transition-opacity hover:opacity-90"
      >
        بازگشت به صفحه اصلی
      </a>
    </main>
  );
}
