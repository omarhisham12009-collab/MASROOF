// Replace these two placeholders with your Supabase project values.
// Supabase Dashboard → Project Settings → API → Project URL and anon/public key.
// The anon key is intended for browser use; never put a service_role key here.
window.MASROOF_SUPABASE_URL = 'https://kgznlfsingxjqelfgyki.supabase.co';
window.MASROOF_SUPABASE_ANON_KEY = 'sb_publishable_zvB0L5prKPIYgcmqDdb1JQ_dT5DctoH';
if (window.supabase && window.MASROOF_SUPABASE_URL.startsWith('https://') && !window.MASROOF_SUPABASE_ANON_KEY.startsWith('YOUR_')) {
  window.masroofSupabase = window.supabase.createClient(window.MASROOF_SUPABASE_URL, window.MASROOF_SUPABASE_ANON_KEY);
}
