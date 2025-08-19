"use client";

import { useState, useCallback } from "react";

const STYLES = [
  { id: "pro", label: "Professionnel" },
  { id: "insp", label: "Inspirant" },
  { id: "humor", label: "Humoristique" },
];

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState<string>(STYLES[0].id);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [error, setError] = useState<string>("");

  // Compute button colors: default (blue), loading (amber), after success (green), disabled (gray)
  const buttonClass = (() => {
    if (!file) return "bg-gray-300 text-gray-900 dark:text-gray-900 cursor-not-allowed";
    if (loading) return "bg-amber-500 hover:bg-amber-600 text-white";
    if (!loading && result) return "bg-emerald-600 hover:bg-emerald-700 text-white";
    return "bg-blue-600 hover:bg-blue-700 text-white";
  })();

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f && f.type.startsWith("image/")) setFile(f);
  }, []);

  const onSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f && f.type.startsWith("image/")) setFile(f);
  }, []);

  const onPaste = useCallback((e: React.ClipboardEvent) => {
    const item = Array.from(e.clipboardData.items).find((it) => it.type.startsWith("image/"));
    if (item) {
      const blob = item.getAsFile();
      if (blob) setFile(new File([blob], "pasted.png", { type: blob.type }));
    }
  }, []);

  const generate = useCallback(async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const form = new FormData();
      form.append("image", file);
      form.append("style", style);
      const res = await fetch("/api/generate", { method: "POST", body: form });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setResult(data.post || "");
    } catch (err: any) {
      setError(err?.message || "Erreur inattendue");
    } finally {
      setLoading(false);
    }
  }, [file, style]);

  return (
    <main className="container mx-auto max-w-2xl p-6 space-y-6" onPaste={onPaste}>
      <h1 className="text-2xl font-semibold">LinkedIn Post Generator</h1>
      <p className="text-sm text-gray-600 dark:text-gray-300">Uploadez un screenshot, choisissez un style, puis générez un post inspiré (pas de copie mot à mot).</p>

      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-700"
      >
        <input type="file" accept="image/*" onChange={onSelect} className="hidden" id="fileInput" />
        <label htmlFor="fileInput" className="block">
          {file ? (
            <div className="space-y-2">
              <p className="font-medium">Image sélectionnée:</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{file.name}</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p>Drag & drop / Cliquez pour choisir</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Vous pouvez aussi coller une image (Ctrl/Cmd + V)</p>
            </div>
          )}
        </label>
      </div>

      <div className="flex items-center gap-4">
        <label className="text-sm">Style :</label>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="border rounded px-3 py-2 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600"
        >
          {STYLES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
        <button
          onClick={generate}
          disabled={!file || loading}
          aria-busy={loading}
          className={`ml-auto inline-flex items-center gap-2 rounded px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${buttonClass}`}
        >
          {loading ? "Génération..." : "Générer"}
        </button>
      </div>

      {error && (
        <div className="text-sm text-red-600">{error}</div>
      )}

      {result && (
        <div className="rounded border p-4 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 border-gray-200 dark:border-gray-700">
          <p className="whitespace-pre-wrap leading-relaxed">{result}</p>
        </div>
      )}
    </main>
  );
}
