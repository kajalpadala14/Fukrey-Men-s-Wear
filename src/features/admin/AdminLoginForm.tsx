"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";

interface AdminLoginFormProps {
  showDemoHint: boolean;
}

export function AdminLoginForm({ showDemoHint }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(showDemoHint ? "admin@fukrey.in" : "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111111] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-black tracking-[0.2em] text-[#be3144] uppercase">
              Fukrey Men&apos;s Wear
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-[#111111] uppercase">
              Admin Console
            </h1>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111111] text-white">
            <ShieldCheck className="h-5 w-5 text-[#be3144]" />
          </div>
        </div>

        <p className="mt-2 text-xs text-neutral-500">
          Sign in to manage products, inventory, orders, coupons, and store settings.
        </p>

        {showDemoHint && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[11px] text-amber-900">
            <span className="font-bold">Demo Credentials:</span>{" "}
            <code className="font-mono">admin@fukrey.in</code> /{" "}
            <code className="font-mono">fukrey2026</code>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#111111] uppercase">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@fukrey.in"
              className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#111111] uppercase">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#be3144] py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#a62839] disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            {loading ? "Signing In..." : "Sign In to Admin Panel"}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-100 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
