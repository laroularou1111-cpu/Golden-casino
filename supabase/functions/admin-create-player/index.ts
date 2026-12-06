import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function cleanUsername(value: unknown): string {
  return typeof value === "string" ? value.trim().normalize("NFKC") : "";
}

function usernameEmail(username: string): string {
  return username.toLowerCase() + "@login.goldenroyale.invalid";
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceRoleKey) {
    return reply({ error: "Server configuration is incomplete." }, 500);
  }

  const authorization = request.headers.get("Authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return reply({ error: "Sign-in required." }, 401);

  const authClient = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !authData.user) return reply({ error: "Invalid session." }, 401);

  const adminClient = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  // Read the caller's profile with the caller's JWT so RLS evaluates the
  // signed-in administrator. Do not rely on a misconfigured service-role
  // key for ordinary profile authorization checks.
  const { data: callerProfile, error: profileError } = await authClient
    .from("profiles")
    .select("role")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Administrator profile lookup failed:", profileError.message);
    return reply({ error: "Could not verify administrator profile: " + profileError.message }, 500);
  }
  if (!callerProfile) {
    console.error("No profile row for authenticated user:", authData.user.id);
    return reply({ error: "No profile exists for the signed-in administrator account. Verify the profile ID matches the authenticated account." }, 403);
  }
  if (callerProfile.role !== "admin") {
    console.error("Authenticated account lacks admin role:", authData.user.id, callerProfile.role);
    return reply({ error: "The signed-in account is not marked admin in this Supabase project. Current role: " + String(callerProfile.role) }, 403);
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid request body." }, 400);
  }

  const username = cleanUsername(body.username);
  const password = typeof body.password === "string" ? body.password : "";
  if (username.length < 2 || username.length > 32 || !/^[\p{L}\p{N}_.-]+$/u.test(username)) {
    return reply({ error: "Username must be 2–32 characters and use only letters, numbers, dots, underscores, or hyphens." }, 400);
  }
  if (password.length < 8 || password.length > 72) {
    return reply({ error: "Password must be 8–72 characters." }, 400);
  }

  const { data: existingProfile, error: existingError } = await authClient
    .from("profiles")
    .select("id")
    .ilike("username", username)
    .maybeSingle();

  if (existingError) {
    console.error("Player duplicate check failed:", existingError.message);
    return reply({ error: "Could not verify whether this username is available." }, 500);
  }
  if (existingProfile) {
    return reply({ error: "This username is already in use. Choose another username." }, 409);
  }

  const email = usernameEmail(username);
  const { data: created, error: createError } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { username },
  });

  if (createError || !created.user) {
    console.error("Player account creation failed:", createError?.message || "No user returned");
    const message = createError?.message || "The authentication service did not return a new user.";
    return reply({ error: message }, 400);
  }

  return reply({ ok: true, username, user_id: created.user.id }, 201);
});
