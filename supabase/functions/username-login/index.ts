import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-api-version, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceRoleKey) return reply({ error: "Server configuration is incomplete." }, 500);

  let body: { username?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return reply({ error: "Invalid request body." }, 400); }

  const username = typeof body.username === "string" ? body.username.trim().normalize("NFKC") : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[\p{L}\p{N}_.-]{2,32}$/u.test(username) || password.length < 8 || password.length > 72) {
    return reply({ error: "Invalid username or password." }, 400);
  }

  const adminClient = createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: profile, error: lookupError } = await adminClient
    .from("profiles")
    .select("email")
    .eq("username", username)
    .maybeSingle();
  if (lookupError) {
    console.error("Username login lookup failed:", lookupError.message);
    return reply({ error: "Login is temporarily unavailable." }, 500);
  }
  if (!profile?.email) return reply({ error: "Invalid username or password." }, 401);

  const authClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await authClient.auth.signInWithPassword({ email: profile.email, password });
  if (error || !data.session) return reply({ error: "Invalid username or password." }, 401);

  return reply({ ok: true, session: { access_token: data.session.access_token, refresh_token: data.session.refresh_token } });
});
