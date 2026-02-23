import { getHealth } from "@/services/health.service";

export default async function Home() {
  const health = await getHealth();

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">FCU-RCEC Publications</h1>
      <p className="mt-4">
        Backend status: <span className="font-mono">{health.status}</span>
      </p>
    </main>
  );
}
