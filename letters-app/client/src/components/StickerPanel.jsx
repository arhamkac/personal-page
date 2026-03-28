const STICKERS = [
  { id: "heart",    emoji: "❤️"  },
  { id: "star",     emoji: "⭐"  },
  { id: "flower",   emoji: "🌸"  },
  { id: "teddy",    emoji: "🧸"  },
  { id: "sparkle",  emoji: "✨"  },
  { id: "moon",     emoji: "🌙"  },
  { id: "rainbow",  emoji: "🌈"  },
  { id: "butterfly",emoji: "🦋"  },
  { id: "leaf",     emoji: "🍃"  },
  { id: "fire",     emoji: "🔥"  },
  { id: "cloud",    emoji: "☁️"  },
  { id: "sun",      emoji: "☀️"  },
];

export default function StickerPanel({ onAdd }) {
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-sm border border-stone-100 p-4 w-[72px]">
      <p className="text-[10px] font-medium text-stone-400 uppercase tracking-widest mb-3 text-center">
        Stickers
      </p>
      <div className="flex flex-col gap-2">
        {STICKERS.map((s) => (
          <button
            key={s.id}
            onClick={() => onAdd(s)}
            className="text-2xl hover:scale-125 transition-transform active:scale-95"
            title={s.id}
          >
            {s.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
