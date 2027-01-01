"use client";

type PermissionState = "requesting-permission" | "starting-camera" | "error";

type CameraPermissionsStateProps = {
  state: PermissionState;
  errorMessage?: string;
  onRetry: () => void;
};

export default function CameraPermissionsState({
  state,
  errorMessage,
  onRetry,
}: CameraPermissionsStateProps) {
  const isError = state === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 p-6 text-center text-white"
    >
      <div className="max-w-sm">
        <h2 className="text-xl font-semibold">
          {isError
            ? "Camera access unavailable"
            : state === "requesting-permission"
              ? "Allow camera access"
              : "Starting camera…"}
        </h2>

        <p className="mt-2 text-sm text-white/80">
          {isError
            ? errorMessage ||
              "Check your browser’s camera permissions, then try again."
            : "We need camera access to take your photo."}
        </p>

        {(state === "requesting-permission" || isError) && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 rounded-full bg-white px-5 py-2 text-black hover:bg-white/90"
          >
            {isError ? "Try again" : "Enable camera"}
          </button>
        )}
      </div>
    </div>
  );
}
