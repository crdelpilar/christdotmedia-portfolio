// Copies every image that still loads from Webflow into Supabase Storage
// (bucket "portfolio-uploads") and points the site at the new copies.
//
// Run once, from the project folder, after running the SQL migrations:
//   node scripts/copy-webflow-images.mjs
//
// It reads your keys from .env.local in the project folder.
// Safe to run again: anything already moved is skipped.

import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

// Read .env.local ourselves so it works however the file was saved
// (Windows line endings, UTF-8 with BOM, UTF-16 from PowerShell, quotes,
// spaces around "=", or "export " in front).
function loadEnvFile(file) {
  if (!existsSync(file)) return false;
  const buf = readFileSync(file);
  let text;
  if (buf[0] === 0xff && buf[1] === 0xfe) text = buf.toString("utf16le");
  else if (buf[0] === 0xfe && buf[1] === 0xff) text = Buffer.from(buf).swap16().toString("utf16le");
  else text = buf.toString("utf8");
  text = text.replace(/^\uFEFF/, "");
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "");
    }
    if (!process.env[m[1]]) process.env[m[1]] = value;
  }
  return true;
}

const envPath = resolve(process.cwd(), ".env.local");
const found = loadEnvFile(envPath);

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// The secret key (sb_secret_...) or the older service_role key both work.
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error(found ? `Read ${envPath}` : `Could not find ${envPath}. Run this from the project folder.`);
  console.error(`NEXT_PUBLIC_SUPABASE_URL: ${url ? "found" : "MISSING"}`);
  console.error(`SUPABASE_SERVICE_ROLE_KEY: ${key ? "found" : "MISSING (put your sb_secret_ key here)"}`);
  const names = Object.keys(process.env).filter((n) => n.includes("SUPABASE"));
  if (names.length) console.error(`Supabase names it did see: ${names.join(", ")}`);
  process.exit(1);
}

const BUCKET = "portfolio-uploads";
const WEBFLOW = "website-files.com";
const supabase = createClient(url, key, { auth: { persistSession: false } });

async function ensureBucket() {
  const { data } = await supabase.storage.getBucket(BUCKET);
  if (!data) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
    if (error) throw new Error(`Could not create bucket: ${error.message}`);
  }
}

async function copy(src) {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${src}`);
  const type = res.headers.get("content-type") ?? "application/octet-stream";
  const name = decodeURIComponent(new URL(src).pathname.split("/").pop())
    .replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `webflow/${name}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, Buffer.from(await res.arrayBuffer()), { contentType: type, upsert: true });
  if (error) throw new Error(`Upload failed for ${name}: ${error.message}`);
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

await ensureBucket();
let moved = 0;

const { data: items, error } = await supabase
  .from("portfolio_items")
  .select("id, url, poster_url");
if (error) throw new Error(error.message);

for (const item of items) {
  for (const field of ["url", "poster_url"]) {
    const value = item[field];
    if (!value || !value.includes(WEBFLOW)) continue;
    const newUrl = await copy(value);
    await supabase.from("portfolio_items").update({ [field]: newUrl }).eq("id", item.id);
    console.log(`Moved ${value.split("/").pop()}`);
    moved++;
  }
}

const { data: settings } = await supabase.from("site_settings").select("*").single();
for (const field of ["case_image", "portrait_url"]) {
  const value = settings?.[field];
  if (!value || !value.includes(WEBFLOW)) continue;
  const newUrl = await copy(value);
  await supabase.from("site_settings").update({ [field]: newUrl }).eq("id", 1);
  console.log(`Moved ${value.split("/").pop()}`);
  moved++;
}

console.log(moved ? `Done. Moved ${moved} image(s) to Supabase.` : "Nothing left on Webflow.");
