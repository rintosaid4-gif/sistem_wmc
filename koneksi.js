// File koneksi pusat - ganti di sini aja, semua halaman ikut berubah
const SUPABASE_URL = "https://triegfkonjsixzhbyqte.supabase.co";
const SUPABASE_KEY = "sb_publishable_7F5OWpb0w_scr-d5W-S7iQ_dqAMTbpI";
const SUPABASE_ANON_KEY = SUPABASE_KEY;
var supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
window.supabaseClient = supabaseClient;
