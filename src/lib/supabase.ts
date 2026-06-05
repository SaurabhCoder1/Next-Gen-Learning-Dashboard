import { createClient } from '@supabase/supabase-js';

// ⚠️ यहाँ बिना किसी स्पेस के, सीधे अपनी चाबियाँ पेस्ट करें:
const supabaseUrl = 'https://your-project-id.supabase.co'; // यहाँ अपनी असली Supabase URL डालें (अंत में '/' न हो)
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'; // यहाँ अपनी असली बहुत लंबी Anon Key डालें

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false
  }
});