"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createProject, deleteProject, listProjects, type Project } from "@/lib/local";

export default function Dashboard() {
  const [items, setItems] = useState<Project[]>([]);
  const refresh = () => setItems(listProjects().sort((a,b) => b.updatedAt - a.updatedAt));
  useEffect(() => { refresh(); }, []);

  const onNew = () => {
    const name = prompt("Project name", "Untitled");
    if (!name) return;
    const p = createProject(name);
    location.href = `/editor/${p.id}`;
  };

  return (
    <main className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your Projects</h1>
        <button className="btn" onClick={onNew}>New Project</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.length === 0 && <div className="text-[var(--muted)]">No projects yet. Click <b>New Project</b>.</div>}
        {items.map(p => (
          <div key={p.id} className="card">
            <div className="text-sm text-[var(--muted)] mb-2">{new Date(p.updatedAt).toLocaleString()}</div>
            <div className="font-medium mb-3">{p.name}</div>
            <div className="flex gap-2">
              <Link className="btn" href={`/editor/${p.id}`}>Open</Link>
              <button className="btn-outline" onClick={() => { if (confirm("Delete project?")) { deleteProject(p.id); refresh(); }}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
