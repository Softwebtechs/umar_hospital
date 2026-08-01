"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Lock, ArrowLeft } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }
      const redirect = searchParams.get("redirect") || "/admin";
      router.push(redirect);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92] px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
          <div className="mb-6 flex flex-col items-center">
            <Image
              src="/images/umar-logo.jpg"
              alt="Umar Emergency Clinic Logo"
              width={72}
              height={72}
              className="mb-3 h-16 w-16 rounded-full object-cover shadow-md ring-2 ring-[#4066c9]/30"
            />
            <h1 className="text-center text-xl font-extrabold text-[#2f56b5]">Staff Login</h1>
            <p className="mt-1 text-center text-sm text-[#5b6472]">
              Umar Emergency Clinic — Certificate Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="password"
                placeholder="Staff Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#4066c9] focus:ring-2 focus:ring-[#4066c9]/20"
                autoFocus
              />
            </div>

            {error && (
              <p className="rounded-lg bg-[#fdeceb] px-3 py-2 text-sm font-medium text-[#e5352a]">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#2f56b5] py-3 font-bold text-white shadow-lg transition hover:bg-[#1e3f92] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <Link
          href="/"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to website
        </Link>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
