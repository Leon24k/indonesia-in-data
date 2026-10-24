import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const unavailable = () =>
  process.env.NODE_ENV === "development"
    ? "Waitlist belum aktif: konfigurasi Supabase dulu (lihat README bagian Setup)."
    : "Waitlist sementara tidak tersedia. Silakan coba beberapa saat lagi.";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ message: unavailable() }, { status: 503 });
  }

  let email = "";
  try {
    const body = (await request.json()) as { email?: string };
    email = (body.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ message: "Permintaan tidak valid." }, { status: 400 });
  }

  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json(
      { message: "Alamat email tidak terbaca, periksa kembali penulisannya." },
      { status: 400 }
    );
  }

  const supabase = createClient();
  const { error } = await supabase.from("waitlist").insert({ email });

  if (error) {
    // 23505 = unique violation: email sudah terdaftar → sukses idempoten.
    if ((error as { code?: string }).code === "23505") {
      return NextResponse.json({ message: "Email Anda sudah tercatat.", already: true });
    }
    // Tabel belum dibuat (PGRST205 / 42P01); dev diberi petunjuk, produksi pesan generik.
    return NextResponse.json({ message: unavailable() }, { status: 500 });
  }

  return NextResponse.json({ message: "Tercatat. Kabar pertama akan dikirim ke inbox Anda." });
}
