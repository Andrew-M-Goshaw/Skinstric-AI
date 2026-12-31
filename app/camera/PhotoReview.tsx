"use client";

type PhotoReviewProps = {
  photo: string;
  onRetake: () => void;
  onUsePhoto: () => void;
};

export default function PhotoReview({
  photo,
  onRetake,
  onUsePhoto,
}: PhotoReviewProps) {
  return (
    <section className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black text-white">
      <img
        src={photo}
        alt="Captured photo preview"
        className="h-full w-full object-cover"
      />

      <div className="absolute bottom-8 flex gap-4">
        <button type="button" onClick={onRetake}>
          Retake
        </button>

        <button type="button" onClick={onUsePhoto}>
          Use this photo
        </button>
      </div>
    </section>
  );
}
