"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { api } from "@/lib/api-client";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const isLogin = mode === "login";

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const input = { email: String(form.get("email")), password: String(form.get("password")) };
    setPending(true);
    setError(null);
    try {
      await (isLogin ? api.auth.login(input) : api.auth.register(input));
      router.replace("/todos");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setPending(false);
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <h1 className="mb-4 text-xl font-semibold">{isLogin ? "Sign in" : "Sign up"}</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <Input name="email" type="email" placeholder="Email" required autoComplete="email" />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          required
          autoComplete={isLogin ? "current-password" : "new-password"}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {isLogin ? "Sign in" : "Sign up"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        {isLogin ? (
          <>No account yet? <Link className="text-blue-600" href="/register">Sign up</Link></>
        ) : (
          <>Already have an account? <Link className="text-blue-600" href="/login">Sign in</Link></>
        )}
      </p>
    </Card>
  );
}
