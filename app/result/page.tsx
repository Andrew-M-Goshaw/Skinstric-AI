"use client";

import Link from "next/link";
import PageLayout from "../components/PageLayout";
import { useRef, useState } from "react";
import { LoadingState } from "../components/LoadingState";
import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation";

type PhaseTwoResponse = {
  message: string;
  data: {
    race: Record<string, number>;
    age: Record<string, number>;
    gender: Record<string, number>;
  };
};

export default function ResultPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<Response | null>(null);
  const router = useRouter();

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    setError(null);
    setApiResponse(null);
    setIsLoading(true);

    try {
      // Convert the selected image to a Base64 string.
      const image = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          if (typeof reader.result !== "string") {
            reject(new Error("Could not read the selected image."));
            return;
          }

          // Remove the "data:image/...;base64," prefix if the API expects
          // only the Base64 data. Keep reader.result if the API expects
          // the full data URL instead.
          const base64String = reader.result.split(",")[1];

          if (!base64String) {
            reject(new Error("The selected image has no Base64 data."));
            return;
          }

          resolve(base64String);
        };

        reader.onerror = () =>
          reject(new Error("Could not read the selected image."));
        reader.readAsDataURL(file);
      });

      const response = await fetch(
        "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ image }),
        },
      );

      if (!response.ok) {
        throw new Error(`API request failed (${response.status}).`);
      }

      const data: Response = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }

    const imageDataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Could not read the image."));
        }
      };

      reader.onerror = () => reject(new Error("Could not read the image."));
      reader.readAsDataURL(file);
    });

    sessionStorage.setItem("uploadedImage", imageDataUrl);
    router.push("/select");
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#f8f8f6] px-6 py-6 text-[#1a1a1a] sm:px-10 lg:px-16">
      <PageLayout section="INTRO" />

      {/* Main content */}
      <div className="flex flex-1 flex-col justify-center py-12">
        <div className="mb-12">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-black/55">
            To start analysis
          </p>
          <h1 className="text-3xl font-light sm:text-4xl">Your analysis</h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-black/65">
            Choose how you’d like to provide a photo.
          </p>
        </div>

        <section
          aria-label="Photo options"
          className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-56 w-56 rotate-45 items-center justify-center border border-dashed border-black/30 sm:h-64 sm:w-64">
              <div className="-rotate-45">
                <span className="text-4xl" aria-hidden="true">
                  ◉
                </span>
              </div>
            </div>

            <h2 className="text-lg font-medium">AI face scan</h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-black/60">
              Use the camera to capture a photo.
            </p>
            <button
              type="button"
              disabled
              className="mt-5 cursor-not-allowed border border-black/20 px-5 py-2 text-xs uppercase tracking-wider text-black/45"
            >
              Coming soon
            </button>
          </div>

          <div className="flex flex-col items-center text-center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Only this diamond is clickable */}
            <button
              type="button"
              aria-label="Choose a photo from your gallery"
              onClick={() => fileInputRef.current?.click()}
              className="mb-6 flex h-56 w-56 rotate-45 items-center justify-center border border-dashed border-black/30 transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-64 sm:w-64"
            >
              <span className="-rotate-45 text-4xl" aria-hidden="true">
                ▧
              </span>
            </button>

            <h2 className="text-lg font-medium">Gallery access</h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-black/60">
              Choose an existing photo to analyze.
            </p>

            {selectedFile && (
              <p className="mt-3 text-sm">Selected: {selectedFile.name}</p>
            )}
            {isLoading && <LoadingState message="Analyzing your image..." />}

            {error && <p role="alert">{error}</p>}
          </div>
        </section>
      </div>

      {/* Bottom navigation */}
      <footer className="pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider transition-opacity hover:opacity-60"
        >
          <span aria-hidden="true">←</span>
          Back
        </Link>
      </footer>
    </main>
  );
}
