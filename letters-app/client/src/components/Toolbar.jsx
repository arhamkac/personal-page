const THEMES = [
  { id: "paper",  label: "Paper",   bg: "#fdf6e3", border: "#e8d9b5" },
  { id: "pastel", label: "Pastel",  bg: "#fce4ec", border: "#f48fb1" },
  { id: "mint",   label: "Mint",    bg: "#e8f5e9", border: "#a5d6a7" },
  { id: "sky",    label: "Sky",     bg: "#e3f2fd", border: "#90caf9" },
  { id: "dark",   label: "Dark",    bg: "#1e1e2e", border: "#444466" },
];

const FONTS = [
  { id: "handwritten", label: "Handwritten", family: "Caveat, cursive" },
  { id: "serif",       label: "Serif",       family: "Crimson Pro, serif" },
  { id: "clean",       label: "Clean",       family: "Inter, sans-serif" },
];

export default function Toolbar({ theme, font, isAnonymous, isPublic, onChange }) {
  return (
    <div className="flex flex-wrap gap-6 items-start p-4 bg-white/70 backdrop-blur rounded-2xl shadow-sm border border-stone-100">
      {/* themes */}
      <div>
        <p className="text-xs font-medium text-stone-400 uppercase tracking-widest mb-2">Theme</p>
        <div className="flex gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              title={t.label}
              onClick={() => onChange("theme", t.id)}
              className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                theme === t.id ? "ring-2 ring-offset-1 ring-stone-400 scale-110" : ""
              }`}
              style={{ background: t.bg, borderColor: t.border }}
            />
          ))}
        </div>
      </div>

      {/* fonts */}
      <div>
        <p className="text-xs font-medium text-stone-400 uppercase tracking-widest mb-2">Font</p>
        <div className="flex gap-2">
          {FONTS.map((f) => (
            <button
              key={f.id}
              onClick={() => onChange("font", f.id)}
              className={`px-3 py-1 rounded-full text-sm border transition-all ${
                font === f.id
                  ? "bg-stone-800 text-white border-stone-800"
                  : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
              }`}
              style={{ fontFamily: f.family }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* toggles */}
      <div>
        <p className="text-xs font-medium text-stone-400 uppercase tracking-widest mb-2">Options</p>
        <div className="flex gap-3">
          <Toggle label="Anonymous" value={isAnonymous} onChange={(v) => onChange("isAnonymous", v)} />
          <Toggle label="Public"    value={isPublic}    onChange={(v) => onChange("isPublic", v)} />
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm border transition-all ${
        value
          ? "bg-stone-800 text-white border-stone-800"
          : "bg-white text-stone-500 border-stone-200 hover:border-stone-400"
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${value ? "bg-white" : "bg-stone-300"}`} />
      {label}
    </button>
  );
}
