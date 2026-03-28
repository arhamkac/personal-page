"use client";
import { useState, useRef, useCallback } from "react";

type EnvSticker = { id: string; emoji: string; x: number; y: number; width: number };

const ENVELOPES = [
  { id: "classic",  label: "Classic",   bg: "#fdf8f0", flap: "#e8d9b5", body: "#f5edd8", border: "#d4b896" },
  { id: "rose",     label: "Rose",      bg: "#fff0f3", flap: "#ffc8d4", body: "#ffe4ea", border: "#f4a0b0" },
  { id: "lavender", label: "Lavender",  bg: "#f5f0ff", flap: "#d8c8f8", body: "#ede4ff", border: "#c4a8f0" },
  { id: "mint",     label: "Mint",      bg: "#f0faf4", flap: "#b8e8c8", body: "#d8f4e4", border: "#90d4a8" },
  { id: "sky",      label: "Sky",       bg: "#f0f8ff", flap: "#b8d8f8", body: "#d8eeff", border: "#90c0f0" },
  { id: "kraft",    label: "Kraft",     bg: "#f0e8d0", flap: "#c8a96e", body: "#e4d4a8", border: "#a07840" },
  { id: "dark",     label: "Midnight",  bg: "#1a1625", flap: "#3d3460", body: "#2a2040", border: "#6b5b95" },
  { id: "red",      label: "Passion",   bg: "#fff0f0", flap: "#ff8080", body: "#ffe0e0", border: "#ff6060" },
];

const STAMPS = [
  { id: "s1", emoji: "💌" }, { id: "s2", emoji: "🌹" }, { id: "s3", emoji: "⭐" },
  { id: "s4", emoji: "🦋" }, { id: "s5", emoji: "🌸" }, { id: "s6", emoji: "💎" },
  { id: "s7", emoji: "🔥" }, { id: "s8", emoji: "✨" }, { id: "s9", emoji: "🎀" },
  { id: "s10", emoji: "🌙" }, { id: "s11", emoji: "☀️" }, { id: "s12", emoji: "🍀" },
];

function EnvStickerEl({ sticker, onMove, onDelete }: {
  sticker: EnvSticker;
  onMove: (id: string, x: number, y: number) => void;
  onDelete: (id: string) => void;
}) {
  const dragging = useRef(false);
  const start    = useRef({ mx: 0, my: 0, bx: 0, by: 0 });
  const [sel, setSel] = useState(false);

  const onPD = useCallback((e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragging.current = true;
    start.current = { mx: e.clientX, my: e.clientY, bx: sticker.x, by: sticker.y };
    setSel(true);
  }, [sticker.x, sticker.y]);

  const onPM = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    onMove(sticker.id, start.current.bx + e.clientX - start.current.mx, start.current.by + e.clientY - start.current.my);
  }, [sticker.id, onMove]);

  const onPU = useCallback(() => { dragging.current = false; }, []);

  return (
    <div style={{ position: "absolute", left: sticker.x, top: sticker.y, width: sticker.width, height: sticker.width, zIndex: 10, cursor: "grab", userSelect: "none", touchAction: "none" }}
      onPointerDown={onPD} onPointerMove={onPM} onPointerUp={onPU}
      onClick={() => setSel(v => !v)}>
      <span style={{ fontSize: sticker.width * 0.8, lineHeight: 1, display: "block", textAlign: "center" }}>{sticker.emoji}</span>
      {sel && (
        <button style={{ position: "absolute", top: -8, right: -8, width: 16, height: 16, background: "#ef4444", color: "white", border: "none", borderRadius: "50%", fontSize: 9, cursor: "pointer", zIndex: 11, display: "flex", alignItems: "center", justifyContent: "center" }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onDelete(sticker.id); }}>✕</button>
      )}
    </div>
  );
}

type Props = {
  envelopeStyle: string; onEnvelopeStyle: (s: string) => void;
  stickers: EnvSticker[]; onStickersChange: (s: EnvSticker[]) => void;
  isAnonymous: boolean; isPublic: boolean;
  onToggle: (k: "isAnonymous" | "isPublic") => void;
  onBack: () => void; onSend: () => void;
  loading: boolean; error: string;
  recipientName: string; onRecipientName: (n: string) => void;
};

export default function EnvelopeStep({ envelopeStyle, onEnvelopeStyle, stickers, onStickersChange, isAnonymous, isPublic, onToggle, onBack, onSend, loading, error, recipientName, onRecipientName }: Props) {
  const env = ENVELOPES.find(e => e.id === envelopeStyle) ?? ENVELOPES[0];
  const isDark = envelopeStyle === "dark";

  const addStamp = (emoji: string) => {
    onStickersChange([...stickers, {
      id: `${emoji}-${Date.now()}`, emoji,
      x: 40 + Math.random() * 260, y: 40 + Math.random() * 140, width: 48,
    }]);
  };

  const moveSticker = useCallback((id: string, x: number, y: number) => {
    onStickersChange(stickers.map(s => s.id === id ? { ...s, x, y } : s));
  }, [stickers, onStickersChange]);

  const deleteSticker = useCallback((id: string) => {
    onStickersChange(stickers.filter(s => s.id !== id));
  }, [stickers, onStickersChange]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-6 min-h-[calc(100dvh-48px)] overflow-y-auto pb-24">
      {/* header */}
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-sm text-stone-400 hover:text-stone-700 transition-colors">← Edit letter</button>
        <h2 className="text-2xl text-stone-700 flex-1" style={{ fontFamily: "var(--font-handwritten), cursive" }}>
          Seal your envelope ✦
        </h2>
      </div>

      {/* envelope preview */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg select-none" style={{ background: env.bg, border: `2px solid ${env.border}`, minHeight: 240 }}>
        {/* envelope flap (triangle top) */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 100, overflow: "hidden", zIndex: 1, pointerEvents: "none" }}>
          <div style={{ width: 0, height: 0, borderLeft: "50vw solid transparent", borderRight: "50vw solid transparent", borderTop: `100px solid ${env.flap}`, maxWidth: "100%", margin: "0 auto" }} />
        </div>
        {/* envelope body lines */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, overflow: "hidden", zIndex: 1, pointerEvents: "none" }}>
          <div style={{ width: 0, height: 0, borderLeft: "50vw solid transparent", borderRight: "50vw solid transparent", borderBottom: `120px solid ${env.flap}`, maxWidth: "100%", margin: "0 auto", opacity: 0.5 }} />
        </div>

        {/* address area */}
        <div style={{ position: "relative", zIndex: 2, padding: "110px 24px 24px", minHeight: 240 }}>
          <div style={{ color: isDark ? "#c0b8e0" : "#888", fontSize: 13, fontFamily: "Caveat, cursive", lineHeight: 1.6 }}>
            <div style={{ opacity: 0.5, fontSize: 11, marginBottom: 4 }}>To:</div>
            <input
              value={recipientName}
              onChange={(e) => onRecipientName(e.target.value)}
              placeholder={isAnonymous ? "Someone special" : "Someone out there"}
              style={{
                background: "transparent", border: "none", borderBottom: `1px solid ${env.border}`,
                outline: "none", fontFamily: "Caveat, cursive", fontSize: 16,
                color: isDark ? "#c0b8e0" : "#555", paddingBottom: 4, marginBottom: 8,
                minWidth: 160, width: "60%", display: "block",
              }}
            />
          </div>
        </div>

        {/* stamp area top-right */}
        <div style={{ position: "absolute", top: 16, right: 16, zIndex: 3, width: 52, height: 64, border: `2px solid ${env.border}`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", background: env.bg, fontSize: 28 }}>
          {stickers.find(s => s.x > 260) ? stickers.find(s => s.x > 260)!.emoji : "📮"}
        </div>

        {/* draggable stickers */}
        {stickers.map(s => (
          <EnvStickerEl key={s.id} sticker={s} onMove={moveSticker} onDelete={deleteSticker} />
        ))}
      </div>

      {/* envelope style picker */}
      <div>
        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-medium mb-2">Envelope style</p>
        <div className="flex gap-2 flex-wrap">
          {ENVELOPES.map(e => (
            <button key={e.id} onClick={() => onEnvelopeStyle(e.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${envelopeStyle === e.id ? "ring-2 ring-violet-400 border-violet-300" : "border-stone-200 hover:border-stone-300"}`}
              style={{ background: e.bg, color: e.id === "dark" ? "#c0b8e0" : "#555" }}>
              {e.label}
            </button>
          ))}
        </div>
      </div>

      {/* stamps / stickers */}
      <div>
        <p className="text-[10px] text-stone-400 uppercase tracking-widest font-medium mb-2">Add stamps & stickers</p>
        <div className="flex gap-2 flex-wrap">
          {STAMPS.map(s => (
            <button key={s.id} onClick={() => addStamp(s.emoji)}
              className="text-2xl p-2 rounded-xl border border-stone-100 hover:bg-stone-50 hover:scale-110 active:scale-90 transition-all">
              {s.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* visibility */}
      <div className="flex gap-3">
        {(["isAnonymous","isPublic"] as const).map((key) => {
          const val = key === "isAnonymous" ? isAnonymous : isPublic;
          return (
            <button key={key} onClick={() => onToggle(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all ${val ? "bg-violet-600 text-white border-violet-600" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>
              <span className={`w-2 h-2 rounded-full ${val ? "bg-white" : "bg-stone-300"}`} />
              {key === "isAnonymous" ? "Anonymous" : "Public"}
            </button>
          );
        })}
      </div>

      {error && <p className="text-rose-400 text-sm text-center bg-rose-50 rounded-xl py-2 px-4">{error}</p>}

      {/* send */}
      <button onClick={onSend} disabled={loading}
        className="w-full py-3.5 rounded-full text-base font-medium text-white bg-linear-to-r from-violet-500 to-indigo-500 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg">
        {loading ? "Sending…" : "💌 Send Letter"}
      </button>
    </div>
  );
}
