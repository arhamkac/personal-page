"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { THEMES } from "./LetterCanvas";
import type { StickerBlock, CanvasHandle } from "./LetterCanvas";
import SidePanel from "./SidePanel";
import EnvelopeStep from "./EnvelopeStep";

const LetterCanvas = dynamic(() => import("./LetterCanvas"), { ssr: false });

type TextStyle = { fontSize: number; fontFamily: string; fill: string; fontStyle: string };
type EnvelopeSticker = { id: string; emoji: string; x: number; y: number; width: number };
type SavedLetter = {
  _id: string; content: string; stickers: StickerBlock[]; theme: string;
  isAnonymous: boolean; createdAt: string; textStyle: TextStyle;
  envelopeStyle: string; envStickers: EnvelopeSticker[]; recipientName: string;
  paddingLeft: number;
};

const ENVELOPES: Record<string, { bg: string; flap: string; border: string; text: string }> = {
  classic:  { bg: "#fdf8f0", flap: "#e8d9b5", border: "#d4b896", text: "#7a6a55" },
  rose:     { bg: "#fff0f3", flap: "#ffc8d4", border: "#f4a0b0", text: "#a05060" },
  lavender: { bg: "#f5f0ff", flap: "#d8c8f8", border: "#c4a8f0", text: "#6040a0" },
  mint:     { bg: "#f0faf4", flap: "#b8e8c8", border: "#90d4a8", text: "#306050" },
  sky:      { bg: "#f0f8ff", flap: "#b8d8f8", border: "#90c0f0", text: "#305080" },
  kraft:    { bg: "#f0e8d0", flap: "#c8a96e", border: "#a07840", text: "#6a5030" },
  dark:     { bg: "#1a1625", flap: "#3d3460", border: "#6b5b95", text: "#c0b8e0" },
  red:      { bg: "#fff0f0", flap: "#ff8080", border: "#ff6060", text: "#a03030" },
};

const DEFAULT_STYLE: TextStyle = { fontSize: 22, fontFamily: "Caveat, cursive", fill: "#3a3028", fontStyle: "normal" };

export default function LettersPage() {
  const [content,       setContent]      = useState("");
  const [textStyle,     setTextStyle]    = useState<TextStyle>(DEFAULT_STYLE);
  const [stickers,      setStickers]     = useState<StickerBlock[]>([]);
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);
  const [paddingLeft,   setPaddingLeft]  = useState(56);
  const [theme,         setTheme]        = useState("paper");
  const [isAnonymous,   setAnonymous]    = useState(false);
  const [isPublic,      setPublic]       = useState(true);
  const [step,          setStep]         = useState<"write"|"envelope"|"success">("write");
  const [envelopeStyle, setEnvelopeStyle] = useState("classic");
  const [envStickers,   setEnvStickers]  = useState<EnvelopeSticker[]>([]);
  const [recipientName, setRecipientName] = useState("");
  const [publicLetters, setPublicLetters] = useState<SavedLetter[]>([]);
  const [loading,       setLoading]      = useState(false);
  const [error,         setError]        = useState("");
  const [tab,           setTab]          = useState<"write"|"read">("write");
  const [openLetter, setOpenLetter] = useState<SavedLetter | null>(null);
  const [doodleEnabled, setDoodleEnabled] = useState(false);
  const [doodleTool,    setDoodleTool]   = useState<"pen"|"eraser"|"fill">("pen");
  const [doodleColor,   setDoodleColor]  = useState("#1a1a1a");
  const [doodleSize,    setDoodleSize]   = useState(4);
  const canvasRef = useRef<CanvasHandle>(null);

  const fetchPublic = useCallback(async () => {
    try { const r = await fetch("/api/letters"); const d = await r.json(); if (Array.isArray(d)) setPublicLetters(d); } catch {}
  }, []);
  useEffect(() => { fetchPublic(); }, [fetchPublic]);

  // keyboard shortcuts
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (doodleEnabled) {
        if (mod && e.key === "z" && !e.shiftKey) { e.preventDefault(); canvasRef.current?.undoDoodle(); }
        if (mod && (e.key === "y" || (e.key === "z" && e.shiftKey))) { e.preventDefault(); canvasRef.current?.redoDoodle(); }
      }
      if ((e.key === "Delete" || e.key === "Backspace") && selectedSticker && !doodleEnabled) {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "TEXTAREA" || tag === "INPUT") return;
        e.preventDefault();
        setStickers(s => s.filter(b => b.id !== selectedSticker));
        setSelectedSticker(null);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [doodleEnabled, selectedSticker]);

  const addSticker = (s: { id: string; emoji: string }) => {
    const b: StickerBlock = {
      kind: "sticker", id: `${s.id}-${Date.now()}`, emoji: s.emoji,
      x: 80 + Math.random() * 220, y: 80 + Math.random() * 200, width: 60,
    };
    setStickers(prev => [...prev, b]);
    setSelectedSticker(b.id);
  };

  const handleSend = async () => {
    if (!content.trim()) { setError("Write something first ✦"); return; }
    setError(""); setLoading(true);
    try {
      const r = await fetch("/api/letters", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, stickers, textStyle, theme, isAnonymous, isPublic, envelopeStyle, envStickers, recipientName, paddingLeft }),
      });
      if (!r.ok) throw new Error();
      setStep("success"); fetchPublic();
    } catch { setError("Something went wrong. Try again."); }
    finally { setLoading(false); }
  };

  const reset = () => {
    setContent(""); setStickers([]); setTextStyle(DEFAULT_STYLE);
    setTheme("paper"); setAnonymous(false); setPublic(true);
    setSelectedSticker(null); setDoodleEnabled(false);
    setStep("write"); setError("");
    setEnvelopeStyle("classic"); setEnvStickers([]); setRecipientName("");
  };

  const canvasProps = {
    content, onContentChange: setContent,
    textStyle, stickers,
    onStickerChange: (id: string, c: Partial<StickerBlock>) =>
      setStickers(prev => prev.map(b => b.id === id ? { ...b, ...c } : b)),
    onDeleteSticker: (id: string) => setStickers(prev => prev.filter(b => b.id !== id)),
    selectedStickerId: doodleEnabled ? null : selectedSticker,
    onSelectSticker: (id: string | null) => { if (!doodleEnabled) setSelectedSticker(id); },
    theme, doodleEnabled, doodleColor, doodleSize, doodleTool, paddingLeft,
  };

  if (step === "success") return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-br from-violet-50 via-white to-indigo-50">
      <div className="text-center max-w-sm">
        <div className="text-7xl mb-5">💌</div>
        <h2 className="text-4xl text-violet-600 mb-3" style={{ fontFamily: "var(--font-handwritten), cursive" }}>Letter sent ✦</h2>
        <p className="text-stone-400 text-sm mb-8">{isPublic ? "Floating out there, waiting to be found." : "Saved quietly, just for you."}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="px-6 py-2.5 rounded-full text-sm font-medium text-white bg-linear-to-r from-violet-500 to-indigo-500 hover:opacity-90 transition-all">Write another</button>
          <Link href="/" className="px-6 py-2.5 rounded-full text-sm font-medium text-violet-500 border border-violet-200 bg-white hover:bg-violet-50 transition-colors">Back home</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="h-12 px-4 flex items-center justify-between sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-stone-100">
        <h1 className="text-xl text-stone-700" style={{ fontFamily: "var(--font-handwritten), cursive" }}>Letters ✦</h1>
        <div className="flex items-center gap-3">
          <div className="flex rounded-full border border-stone-200 overflow-hidden text-xs">
            <button onClick={() => setTab("write")} className={`px-4 py-1 transition-colors ${tab === "write" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}>Write</button>
            <button onClick={() => setTab("read")} className={`px-4 py-1 transition-colors ${tab === "read" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}>Read</button>
          </div>
          <Link href="/" className="text-xs text-stone-400 hover:text-stone-600 uppercase tracking-widest">← Home</Link>
        </div>
      </header>

      {tab === "read" && (
        <div className="px-4 md:px-8 py-8 max-w-5xl mx-auto">
          <h2 className="text-2xl text-stone-600 mb-5" style={{ fontFamily: "var(--font-handwritten), cursive" }}>Letters from the world ✦</h2>
          {publicLetters.length === 0 ? (
            <p className="text-stone-400 text-sm">No letters yet. Be the first to write one.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {publicLetters.map((l) => (
                <EnvelopeCard key={l._id} letter={l} onClick={() => setOpenLetter(l)} />
              ))}
            </div>
          )}
          {openLetter && <LetterModal letter={openLetter} onClose={() => setOpenLetter(null)} />}
        </div>
      )}

      {tab === "write" && step === "write" && (
        <div className="flex h-[calc(100dvh-48px)]">
          <SidePanel
            theme={theme} isAnonymous={isAnonymous} isPublic={isPublic}
            onThemeChange={setTheme}
            onToggle={(k) => k === "isAnonymous" ? setAnonymous(v => !v) : setPublic(v => !v)}
            textStyle={textStyle} onTextStyle={setTextStyle}
            paddingLeft={paddingLeft} onPaddingLeft={setPaddingLeft}
            hasSelectedSticker={!!selectedSticker && !doodleEnabled}
            onDeleteSticker={() => { setStickers(s => s.filter(b => b.id !== selectedSticker)); setSelectedSticker(null); }}
            doodleEnabled={doodleEnabled} doodleTool={doodleTool}
            doodleColor={doodleColor} doodleSize={doodleSize}
            onDoodleToggle={() => { setDoodleEnabled(v => !v); setSelectedSticker(null); }}
            onDoodleTool={setDoodleTool} onDoodleColor={setDoodleColor} onDoodleSize={setDoodleSize}
            onDoodleClear={() => canvasRef.current?.clearDoodle()}
            onDoodleUndo={() => canvasRef.current?.undoDoodle()}
            onDoodleRedo={() => canvasRef.current?.redoDoodle()}
            onAddSticker={addSticker}
            onPreview={() => { if (content.trim()) setStep("envelope"); else setError("Write something first ✦"); }}
            onSend={handleSend} sendLoading={loading}
          />

          <div className="flex-1 flex flex-col min-w-0 p-2 md:p-4 gap-2">
            <div className="relative flex-1 min-h-0 overflow-y-auto rounded-2xl">
              <LetterCanvas ref={canvasRef} {...canvasProps} />
              {doodleEnabled && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-medium bg-amber-500 text-white shadow-md pointer-events-none z-20">
                  ✏️ Drawing mode — tap Write tab to go back
                </div>
              )}
            </div>
            {error && <p className="text-rose-400 text-sm text-center bg-rose-50 rounded-xl py-2 px-4">{error}</p>}
            <div className="hidden md:flex gap-2 justify-end">
              <button onClick={() => { if (content.trim()) setStep("envelope"); else setError("Write something first ✦"); }}
                className="px-4 py-2 rounded-full text-sm font-medium text-stone-600 border border-stone-200 bg-white hover:bg-stone-50 transition-colors">
                Next: Envelope →
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === "write" && step === "envelope" && (
        <EnvelopeStep
          envelopeStyle={envelopeStyle} onEnvelopeStyle={setEnvelopeStyle}
          stickers={envStickers} onStickersChange={setEnvStickers}
          isAnonymous={isAnonymous} isPublic={isPublic}
          onToggle={(k) => k === "isAnonymous" ? setAnonymous(v => !v) : setPublic(v => !v)}
          onBack={() => setStep("write")}
          recipientName={recipientName} onRecipientName={setRecipientName}
          onSend={handleSend} loading={loading} error={error}
        />
      )}


    </div>
  );
}

function EnvelopeCard({ letter, onClick }: { letter: SavedLetter; onClick: () => void }) {
  const env = ENVELOPES[letter.envelopeStyle] ?? ENVELOPES.classic;
  const stamp = letter.envStickers?.[0]?.emoji ?? "📮";
  return (
    <button
      onClick={onClick}
      className="group relative w-full text-left rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none"
      style={{ background: env.bg, border: `2px solid ${env.border}`, minHeight: 160 }}
    >
      {/* flap triangle */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: 70 }}>
        <div style={{
          width: 0, height: 0, margin: "0 auto",
          borderLeft: "300px solid transparent",
          borderRight: "300px solid transparent",
          borderTop: `70px solid ${env.flap}`,
        }} />
      </div>
      {/* bottom fold */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: 50 }}>
        <div style={{
          width: 0, height: 0, margin: "0 auto",
          borderLeft: "300px solid transparent",
          borderRight: "300px solid transparent",
          borderBottom: `50px solid ${env.flap}`,
          opacity: 0.4,
        }} />
      </div>
      {/* stamp */}
      <div className="absolute top-3 right-3 z-10 w-10 h-12 flex items-center justify-center rounded text-xl"
        style={{ border: `1.5px solid ${env.border}`, background: env.bg }}>
        {stamp}
      </div>
      {/* stickers on envelope */}
      {letter.envStickers?.slice(1, 4).map((s) => (
        <span key={s.id} className="absolute pointer-events-none" style={{ left: s.x * 0.55, top: s.y * 0.55, fontSize: s.width * 0.5 }}>{s.emoji}</span>
      ))}
      {/* address */}
      <div className="relative z-10 px-5 pt-16 pb-10">
        <p className="text-xs mb-0.5" style={{ color: env.text, opacity: 0.5, fontFamily: "Caveat, cursive" }}>To:</p>
        <p className="text-base" style={{ color: env.text, fontFamily: "Caveat, cursive", borderBottom: `1px solid ${env.border}`, paddingBottom: 2 }}>
          {letter.recipientName || (letter.isAnonymous ? "Someone special" : "Someone out there")}
        </p>
      </div>
      {/* hover hint */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: `${env.flap}33` }}>
        <span className="text-xs uppercase tracking-widest px-3 py-1.5 rounded-full" style={{ background: env.bg, color: env.text, border: `1px solid ${env.border}` }}>open ✦</span>
      </div>
      {/* date */}
      <div className="absolute bottom-3 left-5 text-[10px] opacity-30" style={{ color: env.text }}>
        {new Date(letter.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
      </div>
    </button>
  );
}

const LINE_H = 36;

function LetterModal({ letter, onClose }: { letter: SavedLetter; onClose: () => void }) {
  const env = ENVELOPES[letter.envelopeStyle] ?? ENVELOPES.classic;
  const theme = THEMES[letter.theme] ?? THEMES.paper;
  const pl = letter.paddingLeft ?? 56;
  const ts = letter.textStyle ?? { fontSize: 22, fontFamily: "Caveat, cursive", fill: theme.text, fontStyle: "normal" };
  const isBold   = ts.fontStyle?.includes("bold");
  const isItalic = ts.fontStyle?.includes("italic");

  // estimate paper height from content
  const lineCount = Math.max(14, (letter.content.match(/\n/g)?.length ?? 0) + Math.ceil(letter.content.length / 38) + 2);
  const paperH = Math.max(520, lineCount * LINE_H + 80);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  // build SVG lines
  const lines: React.ReactNode[] = [];
  for (let y = LINE_H; y < paperH; y += LINE_H)
    lines.push(<line key={y} x1={0} y1={y} x2={9999} y2={y} stroke={theme.lines} strokeWidth={1} />);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}>
      <div className="relative w-full max-w-lg max-h-[90dvh] flex flex-col rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ border: `2px solid ${env.border}` }}>

        {/* envelope flap header */}
        <div className="relative shrink-0 overflow-hidden" style={{ height: 56, background: env.flap }}>
          <div style={{
            position: "absolute", bottom: -28, left: "50%", transform: "translateX(-50%)",
            width: 0, height: 0,
            borderLeft: "500px solid transparent",
            borderRight: "500px solid transparent",
            borderTop: `56px solid ${env.flap}`,
          }} />
          <div className="absolute top-3 left-4 text-xs uppercase tracking-widest opacity-60" style={{ color: env.text, fontFamily: "Caveat, cursive", fontSize: 14 }}>
            To: {letter.recipientName || (letter.isAnonymous ? "someone special" : "someone")}
          </div>
          <button onClick={onClose} className="absolute top-2.5 right-4 text-lg opacity-50 hover:opacity-100 transition-opacity" style={{ color: env.text }}>✕</button>
        </div>

        {/* letter paper — exact replica of LetterCanvas */}
        <div className="flex-1 overflow-y-auto" style={{ background: theme.bg }}>
          <div className="relative w-full" style={{ minHeight: paperH }}>
            {/* ruled lines + margin */}
            <svg className="absolute inset-0 w-full pointer-events-none" style={{ height: paperH, zIndex: 1 }}>
              {lines}
              <line x1={pl - 8} y1={0} x2={pl - 8} y2={paperH} stroke={theme.margin} strokeWidth={1.5} opacity={0.5} />
            </svg>
            {/* dog-ear corner */}
            <div className="absolute top-0 right-0 w-7 h-7 pointer-events-none"
              style={{ zIndex: 2, background: `linear-gradient(225deg, ${theme.lines} 50%, transparent 50%)`, opacity: 0.6 }} />
            {/* text — read-only, same styles as textarea */}
            <div style={{
              position: "relative", zIndex: 3,
              padding: `${LINE_H * 0.25}px 20px 40px ${pl}px`,
              fontFamily: ts.fontFamily, fontSize: ts.fontSize,
              color: ts.fill,
              fontWeight: isBold ? "bold" : "normal",
              fontStyle: isItalic ? "italic" : "normal",
              lineHeight: `${LINE_H}px`,
              whiteSpace: "pre-wrap", wordBreak: "break-word",
              minHeight: paperH,
            }}>
              {letter.content}
            </div>
            {/* stickers at exact positions */}
            {letter.stickers?.map(s => (
              <div key={s.id} style={{ position: "absolute", left: s.x, top: s.y, width: s.width, height: s.width, zIndex: 10, pointerEvents: "none" }}>
                <span style={{ fontSize: s.width * 0.8, lineHeight: 1, display: "block", textAlign: "center" }}>{s.emoji}</span>
              </div>
            ))}
          </div>
        </div>

        {/* footer */}
        <div className="shrink-0 px-6 py-3 flex justify-between items-center"
          style={{ background: env.bg, borderTop: `1px solid ${env.border}` }}>
          <span className="text-xs opacity-40" style={{ color: env.text }}>
            {new Date(letter.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <button onClick={onClose} className="text-xs px-4 py-1.5 rounded-full transition-colors"
            style={{ border: `1px solid ${env.border}`, color: env.text, background: env.bg }}>
            close
          </button>
        </div>
      </div>
    </div>
  );
}
