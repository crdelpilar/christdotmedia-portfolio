-- Adds the v2 starter photos alongside items you already have.
-- New ones go after your existing items in each category. Safe to run twice.
insert into public.portfolio_items (category, title, media_type, url, display_order)
select v.category, v.title, 'image', v.url,
  coalesce((select max(p.display_order) from public.portfolio_items p where p.category = v.category), -1) + 1 + v.display_order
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
where not exists (select 1 from public.portfolio_items p where p.url = v.url);