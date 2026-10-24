"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function GoogleButton({ next }: { next?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onClick() {
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ""}`;
      const { error: err } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (err) {
        setError(err.message);
        setLoading(false);
      }
    } catch {
      setError("Tidak bisa memulai login. Periksa koneksi atau konfigurasi Supabase.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="btn-intaglio btn-merah w-full justify-center px-6 py-3 text-sm font-semibold"
      >
        {loading ? (
          "Menghubungkan…"
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 11v3.3h5.5c-.24 1.4-1.7 4.1-5.5 4.1A6.4 6.4 0 0 1 12 5.7c1.8 0 3 .8 3.7 1.4l2.5-2.4A9.6 9.6 0 0 0 12 2a10 10 0 1 0 0 20c5.8 0 9.6-4 9.6-9.8 0-.7-.06-1.2-.14-1.7H12z" />
            </svg>
            Masuk dengan Google
          </>
        )}
      </button>
      {error && (
        <p role="alert" className="tnum mt-2 font-mono text-xs text-merah">
          {error}
        </p>
      )}
    </div>
  );
}
