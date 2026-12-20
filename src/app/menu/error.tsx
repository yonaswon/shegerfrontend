"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function MenuError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="menuStatePage">
      <div className="menuStateCard">
        <Image src="/brand/sheger-mark-ink.png" alt="" width={72} height={72} />
        <p className="eyebrow">Sheger Gebeta</p>
        <h1>Something interrupted the menu.</h1>
        <p>Please try once more. If it still does not open, ask a team member for the menu.</p>
        <div className="menuStateActions">
          <button type="button" className="btn btnDark" onClick={() => reset()}>
            Try again
          </button>
          <Link href="/" className="btn btnGhost">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
