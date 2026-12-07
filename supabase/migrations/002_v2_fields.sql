-- v2 design: new editable text fields for the admin panel.
-- Safe to run more than once.

alter table public.site_settings
  add column if not exists photography_intro text not null default '[A sentence or two about your photography: what you shoot and why.]',
  add column if not exists case_image        text not null default '',
  add column if not exists case_summary      text not null default '[One sentence on what the project was.]',
  add column if not exists case_brief        text not null default '[The brief. What was the problem, and who was it for?]',
  add column if not exists case_approach     text not null default '[Your approach. What did you change, and why?]',
  add column if not exists case_takeaway     text not null default '[What you learned, in one or two sentences.]',
  add column if not exists portrait_url      text not null default '',
  add column if not exists contact_text      text not null default '[A line inviting people to reach out.]';

-- No email until a real one exists. The site hides email links while this is blank.
alter table public.site_settings alter column email set default '';
update public.site_settings set email = '' where email = 'hello@chrisdotmedia.com';
