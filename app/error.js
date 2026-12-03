"use client";

export default function ErrorPage({ retry }) {
  return (
    <main>
      <h1>Something went wrong</h1>
      <p className="muted">We could not load your expenses.</p>
      <button className="button" onClick={() => retry()}>
        Retry
      </button>
    </main>
  );
}
