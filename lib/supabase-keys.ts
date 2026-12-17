/**
 * Supabase keys — supports both formats:
 *  - new keys (recommended): sb_publishable_... and sb_secret_...
 *  - legacy keys (being retired by Supabase in early 2027): anon and service_role (JWT "eyJ...")
 *
 * Variable names accepted (the new name wins when both are set):
 *  - public key : NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY  or  NEXT_PUBLIC_SUPABASE_ANON_KEY
 *  - secret key : SUPABASE_SECRET_KEY                   or  SUPABASE_SERVICE_ROLE_KEY
 *
 * This file contains no secret and is safe to import in browser components.
 * NEXT_PUBLIC_* variables are written literally so Next.js can inline them in the browser bundle.
 */
import { assertTestSupabaseUrl, isProductionDeployment } from "@/lib/isolation";

function strip(value: string | undefined) {
  return (value || "").replace(/[\s​-‍﻿]/g, "");
}

export function supabaseUrl() {
  const url = strip(process.env.NEXT_PUBLIC_SUPABASE_URL);
  assertTestSupabaseUrl(url); // test copies: noirgild-test only, production database refused
  return url;
}

/** True when a value is a server-only key (sb_secret_ or a legacy service_role JWT). */
export function looksLikeSecretKey(value: string) {
  if (value.startsWith("sb_secret_")) return true;
  if (value.startsWith("eyJ")) {
    try {
      const payload = value.split(".")[1] || "";
      const json = typeof atob === "function" ? atob(payload.replace(/-/g, "+").replace(/_/g, "/")) : Buffer.from(payload, "base64").toString("utf8");
      return /"role"\s*:\s*"service_role"/.test(json);
    } catch {
      return false;
    }
  }
  return false;
}

/**
 * Test isolation: outside production (Vercel preview, your computer) ONLY the new-format keys
 * NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / SUPABASE_SECRET_KEY are read. The production project still uses
 * the legacy names (anon / service_role), so a preview that inherits production variables can never
 * reach the production database. NEXT_PUBLIC_VERCEL_ENV is inlined at build time, so this also works in the browser.
 * TODO when production moves to the new keys: keep production on its own values and re-check this rule.
 */
function legacyAllowed() {
  return isProductionDeployment();
}

/** Public key (browser + server). Refuses a secret key, which would otherwise be exposed in the browser. */
export function supabasePublicKey() {
  const key = strip(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || (legacyAllowed() ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : ""));
  if (key && looksLikeSecretKey(key)) {
    throw new Error("Supabase: a SECRET key was put in a NEXT_PUBLIC_ variable. Use the publishable (or anon) key there.");
  }
  return key;
}

/** Secret key (server only). */
export function supabaseSecretKey() {
  const key = strip(process.env.SUPABASE_SECRET_KEY || (legacyAllowed() ? process.env.SUPABASE_SERVICE_ROLE_KEY : ""));
  if (!legacyAllowed() && key && !key.startsWith("sb_secret_")) {
    throw new Error("Supabase (test copy): SUPABASE_SECRET_KEY must be the sb_secret_ key of the TEST project.");
  }
  if (key.startsWith("sb_publishable_")) {
    throw new Error("Supabase: the publishable key was put in SUPABASE_SECRET_KEY. Use the secret key (sb_secret_...) there.");
  }
  return key;
}

export function hasSupabasePublic() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || (legacyAllowed() && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)));
}

export function hasSupabaseSecret() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && (process.env.SUPABASE_SECRET_KEY || (legacyAllowed() && process.env.SUPABASE_SERVICE_ROLE_KEY)));
}
