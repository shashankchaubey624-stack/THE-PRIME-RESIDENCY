import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials missing. Please check your environment variables.');
}

export const supabase = createClient(
  supabaseUrl || 'https://eqrdmszhnlougrpusyzg.supabase.co',
  supabaseAnonKey || 'sb_publishable_3ic2I5FA10TmxGrQINRoNw_R-iQ_bNE'
);
