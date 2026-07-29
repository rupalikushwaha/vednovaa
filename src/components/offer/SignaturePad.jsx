import { useCallback, useEffect, useRef, useState } from "react";

const CANVAS_HEIGHT = 192;
const MAX_SIGNATURE_DATA_URL_LENGTH = 3400;

export default function SignaturePad({ onChange }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const pathsRef = useRef([]);
  const [paths, setPaths] = useState([]);

  const drawPaths = useCallback((nextPaths) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    const { width } = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = CANVAS_HEIGHT * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, CANVAS_HEIGHT);
    context.strokeStyle = "#004AAD";
    context.lineWidth = 2.5;
    context.lineCap = "round";
    context.lineJoin = "round";

    nextPaths.forEach((path) => {
      if (!path.length) return;
      context.beginPath();
      context.moveTo(path[0].x, path[0].y);
      path.slice(1).forEach((point) => context.lineTo(point.x, point.y));
      context.stroke();
    });
  }, []);

  useEffect(() => {
    drawPaths(paths);
  }, [drawPaths, paths]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => drawPaths(paths));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [drawPaths, paths]);

  const pointFromEvent = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  const createCompactSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return "";

    const compactCanvas = document.createElement("canvas");
    let width = 360;
    let height = 96;
    let quality = 0.72;
    let signature = "";

    for (let attempt = 0; attempt < 7; attempt += 1) {
      compactCanvas.width = width;
      compactCanvas.height = height;
      const context = compactCanvas.getContext("2d");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(canvas, 0, 0, width, height);
      signature = compactCanvas.toDataURL("image/jpeg", quality);

      if (signature.length <= MAX_SIGNATURE_DATA_URL_LENGTH) {
        return signature;
      }

      width = Math.max(120, Math.round(width * 0.76));
      height = Math.max(36, Math.round(height * 0.76));
      quality = Math.max(0.28, quality - 0.08);
    }

    return signature;
  };

  const notifySignatureChange = () => {
    const nextPaths = pathsRef.current;
    drawPaths(nextPaths);
    onChange(nextPaths.length > 0, nextPaths.length ? createCompactSignature() : "");
  };

  const startDrawing = (event) => {
    event.preventDefault();
    drawingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const nextPaths = [...pathsRef.current, [pointFromEvent(event)]];
    pathsRef.current = nextPaths;
    setPaths(nextPaths);
    onChange(true, "");
  };

  const continueDrawing = (event) => {
    if (!drawingRef.current) return;
    const currentPaths = pathsRef.current;
    const nextPaths = currentPaths.length
      ? [...currentPaths.slice(0, -1), [...currentPaths[currentPaths.length - 1], pointFromEvent(event)]]
      : currentPaths;
    pathsRef.current = nextPaths;
    setPaths(nextPaths);
  };

  const stopDrawing = () => {
    drawingRef.current = false;
    window.setTimeout(notifySignatureChange, 0);
  };

  const clearSignature = () => {
    pathsRef.current = [];
    setPaths([]);
    onChange(false, "");
  };

  return (
    <div>
      <div className="offer-signature-surface">
        <canvas
          ref={canvasRef}
          className="offer-signature-canvas"
          aria-label="Signature pad. Draw your signature here using a mouse or touch."
          tabIndex="0"
          onPointerDown={startDrawing}
          onPointerMove={continueDrawing}
          onPointerUp={stopDrawing}
          onPointerCancel={stopDrawing}
          onPointerLeave={stopDrawing}
        />
        {!paths.length && <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-400">Sign here</span>}
      </div>
      <button type="button" onClick={clearSignature} className="offer-text-button mt-3">
        Clear Signature
      </button>
    </div>
  );
}
