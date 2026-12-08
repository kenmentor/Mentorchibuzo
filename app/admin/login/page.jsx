"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const AdminLoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      if (!res.ok) {
        let msg = "Invalid email or password.";
        try {
          const data = await res.json();
          if (data?.error) msg = data.error;
        } catch {
          /* keep default message */
        }
        setError(msg);
        setBusy(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Login failed. Try again.");
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-black-100 p-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          Restricted
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white">Admin login</h1>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          autoComplete="username"
          required
          className="mt-6 w-full rounded-xl border border-white/10 bg-black-200 px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoComplete="current-password"
          required
          className="mt-3 w-full rounded-xl border border-white/10 bg-black-200 px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
        />
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="mt-5 w-full cursor-pointer rounded-xl bg-white py-3 font-bold text-black disabled:opacity-50"
        >
          {busy ? "Checking…" : "Unlock"}
        </button>
      </form>
    </main>
  );
};

export default AdminLoginPage;
