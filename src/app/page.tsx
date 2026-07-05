import Link from "next/link";
import { ArrowRight } from "lucide-react";

const features = [
  "Next.js + TypeScript architecture",
  "Tailwind + responsive SaaS UI",
  "Prisma + PostgreSQL schema",
  "Role-based auth foundation",
  "AI summary endpoint integration"
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="glass overflow-hidden p-8">
        <p className="mb-3 inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-800">
          Enterprise Upgrade
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Premium, scalable AgriConnect platform built for production.
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
          This modern app is implemented in parallel to your legacy project so migration can happen
          safely without breaking existing functionality.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-white">
            Open Dashboard <ArrowRight size={16} />
          </Link>
          <Link href="/login" className="rounded-xl border border-slate-300 px-4 py-2 dark:border-slate-700">
            Login
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((item) => (
          <article key={item} className="glass p-5">
            <h2 className="font-semibold">{item}</h2>
          </article>
        ))}
      </section>
    </div>
  );
}
