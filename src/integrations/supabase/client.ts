import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
  ?? "https://zubfyzwcaxpnsbbnvpex.supabase.co";

const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
  ?? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1YmZ5endjYXhwbnNiYm52cGV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc2NzE1NDEsImV4cCI6MjA2MzI0NzU0MX0.IbIs6AErVduWPK83qist_MVeHeU61BHxxEInHuDySxY";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
