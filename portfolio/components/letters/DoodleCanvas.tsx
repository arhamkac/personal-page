"use client";
import { useRef, useEffect, useImperativeHandle, forwardRef, useCallback } from "react";

export type DoodleRef = {
  clear: () => void;
  undo: () => void;
  redo: () => void;
  getDataURL: () => string;
};

type Props = {
  color: string;
  size: number;
  tool: "pen" | "eraser" | "fill";
  enabled: boolean;
};

export default forwardRef<DoodleRef, Props>(function DoodleCanvas(
  { color, size, tool, enabled },
  ref
) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const drawing    = useRef(false);
  const lastPos    = useRef<{ x: number; y: number } | null>(null);
  const history    = useRef<string[]>([]);
  const historyIdx = useRef(-1);

  const saveSnapshot = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    history.current = history.current.slice(0, historyIdx.current + 1);
    history.current.push(c.toDataURL());
    historyIdx.current = history.current.length - 1;
  }, []);

  const restoreSnapshot = useCallback((snap: string) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const img = new Image();
    img.src = snap;
    img.onload = () => { ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0); };
  }, []);

  useImperativeHandle(ref, () => ({
    clear: () => {
      const c = canvasRef.current;
      if (!c) return;
      saveSnapshot();
      c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
      saveSnapshot();
    },
    undo: () => {
      if (historyIdx.current <= 0) {
        const c = canvasRef.current;
        if (c) c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
        historyIdx.current = -1;
        return;
      }
      historyIdx.current--;
      restoreSnapshot(history.current[historyIdx.current]);
    },
    redo: () => {
      if (historyIdx.current >= history.current.length - 1) return;
      historyIdx.current++;
      restoreSnapshot(history.current[historyIdx.current]);
    },
    getDataURL: () => canvasRef.current?.toDataURL() ?? "",
  }), [saveSnapshot, restoreSnapshot]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ro = new ResizeObserver(() => {
      const { offsetWidth: w, offsetHeight: h } = c;
      const tmp = c.toDataURL();
      c.width = w; c.height = h;
      const img = new Image();
      img.src = tmp;
      img.onload = () => c.getContext("2d")!.drawImage(img, 0, 0);
    });
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const getPos = (e: MouseEvent | Touch, c: HTMLCanvasElement) => {
    const r = c.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (c.width  / r.width),
      y: (e.clientY - r.top)  * (c.height / r.height),
    };
  };

  const floodFill = useCallback((x: number, y: number) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const { width: w, height: h } = c;
    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;
    const px = Math.round(x), py = Math.round(y);
    if (px < 0 || px >= w || py < 0 || py >= h) return;
    const idx = (py * w + px) * 4;
    const tR = data[idx], tG = data[idx+1], tB = data[idx+2], tA = data[idx+3];
    const tmp = document.createElement("canvas");
    tmp.width = tmp.height = 1;
    const tctx = tmp.getContext("2d")!;
    tctx.fillStyle = color;
    tctx.fillRect(0, 0, 1, 1);
    const [fR, fG, fB] = tctx.getImageData(0, 0, 1, 1).data;
    if (tR === fR && tG === fG && tB === fB) return;
    const match = (i: number) =>
      Math.abs(data[i]-tR) < 32 && Math.abs(data[i+1]-tG) < 32 &&
      Math.abs(data[i+2]-tB) < 32 && Math.abs(data[i+3]-tA) < 32;
    const stack = [[px, py]];
    const visited = new Uint8Array(w * h);
    while (stack.length) {
      const pt = stack.pop()!;
      const [cx, cy] = pt;
      if (cx < 0 || cx >= w || cy < 0 || cy >= h) continue;
      const vi = cy * w + cx;
      if (visited[vi]) continue;
      const di = vi * 4;
      if (!match(di)) continue;
      visited[vi] = 1;
      data[di] = fR; data[di+1] = fG; data[di+2] = fB; data[di+3] = 255;
      stack.push([cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]);
    }
    ctx.putImageData(imageData, 0, 0);
    saveSnapshot();
  }, [color, saveSnapshot]);

  const startDraw = useCallback((pos: { x: number; y: number }) => {
    if (!enabled) return;
    if (tool === "fill") { floodFill(pos.x, pos.y); return; }
    drawing.current = true;
    lastPos.current = pos;
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, (tool === "eraser" ? size * 3 : size) / 2, 0, Math.PI * 2);
    if (tool === "eraser") { ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,1)"; }
    else { ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = color; }
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }, [enabled, color, size, tool, floodFill]);

  const draw = useCallback((pos: { x: number; y: number }) => {
    if (!drawing.current || !enabled || !lastPos.current || tool === "fill") return;
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.lineWidth = tool === "eraser" ? size * 3 : size;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (tool === "eraser") { ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "rgba(0,0,0,1)"; }
    else { ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = color; }
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    lastPos.current = pos;
  }, [enabled, color, size, tool]);

  const stopDraw = useCallback(() => {
    if (drawing.current) saveSnapshot();
    drawing.current = false; lastPos.current = null;
  }, [saveSnapshot]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const onMouseDown  = (e: MouseEvent)  => startDraw(getPos(e, c));
    const onMouseMove  = (e: MouseEvent)  => draw(getPos(e, c));
    const onMouseUp    = ()               => stopDraw();
    const onTouchStart = (e: TouchEvent) => { if (!enabled) return; e.preventDefault(); startDraw(getPos(e.touches[0], c)); };
    const onTouchMove  = (e: TouchEvent) => { if (!enabled) return; e.preventDefault(); draw(getPos(e.touches[0], c)); };
    const onTouchEnd   = ()               => stopDraw();
    c.addEventListener("mousedown",  onMouseDown);
    c.addEventListener("mousemove",  onMouseMove);
    c.addEventListener("mouseup",    onMouseUp);
    c.addEventListener("mouseleave", onMouseUp);
    c.addEventListener("touchstart", onTouchStart, { passive: false });
    c.addEventListener("touchmove",  onTouchMove,  { passive: false });
    c.addEventListener("touchend",   onTouchEnd);
    return () => {
      c.removeEventListener("mousedown",  onMouseDown);
      c.removeEventListener("mousemove",  onMouseMove);
      c.removeEventListener("mouseup",    onMouseUp);
      c.removeEventListener("mouseleave", onMouseUp);
      c.removeEventListener("touchstart", onTouchStart);
      c.removeEventListener("touchmove",  onTouchMove);
      c.removeEventListener("touchend",   onTouchEnd);
    };
  }, [startDraw, draw, stopDraw, enabled]);

  return (
    <canvas ref={canvasRef}
      className="absolute inset-0 w-full h-full rounded-3xl"
      style={{
        cursor: !enabled ? "default" : tool === "fill" ? "cell" : tool === "eraser" ? "crosshair" : "crosshair",
        zIndex: enabled ? 20 : 0,
        pointerEvents: enabled ? "all" : "none",
        touchAction: "none",
      }}
    />
  );
});
