const SUPABASE_URL =
"https://bnxozhstejdlzspdttzf.supabase.co";


const SUPABASE_KEY =
"sb_publishable_yP_6Nu8y65sdiTstPRkO8g_Rgx55j_p";


const supabaseClient =
supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);


let currentUser="";