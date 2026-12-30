// app/introduce-yourself/page.tsx
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import PageLayout from "../components/PageLayout";
import { LoadingState } from "../components/LoadingState";

type Step = "name" | "location";

export default function IntroduceYourselfPage() {
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const prompt = step === "name" ? "Introduce Yourself" : "Where are you from?";
  const value = step === "name" ? name : location;
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  async function submitNameAndLocation() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, location }),
        },
      );

      // testing api
      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      // const data: { SUCCESS?: string } = await response.json();

      if (!data.success) {
        throw new Error("The API response did not include SUCCESS.");
      }

      setSuccessMessage(data.success);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!value.trim()) {
      setError("Please enter a value to continue.");
      return;
    }

    if (step === "name") {
      setStep("location");
      return;
    }
    void submitNameAndLocation();
  }
  function handleProceed() {
    // TODO: Navigate to the next step when it’s ready.
  }
  // Next step: send name and location to your API.
  console.log({ name, location });

  return (
    <main className="relative min-h-[calc(100svh-64px)] m-8 overflow-hidden bg-white max-[600px]:min-h-[calc(100svh-24px)] max-[600px]:m-3">
      <PageLayout section="INTRO" />
      <p className="absolute top-[84px] left-7 text-xs font-semibold uppercase max-[600px]:left-4">
        TO START ANALYSIS
      </p>
      {/* Diamond */}
      <div
        className="absolute top-1/2 left-1/2 aspect-square w-[min(762px,70vw)] -translate-x-1/2 -translate-y-1/2 pointer-events-none border-2 border-dashed border-[#a0a4ab]"
        aria-hidden="true"
      >
        <div className="inset-[10%] opacity-[0.45]"></div>
        <div className="inset-[15%] opacity-30"></div>
        <div className="inset-[20%] opacity-20"></div>
      </div>

      <>
        {isLoading ? (
          <LoadingState message="Processing your details..." />
        ) : isSuccess ? (
          <section>
            <p>Thank you! Proceed for the next step</p>
            {/* Optional: display the API confirmation while testing */}
            <p>{successMessage}</p>

            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setSuccessMessage("");
                setStep("location");
              }}
            >
              Back
            </button>

            <button type="button" onClick={handleProceed}>
              Proceed
            </button>
          </section>
        ) : (
          <form
            className="absolute top-1/2 left-1/2 flex w-[min(488px,80vw)] -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            onSubmit={handleSubmit}
          >
            <label
              className="order-2 text-[clamp(24px,3vw,36px)] tracking-[-0.06em] text-center underline underline-offset-4"
              htmlFor="intro-input"
            >
              {prompt}
            </label>
            <span className="order-1 mb-1 text-[#999] text-[10px] uppercase">
              CLICK TO TYPE
            </span>
            <input
              id="intro-input"
              className="order-3 w-[min(360px,80vw)] mt-3 p-2 border-0 border-b border-[#aaa] outline-none bg-transparent text-base text-center"
              type="text"
              value={value}
              onChange={(event) => {
                if (step === "name") setName(event.target.value);
                else setLocation(event.target.value);
              }}
              placeholder={step === "name" ? "Your name" : "Your location"}
              autoComplete="off"
            />
            {error && <p className="order-5 text-[#a22] text-xs">{error}</p>}
            <button className="continue-button" type="submit">
              {step === "name" ? "CONTINUE" : "SUBMIT"}
            </button>
          </form>
        )}
      </>

      <Link
        className="absolute bottom-[3.5%] left-14 flex items-cetner gap-7"
        href={step === "location" ? "#" : "/"}
        onClick={(event) => {
          if (step === "location") {
            event.preventDefault();
            setStep("name");
          }
        }}
      >
        <span className="grid size-8 rotate-45 place-items-center border border-[#222]">
          <span className="-rotate-45 text-[20px] leading-none">◀</span>
        </span>
        <span>BACK</span>
      </Link>
    </main>
  );
}
