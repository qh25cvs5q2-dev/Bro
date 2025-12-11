import { env } from "@/env";

type BrandResponse = {
  name: string;
  tagline: string;
};

async function getBrand(): Promise<BrandResponse | null> {
  try {
    const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/api/brand`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    return (await res.json()) as BrandResponse;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const brand = await getBrand();

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Bricabroc
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">Bootstrap stack</h1>
        <p className="text-lg text-neutral-600">
          Next.js 14 + Tailwind (web) · Express + Prisma (api) · PostgreSQL
        </p>
      </header>

      <section className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
        <h2 className="text-lg font-semibold">End-to-end check</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Fetching <code className="rounded bg-white px-1">/api/brand</code> from
          <code className="ml-1 rounded bg-white px-1">{env.NEXT_PUBLIC_API_URL}</code>
        </p>

        <div className="mt-4 rounded-lg bg-white p-4">
          {brand ? (
            <div className="space-y-1">
              <p className="text-sm text-neutral-500">API responded:</p>
              <p className="text-xl font-semibold">{brand.name}</p>
              <p className="text-neutral-600">{brand.tagline}</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm font-medium text-neutral-800">
                API not reachable (yet)
              </p>
              <p className="text-sm text-neutral-600">
                Start the API with <code className="rounded bg-neutral-100 px-1">pnpm dev</code>{" "}
                (or configure <code className="rounded bg-neutral-100 px-1">NEXT_PUBLIC_API_URL</code>).
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="text-sm text-neutral-500">
        <p>
          When you see the Bricabroc response above, the monorepo wiring is working end-to-end.
        </p>
      </footer>
    </main>
  );
}
