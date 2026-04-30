import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE    _SUPABASE_URL!;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);
