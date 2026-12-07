// Copies every image that still loads from Webflow into Supabase Storage
// (bucket "portfolio-uploads") and points the site at the new copies.
//
// Run once, from the project folder, after running the SQL migrations:
//   node --env-file=.env.local scripts/copy-webflow-images.mjs
//
// Safe to run again: anything already moved is skipped.

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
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
