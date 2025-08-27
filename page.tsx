import Link from "next/link";

export default function Page() {
  return (
    <main className="grid gap-8">
      <section className="card mt-6">
        <h1 className="text-3xl font-bold mb-2">Mini‑Canva</h1>
        <p className="text-sm text-[var(--muted)] mb-6">
          Drag‑and‑drop editor with shapes, text, image uploads, grid snapping, and export.
        </p>
        <div className="flex gap-3">
          <Link className="btn" href="/dashboard">Open Dashboard</Link>
          <a className="btn-outline" href="https://react.rocks/tag/Konva" target="_blank" rel="noreferrer">Learn Konva</a>
        </div>
      </section>
      <section className="card">
        <h2 className="text-xl font-semibold mb-2">What’s included</h2>
        <ul className="list-disc pl-6 text-sm text-[var(--muted)] space-y-1">
          <li>Next.js (App Router, TS), Tailwind</li>
          <li>Editor (React‑Konva + zustand)</li>
          <li>LocalStorage projects</li>
          <li>PNG export</li>
        </ul>
      </section>
    </main>
  );
}
