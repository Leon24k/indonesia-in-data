"use client";

import { useState } from "react";

type State = "idle" | "loading" | "ok" | "ok-already" | "error" | "unconfigured";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = (await res.json()) as { message?: string; already?: boolean };
      if (res.status === 503) {
        setState("unconfigured");
        setMessage(body.message ?? "Waitlist belum aktif.");
      } else if (res.ok) {
        setState(body.already ? "ok-already" : "ok");
        setMessage(body.already ? "Alamat email ini sudah terdaftar." : "Alamat Anda tercatat. Pemberitahuan akan dikirim saat arsip terbuka.");
      } else {
        setState("error");
        setMessage(body.message ?? "Pendaftaran gagal. Silakan coba lagi.");
      }
    } catch {
      setState("error");
      setMessage("Koneksi terputus. Silakan coba lagi.");
    }
  }

  return (
    <div className="w-full max-w-xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Alamat email
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@contoh.id"
          disabled={state === "loading"}
          className="tnum min-w-0 flex-1 border-[1.5px] border-ink bg-paper px-3 py-2.5 font-mono text-sm placeholder:text-inksoft/60 focus:outline-none focus-visible:outline-[2px] focus-visible:outline-merah disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={state === "loading" || state === "ok" || state === "ok-already"}
          className="btn-intaglio btn-merah px-5 py-2.5 text-sm font-semibold"
        >
          {state === "loading" ? "Mendaftarkan…" : "Daftarkan saya"}
        </button>
      </form>
      {message && (
        <p
          role="status"
          className={`tnum mt-2 font-mono text-xs ${
            state === "error" ? "text-merah" : state === "unconfigured" ? "text-brass" : "text-vault"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
