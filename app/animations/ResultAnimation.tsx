// CameraGalleryAnimation.tsx
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function ResultAnimation() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Rotate each border independently; the buttons and icons stay still.
      ["camera", "gallery"].forEach((option) => {
        gsap.utils
          .toArray<HTMLElement>(`[data-border="${option}"]`)
          .forEach((border, index) => {
            gsap.to(border, {
              rotation: index % 2 === 0 ? 360 : -360,
              duration: 24 + index * 8,
              ease: "none",
              repeat: -1,
              transformOrigin: "50% 50%",
            });
          });
      });
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      {/* Add the three camera borders inside the camera's relative wrapper instead. */}
    </div>
  );
}
