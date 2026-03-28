"use client";
import { useState } from "react";

export type Sticker = { id: string; emoji: string };

const CATEGORIES: { label: string; icon: string; stickers: Sticker[] }[] = [
  {
    label: "Feels", icon: "💭",
    stickers: [
      { id: "heartbeat",   emoji: "💓" }, { id: "sparkling",   emoji: "🤩" },
      { id: "sob",         emoji: "😭" }, { id: "pleading",    emoji: "🥺" },
      { id: "smirk",       emoji: "😏" }, { id: "skull",       emoji: "💀" },
      { id: "mindblown",   emoji: "🤯" }, { id: "shrug",       emoji: "🤷" },
      { id: "chef-kiss",   emoji: "🤌" }, { id: "clown",       emoji: "🤡" },
      { id: "ghost",       emoji: "👻" }, { id: "alien",       emoji: "👽" },
    ],
  },
  {
    label: "Love", icon: "💕",
    stickers: [
      { id: "heart",       emoji: "❤️" }, { id: "pink-heart",  emoji: "🩷" },
      { id: "sparkle-h",  emoji: "💖" }, { id: "kiss",        emoji: "💋" },
      { id: "ribbon",      emoji: "🎀" }, { id: "rose",        emoji: "🌹" },
      { id: "tulip",       emoji: "🌷" }, { id: "bouquet",     emoji: "💐" },
      { id: "ring",        emoji: "💍" }, { id: "love-letter", emoji: "💌" },
      { id: "cupid",       emoji: "💘" }, { id: "two-hearts",  emoji: "💕" },
    ],
  },
  {
    label: "Guys", icon: "🔥",
    stickers: [
      { id: "fire",        emoji: "🔥" }, { id: "skull2",      emoji: "💀" },
      { id: "lightning",   emoji: "⚡" }, { id: "fist",        emoji: "✊" },
      { id: "muscle",      emoji: "💪" }, { id: "sword",       emoji: "⚔️" },
      { id: "crown",       emoji: "👑" }, { id: "rocket",      emoji: "🚀" },
      { id: "controller",  emoji: "🎮" }, { id: "basketball",  emoji: "🏀" },
      { id: "football",    emoji: "⚽" }, { id: "trophy",      emoji: "🏆" },
      { id: "headphones",  emoji: "🎧" }, { id: "laptop",      emoji: "💻" },
      { id: "pizza",       emoji: "🍕" }, { id: "car",         emoji: "🚗" },
    ],
  },
  {
    label: "Nature", icon: "🌿",
    stickers: [
      { id: "leaf",        emoji: "🍃" }, { id: "flower",      emoji: "🌸" },
      { id: "sunflower",   emoji: "🌻" }, { id: "mushroom",    emoji: "🍄" },
      { id: "moon",        emoji: "🌙" }, { id: "sun",         emoji: "☀️" },
      { id: "rainbow",     emoji: "🌈" }, { id: "cloud",       emoji: "☁️" },
      { id: "snowflake",   emoji: "❄️" }, { id: "wave",        emoji: "🌊" },
      { id: "mountain",    emoji: "🏔️" }, { id: "cactus",      emoji: "🌵" },
    ],
  },
  {
    label: "Fun", icon: "🎉",
    stickers: [
      { id: "party",       emoji: "🎉" }, { id: "balloon",     emoji: "🎈" },
      { id: "sparkle",     emoji: "✨" }, { id: "star",        emoji: "⭐" },
      { id: "gem",         emoji: "💎" }, { id: "camera",      emoji: "📷" },
      { id: "music",       emoji: "🎵" }, { id: "coffee",      emoji: "☕" },
      { id: "book",        emoji: "📖" }, { id: "paint",       emoji: "🎨" },
      { id: "dice",        emoji: "🎲" }, { id: "compass",     emoji: "🧭" },
    ],
  },
  {
    label: "Cute", icon: "🧸",
    stickers: [
      { id: "teddy",       emoji: "🧸" }, { id: "butterfly",   emoji: "🦋" },
      { id: "cat",         emoji: "🐱" }, { id: "bunny",       emoji: "🐰" },
      { id: "panda",       emoji: "🐼" }, { id: "frog",        emoji: "🐸" },
      { id: "cherry",      emoji: "🍒" }, { id: "strawberry",  emoji: "🍓" },
      { id: "peach",       emoji: "🍑" }, { id: "lollipop",    emoji: "🍭" },
      { id: "icecream",    emoji: "🍦" }, { id: "cupcake",     emoji: "🧁" },
    ],
  },
];

export default function StickerPanel({ onAdd, mobile = false, embedded = false }: {
  onAdd: (s: Sticker) => void;
  mobile?: boolean;
  embedded?: boolean;
}) {
  const [activeTab, setActiveTab] = useState(0);

  // embedded inside SidePanel — full height, no outer wrapper
  if (embedded) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex overflow-x-auto border-b border-stone-100 shrink-0">
          {CATEGORIES.map((cat, i) => (
            <button key={cat.label} onClick={() => setActiveTab(i)}
              className={`shrink-0 flex flex-col items-center px-3 py-2 text-xs transition-all ${activeTab === i ? "border-b-2 border-violet-400 text-violet-600" : "text-stone-400 hover:text-stone-600"}`}>
              <span className="text-lg">{cat.icon}</span>
              <span className="text-[9px] mt-0.5">{cat.label}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1 p-2 overflow-y-auto flex-1">
          {CATEGORIES[activeTab].stickers.map((s) => (
            <button key={s.id} onClick={() => onAdd(s)}
              className="text-2xl p-2 rounded-xl hover:bg-violet-50 hover:scale-110 active:scale-90 transition-all"
              style={{ touchAction: "manipulation" }}>
              {s.emoji}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (mobile) {
    return (
      <div className="flex flex-col" style={{ background: "rgba(255,248,251,0.98)" }}>
        {/* tabs */}
        <div className="flex overflow-x-auto border-b border-pink-100 scrollbar-hide">
          {CATEGORIES.map((cat, i) => (
            <button key={cat.label} onClick={() => setActiveTab(i)}
              className={`shrink-0 flex flex-col items-center px-4 py-2 text-xs transition-all ${
                activeTab === i ? "border-b-2 border-pink-400 text-pink-500" : "text-stone-400"
              }`}>
              <span className="text-xl">{cat.icon}</span>
              <span className="text-[10px] mt-0.5">{cat.label}</span>
            </button>
          ))}
        </div>
        {/* stickers horizontal scroll */}
        <div className="flex gap-2 overflow-x-auto p-3 scrollbar-hide">
          {CATEGORIES[activeTab].stickers.map((s) => (
            <button key={s.id} onClick={() => onAdd(s)}
              className="shrink-0 text-3xl p-2 rounded-2xl hover:bg-pink-100/60 active:scale-90 transition-all"
              style={{ touchAction: "manipulation" }}>
              {s.emoji}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-2xl overflow-hidden border border-stone-100 shrink-0"
      style={{ width: 180, background: "linear-gradient(160deg, #fafafa 0%, #f8f4ff 100%)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
      <div className="px-3 pt-3 pb-1">
        <p className="text-[10px] font-semibold text-stone-400 tracking-widest uppercase">Stickers</p>
      </div>
      {/* tabs */}
      <div className="flex flex-wrap gap-1 px-2 pb-2 border-b border-stone-100">
        {CATEGORIES.map((cat, i) => (
          <button key={cat.label} onClick={() => setActiveTab(i)} title={cat.label}
            className={`text-base px-1.5 py-0.5 rounded-lg transition-all ${
              activeTab === i ? "bg-white shadow-sm scale-110" : "hover:bg-stone-50"
            }`}>
            {cat.icon}
          </button>
        ))}
      </div>
      {/* grid */}
      <div className="grid grid-cols-4 gap-0.5 p-2 overflow-y-auto" style={{ maxHeight: 280 }}>
        {CATEGORIES[activeTab].stickers.map((s) => (
          <button key={s.id} onClick={() => onAdd(s)}
            className="text-2xl p-1.5 rounded-xl hover:bg-stone-100 hover:scale-110 active:scale-90 transition-all"
            title={s.id} style={{ touchAction: "manipulation" }}>
            {s.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
