-- =====================================================================
-- Bitweg: Ausschnitt fuer animierte GIFs
-- Einmal im Supabase SQL Editor ausfuehren (nach 09). Kann erneut laufen.
--
-- GIFs werden wie Fotos zugeschnitten, aber nicht neu gerendert (sonst Standbild).
-- Der gewaehlte Ausschnitt haengt an der Adresse: ".../bild.gif#c=sx,sy,sw,sh".
-- Diese Datei erlaubt den Zusatz "#c=..." in den Pruefregeln aus 09.
-- =====================================================================

alter table public.profiles drop constraint if exists profiles_avatar_ok;
alter table public.profiles add constraint profiles_avatar_ok check (avatar is null
  or (char_length(avatar) < 150000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(avatar) < 300 and avatar ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/u/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif(#c=[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7})?$')));
alter table public.profiles drop constraint if exists profiles_banner_ok;
alter table public.profiles add constraint profiles_banner_ok check (banner is null
  or (char_length(banner) < 600000 and banner ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(banner) < 300 and banner ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/u/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif(#c=[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7})?$')));

alter table public.groups drop constraint if exists groups_avatar_ok;
alter table public.groups add constraint groups_avatar_ok check (avatar is null
  or (char_length(avatar) < 150000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(avatar) < 300 and avatar ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/g/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif(#c=[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7})?$')));
alter table public.groups drop constraint if exists groups_banner_ok;
alter table public.groups add constraint groups_banner_ok check (banner is null
  or (char_length(banner) < 600000 and banner ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(banner) < 300 and banner ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/g/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif(#c=[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7},[0-9.]{1,7})?$')));
