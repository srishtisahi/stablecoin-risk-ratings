import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-ink/60">404</p>
        <h1 className="mt-2 text-3xl font-semibold">Stablecoin Not Found</h1>
        <Link className="mt-4 inline-block text-sm text-accent hover:underline" href="/">
          Return to dashboard
        </Link>
      </div>
    </main>
  );
}
