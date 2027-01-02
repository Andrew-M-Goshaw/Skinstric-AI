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

  const [showCameraModal, setShowCameraModal] = useState(false);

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

      const payload: PhaseTwoResponse = await response.json();
      sessionStorage.setItem(
        "demographicsResults",
        JSON.stringify(payload.data),
      );

      router.push("/select");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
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
          className="mt-20 mx-auto grid w-full max-w-4xl grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-16">
            {/* Camera option */}
            <div className="relative grid h-56 w-56 place-items-center">
              <div
                data-border="camera"
                className="pointer-events-none absolute inset-0 rotate-45 border border-dashed"
              />
              <div
                data-border="camera"
                className="pointer-events-none absolute inset-2 rotate-45 border border-dashed"
              />
              <div
                data-border="camera"
                className="pointer-events-none absolute inset-4 rotate-45 border border-dashed"
              />

              <button
                type="button"
                onClick={() => setShowCameraModal(true)}
                className="relative z-10 grid h-full w-full place-items-center"
              >
                <img
                  src="/camera-icon.webp"
                  alt="Use camera"
                  className="h-12 w-12"
                />
              </button>
            </div>

            <h2 className="mt-10 text-lg font-medium">
              Allow AI to access your camera.
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-6">
              Your camera is used to capture a photo for the scan.
            </p>
          </div>

          {/* Modal */}
          {showCameraModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="camera-modal-title"
                className="w-full max-w-md bg-white p-8"
              >
                <h2 id="camera-modal-title" className="text-xl font-medium">
                  Allow AI to access your camera?
                </h2>

                <p className="mt-3 text-sm">
                  Your camera is used to capture a photo for the scan.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCameraModal(false)}
                    className="border px-4 py-2 text-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsLoading(true);
                      router.push("/camera");
                    }}
                    className="bg-black px-4 py-2 text-sm text-white"
                  >
                    Yes, continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Gallery option */}
          <div className="relative grid h-56 w-56 place-items-center">
            <div
              data-border="gallery"
              className="pointer-events-none absolute inset-0 rotate-45 border border-dashed"
            />
            <div
              data-border="gallery"
              className="pointer-events-none absolute inset-2 rotate-45 border border-dashed"
            />
            <div
              data-border="gallery"
              className="pointer-events-none absolute inset-4 rotate-45 border border-dashed"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="relative z-10 grid h-full w-full place-items-center"
            >
              <img
                src="/gallery-icon.webp"
                alt="Choose from gallery"
                className="h-12 w-12"
              />
            </button>
          </div>

          <h2 className=" mt-10 text-lg font-medium">Gallery access</h2>
          <p className="mt-2 max-w-xs text-sm leading-6">
            Choose an existing photo to analyze.
          </p>

          {selectedFile && (
            <p className="mt-3 text-sm">Selected: {selectedFile.name}</p>
          )}

          {isLoading && <LoadingState message="Analyzing your image..." />}

          {error && <p role="alert">{error}</p>}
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
