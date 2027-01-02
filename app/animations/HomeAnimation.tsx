"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function HomePage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline();

      timeline
        .from(".hero-fade", {
          opacity: 0,
          y: 12,
          duration: 0.8,
          ease: "power2.out",
        })
        .from(
          ".diamond-border",
          {
            opacity: 0,
            rotation: -8,
            duration: 0.9,
            stagger: 0.15,
            ease: "power2.out",
          },
          "-=0.2",
        );
    },
    { scope: pageRef },
  );

  return (
    <main ref={pageRef}>
      {/* Decorative diamond outlines */}
      <div
        aria-hidden="true"
        className="diamond-border pointer-events-none absolute left-1/2 top-1/2 h-[min(75vw,560px)] w-[min(75vw,560px)] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gray-300"
      />
      <div
        aria-hidden="true"
        className="diamond-border pointer-events-none absolute left-1/2 top-1/2 h-[min(63vw,460px)] w-[min(63vw,460px)] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gray-300"
      />

      {/* Hero title and section */}
        <h1 className="hero-fade absolute top-1/2 left-1/2 w-[min(680px,80vw)] m-0 -translate-x-1/2 -translate-y-1/2 text-[clamp(56px,8vw,128px)] font-inter font-normal leading-[0.94] tracking-[-0.07em] text-center">
          Sophisticated
          <br />
          skincare
        </h1>
        <p className="hero-fade absolute top-[calc(44%+140px)] left-1/2 w-[min(680px,80vw)] -translate-x-1/2 text-center text-base text-gray-500 lg:top-[calc(40%+220px)]">
          Skinstric developed an A.I. <br /> that creates a highly-personalized
          routine <br /> tailored to what your skin needs.
        </p>
    </main>
  );
}
