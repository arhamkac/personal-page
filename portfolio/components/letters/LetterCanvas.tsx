"use client";
import { useRef, useEffect, useState, forwardRef, useImperativeHandle, useCallback } from "react";
import DoodleCanvas, { type DoodleRef } from "./DoodleCanvas";

export type StickerBlock = {
  kind: "sticker"; id: string; emoji: string;
  x: number; y: number; width: number;
};
export type TextBlock = {
  kind: "text"; id: string; text: string;
  fontSize: number; fontFamily: string; fill: string; fontStyle: string;
  x: number; y: number; width: number;
};
export type Block = TextBlock | StickerBlock;
export type CanvasHandle = {
  getDoodleDataURL: () => string;
  clearDoodle: () => void;
  undoDoodle: () => void;
  redoDoodle: () => void;
};

export const THEMES: Record<string, { bg: string; lines: string; margin: string; text: string }> = {
  paper:    { bg: "#fdf8f0", lines: "#e8d9b5", margin: "#f4a0a0", text: "#3a3028" },
  rose:     { bg: "#fff0f3", lines: "#ffc8d4", margin: "#ffaab8", text: "#5a2030" },
  lavender: { bg: "#f5f0ff", lines: "#d8c8f8", margin: "#c4a8f0", text: "#3a2860" },
  mint:     { bg: "#f0faf4", lines: "#b8e8c8", margin: "#90d4a8", text: "#1a3828" },
  sky:      { bg: "#f0f8ff", lines: "#b8d8f8", margin: "#90c0f0", text: "#1a3050" },
  peach:    { bg: "#fff8f0", lines: "#f8d8b8", margin: "#f0b890", text: "#4a2810" },
  cream:    { bg: "#faf6ee", lines: "#e0d0b0", margin: "#d0b888", text: "#3a3020" },
  dark:     { bg: "#1a1625", lines: "#2e2845", margin: "#6b5b95", text: "#e0d8f8" },
  kraft:    { bg: "#f0e8d0", lines: "#c8a96e", margin: "#a07840", text: "#3a2810" },
};

const LINE_H = 36;

function StickerEl({ block, isSelected, disabled, onSelect, onChange, onDeselect }: {
  block: StickerBlock; isSelected: boolean; disabled: boolean;
  onSelect: () => void; onChange: (c: Partial<StickerBlock> & { _delete?: boolean }) => void;
  onDeselect: () => void;
}) {
  const dragging  = useRef(false);
  const startPos  = useRef({ mx: 0, my: 0, bx: 0, by: 0 });
  const resizing  = useRef(false);
  const startSize = useRef({ mx: 0, my: 0, w: 0 });

  const onPDMove = useCallback((e: React.PointerEvent) => {
    if (disabled) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragging.current = true;
    startPos.current = { mx: e.clientX, my: e.clientY, bx: block.x, by: block.y };
    onSelect();
  }, [disabled, block.x, block.y, onSelect]);

  const onPMMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    onChange({ x: startPos.current.bx + e.clientX - startPos.current.mx, y: startPos.current.by + e.clientY - startPos.current.my });
  }, [onChange]);

  const onPUMove = useCallback(() => { dragging.current = false; }, []);

  const onPDResize = useCallback((e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    resizing.current = true;
    startSize.current = { mx: e.clientX, my: e.clientY, w: block.width };
  }, [block.width]);

  const onPMResize = useCallback((e: React.PointerEvent) => {
    if (!resizing.current) return;
    const d = (e.clientX - startSize.current.mx + e.clientY - startSize.current.my) / 2;
    onChange({ width: Math.max(24, startSize.current.w + d) });
  }, [onChange]);

  const onPUResize = useCallback(() => { resizing.current = false; }, []);

  return (
    <div style={{ position: "absolute", left: block.x, top: block.y, width: block.width, height: block.width, zIndex: 20, cursor: disabled ? "default" : "grab", userSelect: "none", touchAction: "none" }}
      onPointerDown={onPDMove} onPointerMove={onPMMove} onPointerUp={onPUMove}>
      <span style={{ fontSize: block.width * 0.8, lineHeight: 1, display: "block", textAlign: "center" }}>{block.emoji}</span>
      {isSelected && !disabled && <>
        <div style={{ position: "absolute", inset: -3, border: "2px dashed #7c3aed", borderRadius: 8, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: -6, bottom: -6, width: 14, height: 14, background: "#7c3aed", borderRadius: "50%", cursor: "se-resize", zIndex: 21, touchAction: "none" }}
          onPointerDown={onPDResize} onPointerMove={onPMResize} onPointerUp={onPUResize} />
        <button style={{ position: "absolute", top: -10, right: -10, width: 18, height: 18, background: "#ef4444", color: "white", border: "none", borderRadius: "50%", fontSize: 10, cursor: "pointer", zIndex: 21, display: "flex", alignItems: "center", justifyContent: "center" }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onDeselect(); onChange({ _delete: true }); }}>✕</button>
      </>}
    </div>
  );
}

type Props = {
  content: string; onContentChange: (v: string) => void;
  textStyle: { fontSize: number; fontFamily: string; fill: string; fontStyle: string };
  stickers: StickerBlock[]; onStickerChange: (id: string, c: Partial<StickerBlock>) => void;
  onDeleteSticker: (id: string) => void;
  selectedStickerId: string | null; onSelectSticker: (id: string | null) => void;
  theme: string; doodleEnabled: boolean;
  doodleColor: string; doodleSize: number; doodleTool: "pen" | "eraser" | "fill";
  paddingLeft: number;
};

const LetterCanvas = forwardRef<CanvasHandle, Props>(function LetterCanvas(props, ref) {
  const { content, onContentChange, textStyle, stickers, onStickerChange, onDeleteSticker,
    selectedStickerId, onSelectSticker, theme, doodleEnabled, doodleColor, doodleSize, doodleTool, paddingLeft } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef  = useRef<HTMLTextAreaElement>(null);
  const doodleRef    = useRef<DoodleRef>(null);
  const [size, setSize] = useState({ w: 600, h: 520 });
  const styles = THEMES[theme] ?? THEMES.paper;

  useImperativeHandle(ref, () => ({
    getDoodleDataURL: () => doodleRef.current?.getDataURL() ?? "",
    clearDoodle: () => doodleRef.current?.clear(),
    undoDoodle:  () => doodleRef.current?.undo(),
    redoDoodle:  () => doodleRef.current?.redo(),
  }), []);

  useEffect(() => {
    const update = () => { if (containerRef.current) setSize({ w: containerRef.current.offsetWidth, h: containerRef.current.offsetHeight }); };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => { if (!doodleEnabled) textareaRef.current?.focus(); }, [doodleEnabled]);

  // remove fixed height from container so it can grow
  useEffect(() => {
    if (containerRef.current) containerRef.current.style.height = "auto";
  }, []);
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    // temporarily shrink to measure
    ta.style.height = "auto";
    const scrollH = ta.scrollHeight;
    const minH = 520;
    const newH = Math.max(minH, scrollH + 40);
    ta.style.height = `${newH}px`;
    if (containerRef.current) containerRef.current.style.height = `${newH}px`;
    setSize(s => ({ ...s, h: newH }));
  }, [content, textStyle.fontSize]);

  const lines: React.ReactNode[] = [];
  for (let y = LINE_H; y < size.h; y += LINE_H)
    lines.push(<line key={y} x1={0} y1={y} x2={size.w} y2={y} stroke={styles.lines} strokeWidth={1} />);

  const isBold = textStyle.fontStyle.includes("bold");
  const isItalic = textStyle.fontStyle.includes("italic");

  return (
    <div ref={containerRef} className="relative w-full rounded-2xl"
      style={{ background: styles.bg, boxShadow: "0 4px 32px rgba(0,0,0,0.10)", minHeight: 520 }}
      onClick={() => { if (!doodleEnabled) { onSelectSticker(null); textareaRef.current?.focus(); } }}>

      <svg className="absolute inset-0 w-full pointer-events-none" style={{ zIndex: 1, height: size.h }}>
        {lines}
        <line x1={paddingLeft - 8} y1={0} x2={paddingLeft - 8} y2={size.h} stroke={styles.margin} strokeWidth={1.5} opacity={0.5} />
      </svg>

      <div className="absolute top-0 right-0 w-7 h-7 pointer-events-none"
        style={{ zIndex: 2, background: `linear-gradient(225deg, ${styles.lines} 50%, transparent 50%)`, opacity: 0.6 }} />

      <textarea ref={textareaRef} value={content} onChange={(e) => onContentChange(e.target.value)}
        placeholder={"Dear someone,\n\nStart writing here..."}
        tabIndex={doodleEnabled ? -1 : 0}
        style={{ display: "block", position: "relative", zIndex: 10, pointerEvents: doodleEnabled ? "none" : "all",
          width: "100%", minHeight: 520, background: "transparent", border: "none", outline: "none", resize: "none",
          padding: `${LINE_H * 0.25}px 20px 40px ${paddingLeft}px`,
          fontFamily: textStyle.fontFamily, fontSize: textStyle.fontSize, color: textStyle.fill,
          fontWeight: isBold ? "bold" : "normal", fontStyle: isItalic ? "italic" : "normal",
          lineHeight: `${LINE_H}px`, caretColor: textStyle.fill,
          overflow: "hidden", wordBreak: "break-word", whiteSpace: "pre-wrap" }} />

      {!doodleEnabled && stickers.map((b) => (
        <StickerEl key={b.id} block={b} isSelected={selectedStickerId === b.id} disabled={false}
          onSelect={() => onSelectSticker(b.id)}
          onChange={(c) => { if (c._delete) { onDeleteSticker(b.id); } else { onStickerChange(b.id, c); } }}
          onDeselect={() => { onSelectSticker(null); textareaRef.current?.focus(); }} />
      ))}

      <DoodleCanvas ref={doodleRef} color={doodleColor} size={doodleSize} tool={doodleTool} enabled={doodleEnabled} />
    </div>
  );
});

export default LetterCanvas;
