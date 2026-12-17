import { createClient } from "@supabase/supabase-js";
  
const supabaseUrl = "https://dztvufdyxlgjrkocxjvh.supabase.co";
const supabaseKey = "sb_publishable_uxOoYaRgsCAn213vyAkQsg_e6-_sFfx";
  
export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getUserName() {
  const { data: { user }, error } = await supabase.auth.getUser();

  return user.user_metadata.name
}