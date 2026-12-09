"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-black-200 px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none";

const AdminLoginPage = () => {
  const router = useRouter();
  const [mode, setMode] = useState("loading"); // loading | setup | login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/setup", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setMode(d?.needsSetup ? "setup" : "login"))
      .catch(() => setMode("login"));
  }, []);

  const setup = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/auth/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || "Setup failed. Try again.");
        setBusy(false);
        return;
      }
      setPassword("");
      setConfirm("");
      setNotice("Password saved. You can now unlock with it.");
      setMode("login");
      setBusy(false);
    } catch {
      setError("Setup failed. Try again.");
      setBusy(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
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

  if (mode === "loading") {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <p className="text-white-50">Loading…</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5">
      {mode === "setup" ? (
        <form
          onSubmit={setup}
          className="w-full max-w-sm rounded-2xl border border-white/10 bg-black-100 p-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
            First run
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white">Set admin password</h1>
          <p className="mt-2 text-sm text-white-50">
            One-time setup. This password is stored securely and unlocks the
            admin everywhere.
          </p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="username"
            required
            className={`mt-6 ${inputCls}`}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 8 characters)"
            autoComplete="new-password"
            required
            minLength={8}
            className={`mt-3 ${inputCls}`}
          />
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat password"
            autoComplete="new-password"
            required
            className={`mt-3 ${inputCls}`}
          />
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-5 w-full cursor-pointer rounded-xl bg-white py-3 font-bold text-black disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save password"}
          </button>
        </form>
      ) : (
        <form
          onSubmit={submit}
          className="w-full max-w-sm rounded-2xl border border-white/10 bg-black-100 p-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
            Restricted
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white">Admin login</h1>
          {notice && <p className="mt-3 text-sm text-emerald-300">{notice}</p>}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="username"
            required
            className={`mt-6 ${inputCls}`}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            required
            className={`mt-3 ${inputCls}`}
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
      )}
    </main>
  );
};

export default AdminLoginPage;
