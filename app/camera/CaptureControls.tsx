// CaptureControls.tsx
"use client";

type CaptureControlsProps = {
  onCapture: () => void;
  onBack?: () => void;
};

export default function CaptureControls({
  onCapture,
  onBack,
}: CaptureControlsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 text-white">
      {/* Back control */}
      <button
        type="button"
        onClick={onBack}
        disabled={!onBack}
        className="pointer-events-auto absolute left-9 top-1/2 grid h-[84px] w-[84px] -translate-y-1/2 rotate-45 place-items-center border border-white bg-black/10 transition hover:bg-white/20 disabled:cursor-default"
        aria-label="Go back"
      >
        <span className="-rotate-45 text-lg font-semibold">BACK</span>
      </button>

      {/* Circular camera button */}
      <button
        type="button"
        onClick={onCapture}
        className="pointer-events-auto absolute right-[5%] top-[50%] grid h-28 w-28 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-white/95 shadow-[0_0_0_3px_rgba(255,255,255,0.45)] transition hover:scale-105 active:scale-95"
        aria-label="Take photo"
      >
        {/* Simple camera icon made with CSS and HTML */}
        <span className="relative block h-9 w-12 rounded-md border-2 border-gray-400">
          <span className="absolute -top-[7px] left-2 h-2 w-4 rounded-t border-2 border-b-0 border-gray-400" />
          <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gray-400" />
        </span>
      </button>

      {/* Guidance */}
      <div className="absolute bottom-[11%] left-1/2 w-[min(90%,760px)] -translate-x-1/2 text-center">
        <p className="mb-7 text-lg font-medium sm:text-2xl">
          TO GET BETTER RESULTS MAKE SURE TO HAVE
        </p>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium sm:text-lg">
          <li>◇ NEUTRAL EXPRESSION</li>
          <li>◇ FRONTAL POSE</li>
          <li>◇ ADEQUATE LIGHTING</li>
        </ul>
      </div>
    </div>
  );
}
