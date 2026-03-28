"use client";
import { useState } from "react";
import { THEMES } from "./LetterCanvas";
import type { Sticker } from "./StickerPanel";
import StickerPanel from "./StickerPanel";

const FONTS = [
  { id: "Caveat, cursive",        label: "Handwritten" },
  { id: "Crimson Pro, serif",     label: "Serif"       },
  { id: "Inter, sans-serif",      label: "Clean"       },
  { id: "Georgia, serif",         label: "Georgia"     },
  { id: "Courier New, monospace", label: "Mono"        },
];

const TEXT_COLORS = ["#3a3028","#7c5c3e","#c9a96e","#e53935","#f48fb1","#8e24aa","#1e88e5","#43a047","#ffffff","#ff6f00"];
const DRAW_COLORS = ["#1a1a1a","#e53935","#1e88e5","#43a047","#f48fb1","#8e24aa","#ff6f00","#c9a96e","#ffffff"];
const PEN_SIZES   = [2, 4, 8, 16];

type TextStyle = { fontSize: number; fontFamily: string; fill: string; fontStyle: string };
type Tab = "text" | "stickers" | "draw" | "settings";

type Props = {
  theme: string; isAnonymous: boolean; isPublic: boolean;
  onThemeChange: (t: string) => void;
  onToggle: (k: "isAnonymous" | "isPublic") => void;
  textStyle: TextStyle; onTextStyle: (s: TextStyle) => void;
  paddingLeft: number; onPaddingLeft: (n: number) => void;
  hasSelectedSticker: boolean; onDeleteSticker: () => void;
  doodleEnabled: boolean; doodleTool: "pen" | "eraser" | "fill";
  doodleColor: string; doodleSize: number;
  onDoodleToggle: () => void;
  onDoodleTool: (t: "pen" | "eraser" | "fill") => void;
  onDoodleColor: (c: string) => void;
  onDoodleSize: (s: number) => void;
  onDoodleClear: () => void;
  onDoodleUndo: () => void;
  onDoodleRedo: () => void;
  onAddSticker: (s: Sticker) => void;
  onPreview: () => void; onSend: () => void; sendLoading: boolean;
};

export default function SidePanel(props: Props) {
  const {
    theme, isAnonymous, isPublic, onThemeChange, onToggle,
    textStyle, onTextStyle, paddingLeft, onPaddingLeft,
    hasSelectedSticker, onDeleteSticker,
    doodleEnabled, doodleTool, doodleColor, doodleSize,
    onDoodleToggle, onDoodleTool, onDoodleColor, onDoodleSize, onDoodleClear,
    onDoodleUndo, onDoodleRedo, onAddSticker, onPreview, onSend, sendLoading,
  } = props;

  const [tab, setTab] = useState<Tab>("text");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBold   = textStyle.fontStyle.includes("bold");
  const isItalic = textStyle.fontStyle.includes("italic");

  const toggleStyle = (style: "bold" | "italic") => {
    let next = textStyle.fontStyle;
    if (style === "bold")   next = isBold   ? next.replace("bold","").trim()   : (next + " bold").trim();
    if (style === "italic") next = isItalic ? next.replace("italic","").trim() : (next + " italic").trim();
    onTextStyle({ ...textStyle, fontStyle: next || "normal" });
  };

  const TABS: { id: Tab; icon: string; label: string }[] = [
    { id: "text",     icon: "✍️", label: "Text"     },
    { id: "stickers", icon: "😊", label: "Stickers" },
    { id: "draw",     icon: "🖊️", label: "Draw"     },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  const panelContent = (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-stone-100 shrink-0">
        {TABS.map((t) => (
          <button key={t.id}
            onClick={() => {
              setTab(t.id);
              if (t.id === "draw" && !doodleEnabled) onDoodleToggle();
              if (t.id !== "draw" && doodleEnabled) onDoodleToggle();
            }}
            className={`flex-1 flex flex-col items-center py-2.5 gap-0.5 transition-all ${tab === t.id ? "text-violet-600 border-b-2 border-violet-500 bg-violet-50/40" : "text-stone-400 hover:text-stone-600 hover:bg-stone-50"}`}>
            <span className="text-base leading-none">{t.icon}</span>
            <span className="text-[10px] font-medium">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === "text" && (
          <div className="p-3 flex flex-col gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Indent</span>
                <span className="text-[10px] text-stone-400">{paddingLeft}px</span>
              </div>
              <input type="range" min={16} max={120} value={paddingLeft}
                onChange={(e) => onPaddingLeft(Number(e.target.value))}
                className="w-full accent-violet-500" />
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Font</div>
            <div className="flex flex-col gap-1">
              {FONTS.map((f) => (
                <button key={f.id} onClick={() => onTextStyle({ ...textStyle, fontFamily: f.id })}
                  className={`px-3 py-2 rounded-xl text-sm border transition-all text-left ${textStyle.fontFamily === f.id ? "bg-violet-50 border-violet-300 text-violet-700" : "border-stone-100 hover:bg-stone-50 text-stone-600"}`}
                  style={{ fontFamily: f.id }}>
                  {f.label}
                </button>
              ))}
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Size</div>
            <div className="flex items-center gap-2 bg-stone-50 rounded-xl p-1">
              <button onClick={() => onTextStyle({ ...textStyle, fontSize: Math.max(12, textStyle.fontSize - 2) })}
                className="w-9 h-9 rounded-lg bg-white border border-stone-200 text-stone-600 text-lg hover:bg-stone-100">−</button>
              <span className="flex-1 text-center text-sm font-medium text-stone-700 tabular-nums">{textStyle.fontSize}px</span>
              <button onClick={() => onTextStyle({ ...textStyle, fontSize: Math.min(48, textStyle.fontSize + 2) })}
                className="w-9 h-9 rounded-lg bg-white border border-stone-200 text-stone-600 text-lg hover:bg-stone-100">+</button>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleStyle("bold")}
                className={`flex-1 h-9 rounded-xl border text-sm font-bold transition-all ${isBold ? "bg-violet-600 text-white border-violet-600" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>B</button>
              <button onClick={() => toggleStyle("italic")}
                className={`flex-1 h-9 rounded-xl border text-sm italic transition-all ${isItalic ? "bg-violet-600 text-white border-violet-600" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>I</button>
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Color</div>
            <div className="grid grid-cols-5 gap-1.5">
              {TEXT_COLORS.map((c) => (
                <button key={c} onClick={() => onTextStyle({ ...textStyle, fill: c })}
                  className={`h-8 rounded-lg border-2 transition-all hover:scale-105 ${textStyle.fill === c ? "ring-2 ring-offset-1 ring-violet-400 scale-105" : "border-white shadow-sm"}`}
                  style={{ background: c }} />
              ))}
              <label className="h-8 rounded-lg border-2 border-stone-200 overflow-hidden cursor-pointer hover:scale-105 transition-all relative">
                <input type="color" value={textStyle.fill} onChange={(e) => onTextStyle({ ...textStyle, fill: e.target.value })}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">+</div>
              </label>
            </div>
            {hasSelectedSticker && (
              <button onClick={onDeleteSticker}
                className="w-full py-2 rounded-xl text-sm font-medium text-rose-400 border border-rose-200 hover:bg-rose-50 transition-colors">
                Remove sticker
              </button>
            )}
          </div>
        )}

        {tab === "stickers" && (
          <div className="h-full">
            <StickerPanel onAdd={(s) => { onAddSticker(s); setMobileOpen(false); }} embedded />
          </div>
        )}

        {tab === "draw" && (
          <div className="p-3 flex flex-col gap-3">
            <div className="flex gap-2">
              <button onClick={onDoodleUndo} className="flex-1 h-9 rounded-xl border border-stone-200 text-stone-500 text-sm hover:bg-stone-50">↩ Undo</button>
              <button onClick={onDoodleRedo} className="flex-1 h-9 rounded-xl border border-stone-200 text-stone-500 text-sm hover:bg-stone-50">Redo ↪</button>
            </div>
            <div className="flex gap-1.5">
              {(["pen","eraser","fill"] as const).map((t) => (
                <button key={t} onClick={() => onDoodleTool(t)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${doodleTool === t ? "bg-amber-500 text-white border-amber-500" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>
                  {t === "pen" ? "✏️ Pen" : t === "eraser" ? "⬜ Erase" : "🪣 Fill"}
                </button>
              ))}
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Color</div>
            <div className="grid grid-cols-5 gap-1.5">
              {DRAW_COLORS.map((c) => (
                <button key={c} onClick={() => onDoodleColor(c)}
                  className={`h-8 rounded-lg border-2 transition-all hover:scale-105 ${doodleColor === c ? "ring-2 ring-offset-1 ring-amber-400 scale-105" : "border-white shadow-sm"}`}
                  style={{ background: c }} />
              ))}
              <label className="h-8 rounded-lg border-2 border-stone-200 overflow-hidden cursor-pointer hover:scale-105 transition-all relative">
                <input type="color" value={doodleColor} onChange={(e) => onDoodleColor(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">+</div>
              </label>
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Brush size</div>
            <div className="flex gap-2">
              {PEN_SIZES.map((s) => (
                <button key={s} onClick={() => onDoodleSize(s)}
                  className={`flex-1 h-10 rounded-xl border-2 flex items-center justify-center transition-all ${doodleSize === s ? "border-amber-500 bg-amber-50" : "border-stone-200 bg-white hover:bg-stone-50"}`}>
                  <span className="rounded-full" style={{ width: Math.min(s * 1.5, 20), height: Math.min(s * 1.5, 20), background: doodleColor, display: "block" }} />
                </button>
              ))}
            </div>
            <button onClick={onDoodleClear}
              className="w-full py-2 rounded-xl text-sm font-medium text-rose-400 border border-rose-200 hover:bg-rose-50 transition-colors">
              Clear drawing
            </button>
          </div>
        )}

        {tab === "settings" && (
          <div className="p-3 flex flex-col gap-3">
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium">Paper theme</div>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(THEMES).map(([id, t]) => (
                <button key={id} onClick={() => onThemeChange(id)}
                  className={`h-12 rounded-xl border-2 transition-all hover:scale-105 flex items-end p-1.5 ${theme === id ? "ring-2 ring-offset-1 ring-violet-400 scale-105 border-violet-300" : "border-white shadow-sm"}`}
                  style={{ background: t.bg }}>
                  <span className="text-[9px] text-stone-500 capitalize">{id}</span>
                </button>
              ))}
            </div>
            <div className="text-[10px] text-stone-400 uppercase tracking-widest font-medium mt-1">Visibility</div>
            <div className="flex flex-col gap-2">
              {(["isAnonymous","isPublic"] as const).map((key) => {
                const val = key === "isAnonymous" ? isAnonymous : isPublic;
                return (
                  <button key={key} onClick={() => onToggle(key)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${val ? "border-violet-300 bg-violet-50" : "border-stone-100 bg-white hover:bg-stone-50"}`}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${val ? "bg-violet-500 border-violet-500" : "border-stone-300"}`}>
                      {val && <span className="text-white text-xs">✓</span>}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-stone-700">{key === "isAnonymous" ? "Send anonymously" : "Make public"}</div>
                      <div className="text-xs text-stone-400">{key === "isAnonymous" ? "Your name won't be shown" : "Show in recent letters feed"}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden md:flex flex-col w-56 border-r border-stone-100 bg-white shrink-0 overflow-hidden">
        {panelContent}
      </div>
      <div className="md:hidden">
        <button onClick={() => setMobileOpen(v => !v)}
          className="fixed bottom-20 right-4 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-xl transition-all active:scale-90"
          style={{ background: mobileOpen ? "#7c3aed" : "white", color: mobileOpen ? "white" : "#7c3aed", border: "2px solid #7c3aed" }}>
          {mobileOpen ? "✕" : "🛠"}
        </button>
        <div className="fixed bottom-4 left-4 right-20 z-50 flex gap-2">
          <button onClick={onPreview} className="flex-1 py-3 rounded-full text-sm font-medium text-stone-600 border border-stone-200 bg-white shadow-md">Preview</button>
          <button onClick={onSend} disabled={sendLoading}
            className="flex-1 py-3 rounded-full text-sm font-medium text-white shadow-md bg-linear-to-r from-violet-500 to-indigo-500 disabled:opacity-50">
            {sendLoading ? "Sending…" : "Send ✦"}
          </button>
        </div>
        {mobileOpen && (
          <>
            <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setMobileOpen(false)} />
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl"
              style={{ maxHeight: "70dvh", display: "flex", flexDirection: "column" }}>
              <div className="w-10 h-1 bg-stone-200 rounded-full mx-auto mt-3 mb-1 shrink-0" />
              <div className="flex-1 overflow-hidden">{panelContent}</div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
