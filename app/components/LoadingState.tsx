type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite">
      <span aria-hidden="true" className="loading-spinner" />
      <span>{message}</span>
    </div>
  );
}
