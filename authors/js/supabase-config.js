// Add your Supabase Project URL and Publishable key. Never use service_role here.
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
const SUPABASE_URL = 'https://ehtowrvqkjymqggmmqjx.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_xKKs_CoegzhSnq0O94jhUA_XTyqFysa';
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
