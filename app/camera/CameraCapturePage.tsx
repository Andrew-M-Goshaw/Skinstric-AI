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

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setState("live");
      }
    } catch {
      setErrorMessage(
        "Camera access was blocked or no camera is available. Check your browser permissions and try again.",
      );
      setState("error");
    }
  }

  function usePhoto() {
    setState("analyzing");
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
    <main>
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
          autoPlay
          muted
          playsInline
          aria-label="Camera preview"
        />
      )}

      {state === "live" && (
        <button type="button" onClick={capturePhoto}>
          Take picture
        </button>
      )}

      {state === "reviewing" && photo && (
        <section>
          <img src={photo} alt="Captured preview" />
          <p>Great shot!</p>
          <button type="button" onClick={retakePhoto}>
            Retake
          </button>
          <button type="button" onClick={usePhoto}>
            Use this photo
          </button>
        </section>
      )}
    </main>
  );
}
