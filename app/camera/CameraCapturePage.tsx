"use client";

// This is just the camera UI-state skeleton
import { useEffect, useRef, useState } from "react";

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
        "Camera access was blocked or no camera is available. Check your browser permissions and try again."
      );
      setState("error");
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
    return () => {
      // Stop the camera when leaving the page or unmounting.
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <main>
      {state === "requesting-permission" && (
        <button onClick={startCamera}>Allow AI to scan your face</button>
      )}

      {state === "starting-camera" && <p>Starting camera…</p>}

      {(state === "live" || state === "reviewing" || state === "analyzing") && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          aria-label="Camera preview"
        />
      )}

      {state === "live" && (
        <button onClick={capturePhoto}>Take picture</button>
      )}

      {state === "reviewing" && photo && (
        <section>
          <img src={photo} alt="Captured preview" />
          <p>Great shot!</p>
          <button onClick={retakePhoto}>Retake</button>
          <button onClick={() => {/* call shared analysis function */}}>
            Use this photo
          </button>
        </section>
      )}

      {state === "analyzing" && <p>Analyzing image…</p>}

      {state === "error" && (
        <section role="alert">
          <p>{errorMessage}</p>
          <button onClick={startCamera}>Try again</button>
        </section>
      )}
    </main>
  );
}
