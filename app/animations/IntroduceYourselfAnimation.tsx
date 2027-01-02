// IntroduceYourselfAnimation.tsx
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function IntroduceYourselfAnimation() {
  const scope = useRef<HTMLDivElement>(null);

 useGSAP(
  () => {
    const borders = gsap.utils.toArray<HTMLElement>(
      '[data-border="inner"]'
    );

    // Rotate the outer border clockwise continuously.
    gsap.to('[data-border="outer"]', {
      rotation: 360,
      duration: 40,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });

    // Rotate each inner border at a different speed and direction.
    borders.forEach((border, index) => {
      gsap.to(border, {
        rotation: index % 2 === 0 ? -360 : 360,
        duration: 30 + index * 8,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    });
  },
  { scope }
);


  return (
    <div ref={scope} className="contents" aria-hidden="true">
      <div
        data-border="outer"
        className="outer absolute top-1/2 left-1/2 aspect-square w-[min(762px,70vw)] -translate-x-1/2 -translate-y-1/2 pointer-events-none border-2 border-dashed border-[#a0a4ab]"
      >
        <div
          data-border="inner"
          className="absolute inset-[10%] border border-dashed border-[#a0a4ab] opacity-[0.45]"
        />
        <div
          data-border="inner"
          className="absolute inset-[15%] border border-dashed border-[#a0a4ab] opacity-30"
        />
        <div
          data-border="inner"
          className="absolute inset-[20%] border border-dashed border-[#a0a4ab] opacity-20"
        />
      </div>
    </div>
  );
}
