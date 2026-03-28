import { useState, useEffect } from "react";
import LetterCanvas from "../components/LetterCanvas";
import StickerPanel from "../components/StickerPanel";
import Toolbar from "../components/Toolbar";

const THEME_BG = {
  paper:  "#fdf6e3",
  pastel: "#fce4ec",
  mint:   "#e8f5e9",
  sky:    "#e3f2fd",
  dark:   "#1e1e2e",
};

export default function LettersPage() {
  const [content, setContent]       = useState("");
  const [stickers, setStickers]     = useState([]);
  const [theme, setTheme]           = useState("paper");
  const [font, setFont]             = useState("handwritten");
  const [isAnonymous, setAnonymous] = useState(false);
  const [isPublic, setPublic]       = useState(true);
  const [step, setStep]             = useState("write"); // write | preview | success
  const [publicLetters, setPublicLetters] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");

  useEffect(() => {
    fetchPublic();
  }, []);

  const fetchPublic = async () => {
    try {
      const res = await fetch("/api/letters/public");
      const data = await res.json();
      setPublicLetters(data);
    } catch {
      // silently fail — feed is optional
    }
  };

  const handleToolbarChange = (key, value) => {
    if (key === "theme")       setTheme(value);
    if (key === "font")        setFont(value);
    if (key === "isAnonymous") setAnonymous(value);
    if (key === "isPublic")    setPublic(value);
  };

  const addSticker = (s) => {
    setStickers((prev) => [
      ...prev,
      { ...s, id: `${s.id}-${Date.now()}`, x: 80 + Math.random() * 200, y: 80 + Math.random() * 200, width: 48, height: 48 },
    ]);
  };

  const handleSend = async () => {
    if (!content.trim()) { setError("Write something first ✦"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, stickers, theme, font, isAnonymous, isPublic }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStep("success");
      fetchPublic();
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setContent(""); setStickers([]); setTheme("paper");
    setFont("handwritten"); setAnonymous(false); setPublic(true);
    setStep("write"); setError("");
  };

  if (step === "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#faf8f5] px-4">
        <div className="fade-in text-center max-w-md">
          <div className="text-6xl mb-6">💌</div>
          <h2 className="text-3xl font-handwritten text-stone-700 mb-3">Letter sent.</h2>
          <p className="text-stone-400 text-sm mb-8">
            {isPublic ? "It's out there now, floating in the world." : "Saved quietly, just for you."}
          </p>
          <button
            onClick={reset}
            className="px-6 py-2.5 bg-stone-800 text-white rounded-full text-sm hover:bg-stone-700 transition-colors"
          >
            Write another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* header */}
      <header className="px-6 md:px-12 py-6 flex items-center justify-between border-b border-stone-100">
        <div>
          <h1 className="font-handwritten text-2xl text-stone-700 tracking-wide">Letters ✦</h1>
          <p className="text-xs text-stone-400 mt-0.5">write something real</p>
        </div>
        {step === "preview" && (
          <button
            onClick={() => setStep("write")}
            className="text-sm text-stone-400 hover:text-stone-700 transition-colors"
          >
            ← Edit
          </button>
        )}
      </header>

      <main className="px-4 md:px-12 py-8 max-w-6xl mx-auto">
        {step === "write" && (
          <div className="slide-up flex flex-col gap-6">
            {/* toolbar */}
            <Toolbar
              theme={theme} font={font}
              isAnonymous={isAnonymous} isPublic={isPublic}
              onChange={handleToolbarChange}
            />

            {/* canvas + sticker panel */}
            <div className="flex gap-4">
              <StickerPanel onAdd={addSticker} />

              <div className="flex-1 flex flex-col gap-4">
                {/* textarea synced with canvas */}
                <div className="relative" style={{ height: 480 }}>
                  <LetterCanvas
                    content={content}
                    stickers={stickers}
                    theme={theme}
                    font={font}
                    onStickersChange={setStickers}
                  />
                  {/* invisible textarea overlay for typing */}
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder=""
                    className="absolute inset-0 w-full h-full opacity-0 cursor-text resize-none p-8 pl-16 pt-10 z-10"
                    style={{ background: "transparent", outline: "none", border: "none" }}
                  />
                </div>

                {error && (
                  <p className="text-rose-400 text-sm text-center">{error}</p>
                )}

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => { if (content.trim()) setStep("preview"); else setError("Write something first ✦"); }}
                    className="px-5 py-2.5 border border-stone-300 text-stone-600 rounded-full text-sm hover:border-stone-500 transition-colors"
                  >
                    Preview
                  </button>
                  <button
                    onClick={handleSend}
                    disabled={loading}
                    className="px-6 py-2.5 bg-stone-800 text-white rounded-full text-sm hover:bg-stone-700 transition-colors disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Letter ✦"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "preview" && (
          <div className="slide-up flex flex-col gap-6 max-w-2xl mx-auto">
            <h2 className="font-handwritten text-xl text-stone-500">Preview</h2>
            <div style={{ height: 480 }}>
              <LetterCanvas
                content={content}
                stickers={stickers}
                theme={theme}
                font={font}
                onStickersChange={setStickers}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>{isAnonymous ? "Sending anonymously" : "Sending as you"}</span>
              <span>{isPublic ? "Public" : "Private"}</span>
            </div>
            {error && <p className="text-rose-400 text-sm text-center">{error}</p>}
            <button
              onClick={handleSend}
              disabled={loading}
              className="w-full py-3 bg-stone-800 text-white rounded-full text-sm hover:bg-stone-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Letter ✦"}
            </button>
          </div>
        )}

        {/* public feed */}
        {publicLetters.length > 0 && (
          <div className="mt-20">
            <h2 className="font-handwritten text-2xl text-stone-600 mb-6">Recent Letters</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {publicLetters.map((letter) => (
                <LetterCard key={letter._id} letter={letter} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const THEME_CARD_BG = {
  paper:  "#fdf6e3",
  pastel: "#fce4ec",
  mint:   "#e8f5e9",
  sky:    "#e3f2fd",
  dark:   "#1e1e2e",
};
const THEME_CARD_TEXT = {
  paper: "#4a3f35", pastel: "#5d3a4a", mint: "#2e4a35", sky: "#1a3a5c", dark: "#e0e0f0",
};
const FONT_MAP_CARD = {
  handwritten: "Caveat, cursive",
  serif: "Crimson Pro, serif",
  clean: "Inter, sans-serif",
};

function LetterCard({ letter }) {
  return (
    <div
      className="rounded-2xl p-5 shadow-sm border border-white/60 hover:shadow-md transition-shadow"
      style={{ background: THEME_CARD_BG[letter.theme] || "#fdf6e3" }}
    >
      <p
        className="text-sm leading-relaxed line-clamp-5"
        style={{
          fontFamily: FONT_MAP_CARD[letter.font] || "Caveat, cursive",
          fontSize: letter.font === "handwritten" ? "1.1rem" : "0.9rem",
          color: THEME_CARD_TEXT[letter.theme] || "#4a3f35",
        }}
      >
        {letter.content}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs opacity-40" style={{ color: THEME_CARD_TEXT[letter.theme] }}>
          {letter.isAnonymous ? "anonymous" : "someone"}
        </span>
        <span className="text-xs opacity-30" style={{ color: THEME_CARD_TEXT[letter.theme] }}>
          {new Date(letter.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
      </div>
      {letter.stickers?.length > 0 && (
        <div className="mt-2 flex gap-1 flex-wrap">
          {letter.stickers.map((s) => (
            <span key={s.id} className="text-lg">{s.emoji}</span>
          ))}
        </div>
      )}
    </div>
  );
}
