import { createClient } from
    "https://esm.sh/@supabase/supabase-js@2";
const SUPABASE_URL = "https://ndkbbwuwxeuectaaapso.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_0y2t_YsSeWukVoWGthlLWg_PaLxhtvu";
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
console.log("¡Biblioteca de Supabase cargada!");




