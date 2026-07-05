import { cookies } from "next/headers";
import { verifyAccessToken } from "@/lib/auth";
import { generateSummary } from "@/lib/ai";

async function getAiSummary() {
  return generateSummary(
    "Listings: 24 available, 3 stale. Offers: 12 pending, 8 accepted. Recommend next actions."
  );
}

export default async function DashboardPage() {
  const token = cookies().get("access_token")?.value;
  const user = token ? await verifyAccessToken(token) : null;
  const summary = await getAiSummary();

  return (
    <div className="space-y-6">
      <section className="glass p-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {user
            ? `Signed in as ${user.name} (${user.role.toLowerCase()})`
            : "Not signed in yet. Use the login page to test role-based access."}
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Active Listings", value: "24" },
          { label: "Pending Offers", value: "12" },
          { label: "Conversion Rate", value: "38%" }
        ].map((card) => (
          <article key={card.label} className="glass p-5">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-2 text-2xl font-bold">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="glass p-6">
        <h2 className="text-lg font-semibold">AI Operations Summary</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200">{summary}</p>
      </section>
    </div>
  );
}
