"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container not-found">
      <p className="eyebrow">UNEXPECTED ERROR</p>
      <h1>Something went wrong.</h1>
      <p>We could not load this page. Please try again.</p>
      <button className="button-primary" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
