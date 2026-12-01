import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3">
      <p>Page not found.</p>
      <Link className="text-blue-600" href="/">Go home</Link>
    </main>
  );
}
