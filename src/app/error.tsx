"use client";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3">
      <p>Something went wrong.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
