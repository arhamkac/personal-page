import { useRef, useEffect, useState } from "react";
import { Stage, Layer, Text, Transformer } from "react-konva";

const THEME_STYLES = {
  paper:  { bg: "#fdf6e3", lines: "#e8d9b5", text: "#4a3f35" },
  pastel: { bg: "#fce4ec", lines: "#f8bbd0", text: "#5d3a4a" },
  mint:   { bg: "#e8f5e9", lines: "#c8e6c9", text: "#2e4a35" },
  sky:    { bg: "#e3f2fd", lines: "#bbdefb", text: "#1a3a5c" },
  dark:   { bg: "#1e1e2e", lines: "#2e2e4e", text: "#e0e0f0" },
};

const FONT_MAP = {
  handwritten: "Caveat",
  serif:       "Crimson Pro",
  clean:       "Inter",
};

// Emoji sticker rendered as a Konva Text node
function EmojiSticker({ sticker, isSelected, onSelect, onChange }) {
  const nodeRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && nodeRef.current) {
      trRef.current.nodes([nodeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={nodeRef}
        text={sticker.emoji}
        x={sticker.x}
        y={sticker.y}
        fontSize={sticker.width}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => onChange({ x: e.target.x(), y: e.target.y() })}
        onTransformEnd={() => {
          const node = nodeRef.current;
          onChange({
            x: node.x(),
            y: node.y(),
            width: Math.max(20, node.fontSize() * node.scaleX()),
          });
          node.scaleX(1);
          node.scaleY(1);
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={["top-left", "top-right", "bottom-left", "bottom-right"]}
          boundBoxFunc={(_, newBox) => ({
            ...newBox,
            width: Math.max(20, newBox.width),
            height: Math.max(20, newBox.height),
          })}
        />
      )}
    </>
  );
}

export default function LetterCanvas({ content, stickers, theme, font, onStickersChange }) {
  const containerRef = useRef();
  const [size, setSize] = useState({ w: 600, h: 500 });
  const [selectedId, setSelectedId] = useState(null);
  const styles = THEME_STYLES[theme] || THEME_STYLES.paper;
  const fontFamily = FONT_MAP[font] || "Caveat";

  // Responsive canvas size
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setSize({
          w: containerRef.current.offsetWidth,
          h: containerRef.current.offsetHeight,
        });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const handleStageClick = (e) => {
    if (e.target === e.target.getStage()) setSelectedId(null);
  };

  const updateSticker = (id, changes) => {
    onStickersChange(stickers.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  };

  // Draw ruled lines
  const lines = [];
  const lineSpacing = 36;
  const startY = 60;
  for (let y = startY; y < size.h - 20; y += lineSpacing) {
    lines.push(
      <line
        key={y}
        x1={0} y1={y} x2={size.w} y2={y}
        stroke={styles.lines}
        strokeWidth={1}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg"
      style={{ background: styles.bg }}
    >
      {/* ruled lines via SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {lines}
        {/* left margin line */}
        <line x1={48} y1={0} x2={48} y2={size.h} stroke="#f0a0a0" strokeWidth={1} opacity={0.4} />
      </svg>

      {/* letter text */}
      <div
        className="absolute inset-0 p-8 pl-16 pt-10 overflow-hidden pointer-events-none"
        style={{
          fontFamily: fontFamily,
          fontSize: font === "handwritten" ? "1.4rem" : "1.1rem",
          lineHeight: `${lineSpacing}px`,
          color: styles.text,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {content || (
          <span style={{ opacity: 0.3 }}>
            Dear someone,{"\n\n"}Start writing your letter...
          </span>
        )}
      </div>

      {/* Konva layer for stickers only */}
      <Stage
        width={size.w}
        height={size.h}
        className="absolute inset-0"
        onMouseDown={handleStageClick}
        onTouchStart={handleStageClick}
      >
        <Layer>
          {stickers.map((s) => (
            <EmojiSticker
              key={s.id}
              sticker={s}
              isSelected={selectedId === s.id}
              onSelect={() => setSelectedId(s.id)}
              onChange={(changes) => updateSticker(s.id, changes)}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}
