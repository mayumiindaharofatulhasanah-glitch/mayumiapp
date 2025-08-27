"use client";
import { useEffect, useMemo, useState } from "react";
import EditorCanvas, { useEditor } from "@/components/editor/EditorCanvas";
import { getProject, saveProject, type Project } from "@/lib/local";
import { notFound, useParams } from "next/navigation";

export default function EditorPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [project, setProject] = useState<Project | null>(null);
  const editor = useEditor();

  useEffect(() => {
    const p = getProject(id);
    if (!p) return;
    setProject(p);
    editor.set({ nodes: p.nodes });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!project) return;
      const updated: Project = { ...project, nodes: editor.nodes, updatedAt: Date.now() };
      saveProject(updated);
      setProject(updated);
    }, 1200);
    return () => clearInterval(interval);
  }, [project, editor.nodes]);

  if (!project) return notFound();

  return (
    <main className="grid gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-semibold">{project.name}</h1>
          <div className="text-sm text-[var(--muted)]">{project.width}×{project.height}</div>
        </div>
        <div className="text-sm text-[var(--muted)]">Autosaving…</div>
      </div>
      <EditorCanvas width={project.width} height={project.height} />
    </main>
  );
}
