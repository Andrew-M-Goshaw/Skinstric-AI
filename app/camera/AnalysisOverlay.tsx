// AnalysisOverlay.tsx
"use client";

type AnalysisOverlayProps = {
  message?: string;
};

export default function AnalysisOverlay({
  message = "Analyzing your photo...",
}: AnalysisOverlayProps) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center bg-black/60"
      role="status"
      aria-live="polite"
    >
      <p className="text-center text-white">{message}</p>
    </div>
  );
}
