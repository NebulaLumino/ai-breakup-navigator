"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function BreakupNavigatorPage() {
  const [form, setForm] = useState({
    relationshipType: "",
    breakupType: "",
    whoEndedIt: "",
    duration: "",
    livingSituation: "",
    emotionalState: "",
    supportSystem: "",
    biggestFear: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Relationship Type:** ${form.relationshipType || "Not specified"}
**Breakup Type:** ${form.breakupType || "Not specified"}
**Who Ended It:** ${form.whoEndedIt || "Not specified"}
**Duration:** ${form.duration || "Not specified"}
**Living Situation:** ${form.livingSituation || "Not specified"}
**Emotional State:** ${form.emotionalState || "Not specified"}
**Support System:** ${form.supportSystem || "Not specified"}
**Biggest Fear:** ${form.biggestFear || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(30, 70%, 55%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(30, 70%, 55%)" }}>💔 Breakup Navigator</h1>
          <p className="text-gray-400 text-sm mt-1">Practical and emotional support for navigating the end of a relationship</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Relationship Type *</label>
                <select name="relationshipType" value={form.relationshipType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select type</option>
                  <option value="dating">Dating / Casual</option>
                  <option value="serious">Serious Relationship</option>
                  <option value="engaged">Engaged</option>
                  <option value="married">Married</option>
                  <option value="cohabiting">Cohabiting</option>
                  <option value="long-distance">Long Distance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Breakup Type *</label>
                <select name="breakupType" value={form.breakupType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select type</option>
                  <option value="mutual">Mutual / Agreed Upon</option>
                  <option value="dumped">You Were Dumped</option>
                  <option value="dumper">You Initiated It</option>
                  <option value="toxic">Toxic / Necessary</option>
                  <option value="sudden">Sudden / Unexpected</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Who Ended It *</label>
                <select name="whoEndedIt" value={form.whoEndedIt} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="me">I initiated it</option>
                  <option value="them">They initiated it</option>
                  <option value="mutual">Mutual decision</option>
                  <option value="circumstances">Circumstances / External</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Relationship Duration</label>
                <input type="text" name="duration" value={form.duration} onChange={handleChange} placeholder="e.g., 2 years, 6 months" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Current Living Situation</label>
                <input type="text" name="livingSituation" value={form.livingSituation} onChange={handleChange} placeholder="e.g., Share an apartment, Live alone" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>How Are You Feeling Right Now?</label>
                <textarea name="emotionalState" value={form.emotionalState} onChange={handleChange} rows={2} placeholder="Describe your emotional state..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Support System</label>
                <input type="text" name="supportSystem" value={form.supportSystem} onChange={handleChange} placeholder="e.g., Close friends, therapy, limited support" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(30, 70%, 55%)" }}>Biggest Fear About This Breakup</label>
                <textarea name="biggestFear" value={form.biggestFear} onChange={handleChange} rows={2} placeholder="What are you most afraid of?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500/60 resize-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(30, 70%, 40%)" : "hsl(30, 70%, 55%)" }}>
                {loading ? "Generating Support Plan..." : "Generate Breakup Support Plan"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(30, 70%, 55%)" }}>Your Breakup Support Plan</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">💔</div><p className="text-sm">Your support plan will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
