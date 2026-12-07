-- v2 design: starter content, copied from the v2 static site.
-- Only fills things that are still empty or still on the original defaults,
-- so it never overwrites anything you've already edited in the admin panel.
-- The photos still point at Webflow. Run scripts/copy-webflow-images.mjs
-- afterwards to move them into Supabase Storage.

-- ── Site text ───────────────────────────────────────────────────────
update public.site_settings set hero_lede = '[One or two sentences about you and your work.]'
  where hero_lede = 'Photographer. Motion designer. Marketer. Based in Florida.';
update public.site_settings set about_lede = '[Opening line about you.]'
  where about_lede = 'I help brands and people communicate clearly through visual media.';
update public.site_settings set about_p1 = '[A short paragraph or two about your background and how you work.]'
  where about_p1 = '';
update public.site_settings set instagram = 'https://www.instagram.com/chrisdotmedia/'
  where instagram = '';
update public.site_settings set linkedin = 'https://www.linkedin.com/in/christiandelpilar/'
  where linkedin = '';
update public.site_settings set case_image = 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/6924ae95e4112d2af58207f2_Copy%20of%20Charity%20Water%20Landing%20Page%20Template.jpg'
  where case_image = '';

-- ── Portfolio items (only if there are none yet) ────────────────────
insert into public.portfolio_items (category, title, media_type, url, display_order)
select v.category, v.title, 'image', v.url, v.display_order
from (values
  ('photo',     '[Photo title]',   'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/69110f3a0fc3758184346487_fd6ed97bc2585244f1d85431d14163cf_REY01678.jpg', 0),
  ('photo',     '[Photo title]',   'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/69115720d530f007678e1ac6_Control-V%20(24).png', 1),
  ('photo',     '[Photo title]',   'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/691155dc21c474113b6d5be0_Control-V%20(22).png', 2),
  ('photo',     '[Photo title]',   'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/69113c354a5e81a6b4fad88a_Control-V%20(21).png', 3),
  ('photo',     '[Photo title]',   'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/69110501464ab03718202e35_harrypotter.png', 4),
  ('graphic',   '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692b94e07bddf5c8a35cb95c_Control-V%20(32).png', 0),
  ('graphic',   '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692b979b04f854c67365d4ff_Control-V%20(33).png', 1),
  ('graphic',   '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c73514be8fbc0f68b7dc3_DelPilar_DesignerPresentation1-01.png', 2),
  ('graphic',   '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c73525a3938e08bfda188_DelPilar_DesignerPresentation2-01.png', 3),
  ('motion',    '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c737c52103b126b88ccfc_Control-V%20(36).png', 0),
  ('marketing', '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c743ca16c5dfb47723853_Control-V%20(37).png', 0),
  ('marketing', '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c7b3eaf4347bd76f32cc2_Control-V%20(38).png', 1),
  ('marketing', '[Project title]', 'https://cdn.prod.website-files.com/68ffc6320cfb11f6272bab8d/692c7b3dd7bea7f2504410f5_Control-V%20(39).png', 2)
) as v(category, title, url, display_order)
where not exists (select 1 from public.portfolio_items);

-- ── Storage bucket for images ───────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('portfolio-uploads', 'portfolio-uploads', true)
on conflict (id) do nothing;
