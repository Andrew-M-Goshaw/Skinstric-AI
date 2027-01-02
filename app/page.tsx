// app/page.tsx
import Link from "next/link";
import PageLayout from "./components/PageLayout";
import HomeAnimation from "./animations/HomeAnimation";

export default function HomePage() {
  return (
    <main className="relative min-h-[calc(100svh-64px)] m-8 overflow-hidden bg-white max-[600px]:min-h-[calc(100svh-24px)] max-[600px]:m-3">
      <PageLayout section="INTRO" />
      <HomeAnimation />

      <div
        className="absolute inset-y-[18%] inset-x-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* side diamonds */}
        <div className="absolute top-1/2 w-[602px] h-[602px] border-2 border-dashed border-[#a0a4ab] opacity-[0.55] -translate-y-1/2 rotate-45 -left-[470px]"></div>

        <div className="absolute top-1/2 w-[602px] h-[602px] border-2 border-dashed border-[#a0a4ab] opacity-[0.55] -translate-y-1/2 rotate-45 -right-[470px]"></div>
      </div>

      {/* Hero title and section
      <h1 className="absolute top-1/2 left-1/2 w-[min(680px,80vw)] m-0 -translate-x-1/2 -translate-y-1/2 text-[clamp(56px,8vw,128px)] font-inter font-normal leading-[0.94] tracking-[-0.07em] text-center">
        Sophisticated
        <br />
        skincare
      </h1>
      <p className="absolute top-[calc(44%+140px)] left-1/2 w-[min(680px,80vw)] -translate-x-1/2 text-center text-base text-gray-500 lg:top-[calc(40%+220px)]">
        Skinstric developed an A.I. <br /> that creates a highly-personalized
        routine <br /> tailored to what your skin needs.
      </p> */}

      <Link
        className="side-action cursor-not-allowed discover-action"
        href="#discover"
      >
        <span className="grid size-8 rotate-45 place-items-center border border-[#222]">
          <svg
            className="-rotate-45 -scale-x-100"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M3 1.5 14 8 3 14.5z" fill="currentColor" transform="translate(1 0)" />
          </svg>
        </span>
        <span>DISCOVER A.I.</span>
      </Link>

      <Link className="side-action test-action" href="/introduce-yourself">
        <span>TAKE TEST</span>
        <span className="grid size-8 rotate-45 place-items-center border border-[#222]">
          <svg
            className="-rotate-45"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M3 1.5 14 8 3 14.5z" fill="currentColor" transform="translate(1 0)" />
          </svg>
        </span>
      </Link>

      <p className="absolute bottom-6 left-7 w-[min(316px,45vw)] text-[12px] leading-[1.7] uppercase">
        SKINSTRIC DEVELOPED AN A.I. THAT CREATES A HIGHLY-PERSONALISED ROUTINE
        TAILORED TO WHAT YOUR SKIN NEEDS.
      </p>

      <div
        className="absolute bottom-[13%] left-1/2 grid justify-items-center gap-3 text-[#888] text-[10px] text-center -translate-x-1/2"
        aria-label="Tap and hold to proceed"
      >
        <span className="grid size-8 place-items-center border border-[#777] rotate-45">
          +
        </span>
        <span>
          TAP AND HOLD
          <br />
          TO PROCEED TO SECTION
        </span>
      </div>
    </main>
  );
}
