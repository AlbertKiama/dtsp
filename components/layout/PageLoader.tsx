export function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div
        className="animate-spin h-8 w-8 border-4 border-accent border-t-transparent rounded-full"
        aria-hidden="true"
      />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
