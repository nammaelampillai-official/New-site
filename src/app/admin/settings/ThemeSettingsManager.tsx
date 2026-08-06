"use client";

import { useState } from "react";
import { updateSettings } from "@/app/actions/db";
import { Palette, Save, Loader2, Plus, Trash2 } from "lucide-react";

interface ThemeCustomization {
  primaryColor?: string;
  primaryDarkColor?: string;
  lightBgColor?: string;
  darkBgColor?: string;
  textColor?: string;
  darkTextColor?: string;
  customPageColors?: Record<string, { primary?: string; bg?: string }>;
}

const PRESET_PALETTES = [
  { name: "Luxury Gold", primary: "#D4AF37", primaryDark: "#B5952F" },
  { name: "Royal Emerald", primary: "#059669", primaryDark: "#047857" },
  { name: "Ruby Maroon", primary: "#8C132E", primaryDark: "#6B0D22" },
  { name: "Sapphire Blue", primary: "#2563EB", primaryDark: "#1D4ED8" },
  { name: "Rose Gold", primary: "#E0A96D", primaryDark: "#C48A4E" },
  { name: "Royal Purple", primary: "#7C3AED", primaryDark: "#6D28D9" },
  { name: "Sunset Orange", primary: "#EA580C", primaryDark: "#C2410C" },
  { name: "Blush Pink", primary: "#F472B6", primaryDark: "#DB2777", lightBg: "#FFF1F2", text: "#831843" },
];

export default function ThemeSettingsManager({ initialTheme }: { initialTheme?: ThemeCustomization }) {
  const [form, setForm] = useState<ThemeCustomization>({
    primaryColor: initialTheme?.primaryColor || "#D4AF37",
    primaryDarkColor: initialTheme?.primaryDarkColor || "#B5952F",
    lightBgColor: initialTheme?.lightBgColor || "#FFFFFF",
    darkBgColor: initialTheme?.darkBgColor || "#0A0A0A",
    textColor: initialTheme?.textColor || "#1A1A1A",
    darkTextColor: initialTheme?.darkTextColor || "#FFFFFF",
    customPageColors: initialTheme?.customPageColors || {},
  });

  const [pageSlug, setPageSlug] = useState("");
  const [pagePrimary, setPagePrimary] = useState("#D4AF37");
  const [pageBg, setPageBg] = useState("#FFFFFF");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const applyPreset = (preset: typeof PRESET_PALETTES[0]) => {
    setForm({
      ...form,
      primaryColor: preset.primary,
      primaryDarkColor: preset.primaryDark,
      ...(preset.lightBg ? { lightBgColor: preset.lightBg } : {}),
      ...(preset.text ? { textColor: preset.text } : {}),
    });
  };

  const handleAddPageOverride = () => {
    const slug = pageSlug.trim().toLowerCase().replace(/^\//, "");
    if (!slug) return;

    setForm({
      ...form,
      customPageColors: {
        ...form.customPageColors,
        [slug]: { primary: pagePrimary, bg: pageBg },
      },
    });
    setPageSlug("");
  };

  const handleRemovePageOverride = (slug: string) => {
    const next = { ...form.customPageColors };
    delete next[slug];
    setForm({ ...form, customPageColors: next });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await updateSettings({ themeCustomization: form });
      if (res.success) {
        setMsg("✅ Website theme colors & page overrides updated!");
        setTimeout(() => setMsg(""), 3000);
      } else {
        alert(res.error || "Failed to save theme settings");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save theme settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg text-slate-950 dark:text-white font-bold flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary" /> Full Website Theme & Page Color Customizer
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            Change the primary accent color across every page of your store, select preset luxury palettes, or set dedicated color themes for specific pages.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-6">
        {msg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-xs font-semibold">
            {msg}
          </div>
        )}

        {/* Preset Palettes Quick Select */}
        <div>
          <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            Quick Select Preset Theme Palettes
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {PRESET_PALETTES.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`p-3 rounded-lg border text-left transition-all flex flex-col gap-2 ${
                  form.primaryColor === preset.primary
                    ? "border-slate-800 bg-slate-50 ring-2 ring-slate-800/10 shadow-sm"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex gap-1">
                  <span className="w-5 h-5 rounded-full border border-black/10" style={{ background: preset.primary }} />
                  <span className="w-5 h-5 rounded-full border border-black/10" style={{ background: preset.primaryDark }} />
                </div>
                <span className="text-xs font-bold text-slate-950 dark:text-white">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-4">
          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              Primary Accent Color (Buttons, Highlights)
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={form.primaryColor}
                onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={form.primaryColor}
                onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              Primary Hover / Dark Color
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={form.primaryDarkColor}
                onChange={(e) => setForm({ ...form, primaryDarkColor: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={form.primaryDarkColor}
                onChange={(e) => setForm({ ...form, primaryDarkColor: e.target.value })}
                className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Base Background & Text Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-4">
          <div className="space-y-4">
            <div>
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                Website Background Color (Light Mode)
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={form.lightBgColor}
                  onChange={(e) => setForm({ ...form, lightBgColor: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border border-slate-200"
                />
                <input
                  type="text"
                  value={form.lightBgColor}
                  onChange={(e) => setForm({ ...form, lightBgColor: e.target.value })}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                Website Background Color (Dark Mode)
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={form.darkBgColor}
                  onChange={(e) => setForm({ ...form, darkBgColor: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border border-slate-200"
                />
                <input
                  type="text"
                  value={form.darkBgColor}
                  onChange={(e) => setForm({ ...form, darkBgColor: e.target.value })}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                Primary Text Color (Light Mode)
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={form.textColor}
                  onChange={(e) => setForm({ ...form, textColor: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border border-slate-200"
                />
                <input
                  type="text"
                  value={form.textColor}
                  onChange={(e) => setForm({ ...form, textColor: e.target.value })}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                Primary Text Color (Dark Mode)
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={form.darkTextColor}
                  onChange={(e) => setForm({ ...form, darkTextColor: e.target.value })}
                  className="w-10 h-10 rounded cursor-pointer border border-slate-200"
                />
                <input
                  type="text"
                  value={form.darkTextColor}
                  onChange={(e) => setForm({ ...form, darkTextColor: e.target.value })}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-900 text-sm font-mono outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Per-Page Color Overrides */}
        <div className="space-y-4 border-t border-slate-100 pt-4">
          <div>
            <h4 className="font-serif text-sm font-bold text-slate-950 dark:text-white">Dedicated Per-Page Color Overrides</h4>
            <p className="text-slate-400 text-xs mt-0.5">Customize theme colors for specific pages (e.g. <code className="text-slate-900 dark:text-slate-100 font-mono">about</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">collections</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">heritage</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">faq</code>, or custom slugs).</p>
          </div>

          {/* Add Page Override Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <input
              type="text"
              placeholder="Page slug (e.g. about, collections)"
              value={pageSlug}
              onChange={(e) => setPageSlug(e.target.value)}
              className="bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-950 dark:text-white outline-none focus:border-primary"
            />
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-950 dark:text-white dark:text-slate-200 font-semibold">Primary:</label>
              <input
                type="color"
                value={pagePrimary}
                onChange={(e) => setPagePrimary(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-slate-200 shrink-0"
              />
              <input
                type="text"
                value={pagePrimary}
                onChange={(e) => setPagePrimary(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-950 dark:text-white dark:text-slate-200 font-semibold">Bg:</label>
              <input
                type="color"
                value={pageBg}
                onChange={(e) => setPageBg(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border border-slate-200 shrink-0"
              />
              <input
                type="text"
                value={pageBg}
                onChange={(e) => setPageBg(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-xs font-mono"
              />
            </div>
            <button
              type="button"
              onClick={handleAddPageOverride}
              disabled={!pageSlug.trim()}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs uppercase tracking-widest font-bold rounded shadow disabled:opacity-50 flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Override
            </button>
          </div>

          {/* Existing Overrides */}
          {form.customPageColors && Object.keys(form.customPageColors).length > 0 && (
            <div className="border border-slate-100 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Page Slug</th>
                    <th className="p-3">Custom Primary</th>
                    <th className="p-3">Custom Background</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(form.customPageColors).map(([slug, colors]) => (
                    <tr key={slug}>
                      <td className="p-3 font-mono font-bold text-slate-950 dark:text-white">/{slug}</td>
                      <td className="p-3 flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-black/10" style={{ background: colors.primary || form.primaryColor }} />
                        <span className="font-mono text-xs">{colors.primary || "Default"}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-mono text-xs">{colors.bg || "Default"}</span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemovePageOverride(slug)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-primary hover:bg-primary-dark text-black text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all shadow rounded-sm disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Website Theme Colors
          </button>
        </div>
      </form>
    </div>
  );
}
