// CameraPreview.tsx
"use client";

import type { RefObject } from "react";

type CameraPreviewProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  photo: string | null;
};

export default function CameraPreview({
  videoRef,
  photo,
}: CameraPreviewProps) {
  return (
    <div className="absolute inset-0 bg-black">
      {photo ? (
        <img
          src={photo}
          alt="Captured preview"
          className="h-full w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          aria-label="Live camera preview"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
