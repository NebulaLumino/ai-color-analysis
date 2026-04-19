"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Color Analysis";
  const accent = "from-teal-500 via-cyan-500 to-blue-500";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Perform a seasonal color analysis. Undertone: {skin}, Hair: {hair}, Eyes: {eyes}. Goal: {goal}. Identify the color season and provide: recommended colors, colors to avoid, specific shades for clothing and makeup.`.replace(/\{\{(skin|hair|eyes|goal)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="skin">
            <label className="block text-sm font-medium text-gray-300 mb-1">Skin Undertone</label>
            <input type="text" value={form["skin"] || ""} onChange={e => setForm({...form, "skin": e.target.value})}
              placeholder="e.g. warm, cool, neutral" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="hair">
            <label className="block text-sm font-medium text-gray-300 mb-1">Hair Color</label>
            <input type="text" value={form["hair"] || ""} onChange={e => setForm({...form, "hair": e.target.value})}
              placeholder="e.g. dark brown, platinum blonde" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="eyes">
            <label className="block text-sm font-medium text-gray-300 mb-1">Eye Color</label>
            <input type="text" value={form["eyes"] || ""} onChange={e => setForm({...form, "eyes": e.target.value})}
              placeholder="e.g. hazel, deep brown" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="goal">
            <label className="block text-sm font-medium text-gray-300 mb-1">Analysis Goal</label>
            <input type="text" value={form["goal"] || ""} onChange={e => setForm({...form, "goal": e.target.value})}
              placeholder="e.g. find signature colors, update wardrobe" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
