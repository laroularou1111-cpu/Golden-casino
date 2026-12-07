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

async function usernameEmail(username: string): Promise<string> {
  const normalized = username.toLocaleLowerCase();
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(normalized),
  );
  const hex = Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  return "u-" + hex.slice(0, 40) + "@login.goldencasino.invalid";
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  try {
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
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return reply({ error: "Invalid session." }, 401);

    const adminClient = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: callerProfile, error: profileError } = await adminClient
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .maybeSingle();

    if (profileError) return reply({ error: "Could not verify administrator profile: " + profileError.message }, 500);
    if (callerProfile?.role !== "admin") {
      return reply({ error: "Administrator access required." }, 403);
    }

    let body: { username?: unknown; password?: unknown };
    try {
      body = await request.json();
    } catch {
      return reply({ error: "Invalid request body." }, 400);
    }

    const username = cleanUsername(body.username);
    const password = typeof body.password === "string" ? body.password : "";
    if (username.length < 2 || username.length > 32 || !/^[\\p{L}\\p{N}_.-]+$/u.test(username)) {
      return reply({ error: "Username must be 2–32 characters and use only letters, numbers, dots, underscores, or hyphens." }, 400);
    }
    if (password.length < 8 || password.length > 72) {
      return reply({ error: "Password must be 8–72 characters." }, 400);
    }

    const { data: existing, error: lookupError } = await adminClient
      .from("profiles")
      .select("id")
      .eq("username", username)
      .maybeSingle();
    if (lookupError) return reply({ error: "Could not check username: " + lookupError.message }, 500);
    if (existing) return reply({ error: "This username is already in use. Choose another username." }, 409);

    const email = await usernameEmail(username);
    const { data: created, error: createError } = await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { username },
    });

    if (createError || !created.user) {
      const message = createError?.message || "Supabase did not return a created user.";
      const status = /already|exists|registered/i.test(message) ? 409 : 400;
      return reply({ error: "Could not create player account: " + message }, status);
    }

    return reply({ ok: true, username, user_id: created.user.id }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    return reply({ error: message }, 500);
  }
});
