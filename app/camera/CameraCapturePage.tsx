"use client";

// This is just the camera UI-state skeleton
import { useCallback, useEffect, useRef, useState } from "react";
import CameraPermissionsState from "./CameraPermissionsState";
import AnalysisOverlay from "./AnalysisOverlay";
import { useRouter } from "next/navigation";

type CaptureState =
  | "requesting-permission"
  | "starting-camera"
  | "live"
  | "reviewing"
  | "analyzing"
  | "error";

export default function CameraCapturePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<CaptureState>("requesting-permission");
  const [photo, setPhoto] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  async function startCamera() {
    setState("starting-camera");
    setErrorMessage("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      streamRef.current = stream;

      setState("live");
    } catch {
      setErrorMessage(
        "Camera access was blocked or no camera is available. Check your browser permissions and try again.",
      );
      setState("error");
    }
  }

  useEffect(() => {
    if (state === "live" && videoRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [state]);

  async function usePhoto() {
    if (!photo) return;

    setErrorMessage("");
    setState("analyzing");

    try {
      const image = photo.split(",")[1];
      const response = await fetch(
        "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image }),
        },
      );

      if (!response.ok) {
        throw new Error("Analysis failed. Try again.");
      }

      const payload = await response.json();

      sessionStorage.setItem(
        "demographicsResults",
        JSON.stringify(payload.data),
      );

      router.push("/select");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Analysis failed.",
      );
      setState("reviewing");
    }
  }

  function capturePhoto() {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhoto(canvas.toDataURL("image/jpeg", 0.9));
    setState("reviewing");
  }

  function retakePhoto() {
    setPhoto(null);
    setState("live");
  }

  useEffect(() => {
    const video = videoRef.current;

    return () => {
      if (video) {
        video.srcObject = null;
      }

      // Also stop the camera tracks when the component unmounts.
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <main className="fixed inset-0 overflow-hidden bg-#blue-900">
      {(state === "requesting-permission" ||
        state === "starting-camera" ||
        state === "error") && (
        <CameraPermissionsState
          state={state}
          errorMessage={errorMessage}
          onRetry={startCamera}
        />
      )}

      {state === "analyzing" && <AnalysisOverlay />}

      {(state === "live" || state === "reviewing") && (
        <video
          ref={videoRef}
          hidden={state !== "live"}
          autoPlay
          muted
          playsInline
          aria-label="Camera preview"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        {state === "live" && (
          <button
            type="button"
            onClick={capturePhoto}
            aria-label="Take picture"
            className="absolute bottom-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-white/20 shadow-lg backdrop-blur-sm transition hover:scale-105 active:scale-95"
          >
            <span className="h-14 w-14 rounded-full bg-white" />
          </button>
        )}
      </div>

      {state === "reviewing" && photo && (
  <section className="fixed inset-0 z-20 flex min-h-screen flex-col items-center justify-center bg-[#071426] px-5 py-8 text-white">
    <div className="w-full max-w-2xl">
      <p className="mb-2 text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-300">
        Photo review
      </p>

      <h1 className="mb-6 text-center text-3xl font-semibold">
        Great shot!
      </h1>

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
        <img
          src={photo}
          alt="Captured preview"
          className="block max-h-[60vh] w-full object-contain"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="mt-4 text-center text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={retakePhoto}
          className="rounded-full border border-white/30 px-7 py-3 font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Retake
        </button>

        <button
          type="button"
          onClick={usePhoto}
          className="rounded-full bg-white px-7 py-3 font-semibold text-[#071426] transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Use this photo
        </button>
      </div>
    </div>
  </section>
)}
    </main>
  );
}
