"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CameraOption() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  function handleConfirm() {
    setIsLoading(true);

    // Give the loading state a moment to appear before navigating.
    window.setTimeout(() => {
      router.push("/camera"); // Replace with your camera page's route.
    }, 300);
  }

  if (isLoading) {
    return (
      <div role="status" aria-live="polite">
        Loading camera…
      </div>
    );
  }

  return (
    <div>
      {/* Keep your existing icon and modal markup here. */}
      <button type="button" onClick={handleConfirm}>
        Yes
      </button>
    </div>
  );
}
