import Link from "next/link";
import { CompareWorkbench } from "@/components/compare-workbench";
import { getEvaluatedStablecoins } from "@/lib/data";

export default function ComparePage() {
  const stablecoins = getEvaluatedStablecoins();

  return (
    <main className="min-h-screen px-4 pb-16 pt-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <CompareWorkbench stablecoins={stablecoins} />
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink/70">
          <p>Need factor definitions and penalties while comparing?</p>
          <Link href="/methodology" className="font-semibold text-accent hover:underline">Open methodology</Link>
        </div>
      </div>
    </main>
  );
}
