/**
 * Build-time safety: never ship a Supabase SECRET key in a NEXT_PUBLIC_ variable
 * (those are copied into the browser bundle).
 */
for (const name of ["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_ANON_KEY"]) {
  const value = (process.env[name] || "").trim();
  let secret = value.startsWith("sb_secret_");
  if (!secret && value.startsWith("eyJ")) {
    try {
      secret = /"role"\s*:\s*"service_role"/.test(Buffer.from(value.split(".")[1] || "", "base64").toString("utf8"));
    } catch {}
  }
  if (secret) {
    throw new Error(`${name} contains a Supabase SECRET key. Put the publishable (or anon) key there; the secret key goes in SUPABASE_SECRET_KEY.`);
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["sharp"],
  },
};

export default nextConfig;
