// File: koneksi.js
const SUPABASE_URL = "https://triegfkonjsixzhbyqte.supabase.co";
const SUPABASE_KEY = "sb_publishable_7F5OWpb0w_scr-d5W-S7iQ_dqAMTbpI";

// Cek apakah library Supabase sudah dimuat oleh HTML
if (typeof window.supabase !== 'undefined') {
    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    console.log("✅ Koneksi Supabase berhasil diinisialisasi.");
} else {
    console.error("❌ GAGAL: Library Supabase belum dimuat. Pastikan tag script Supabase ada DI ATAS script koneksi.js di HTML.");
}
