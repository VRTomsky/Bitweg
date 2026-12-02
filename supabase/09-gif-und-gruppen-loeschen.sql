-- =====================================================================
-- Bitweg: animierte GIFs als Profil- und Titelbild, Gruppen loeschen
-- Einmal im Supabase SQL Editor ausfuehren (nach 04 und 06). Kann erneut laufen.
--
-- GIFs:
--  - Normale Bilder (JPG, PNG, WebP) werden weiter zugeschnitten und als kleines JPEG
--    direkt im Profil gespeichert (wie bisher).
--  - Ein GIF wuerde dabei zum Standbild. GIFs landen deshalb unveraendert im oeffentlichen
--    Speicher "media" (hoechstens 2 MB). Im Profil steht dann nur der Link darauf.
--  - Hochladen: eigene Bilder unter u/<eigene-id>/, Gruppenbilder unter g/<gruppe>/
--    nur Gruender und Gruppen-Admins.
--
-- Gruppen loeschen: der Gruender (wie bisher) und zusaetzlich der Bitweg-Admin
-- (Tabelle app_admins aus 06), solange er Mitglied der Gruppe ist.
-- =====================================================================

-- ---------------------------------------------------------------- Speicher "media"

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 2097152, array['image/gif'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Darf dieser Nutzer in diesen Ordner schreiben?
create or replace function public.media_can_write(path text) returns boolean
language sql stable security definer set search_path = public as $$
  select case (storage.foldername(path))[1]
    when 'u' then (storage.foldername(path))[2] = auth.uid()::text
    when 'g' then public.is_group_admin(public.try_uuid((storage.foldername(path))[2]), auth.uid())
    else false
  end;
$$;
revoke execute on function public.media_can_write(text) from public, anon;
grant execute on function public.media_can_write(text) to authenticated;

drop policy if exists media_upload on storage.objects;
create policy media_upload on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.media_can_write(name));
drop policy if exists media_update on storage.objects;
create policy media_update on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.media_can_write(name));
drop policy if exists media_delete on storage.objects;
create policy media_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.media_can_write(name));

-- ---------------------------------------------------------------- Profile: JPEG wie bisher oder GIF-Link

-- alte Pruefregeln fuer avatar/banner entfernen (Namen hat Postgres beim Anlegen vergeben)
do $$
declare c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.profiles'::regclass and contype = 'c'
      and (pg_get_constraintdef(oid) ilike '%avatar%' or pg_get_constraintdef(oid) ilike '%banner%')
  loop
    execute format('alter table public.profiles drop constraint %I', c.conname);
  end loop;
end;
$$;

alter table public.profiles add constraint profiles_avatar_ok check (avatar is null
  or (char_length(avatar) < 150000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(avatar) < 300 and avatar ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/u/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif$')));
alter table public.profiles add constraint profiles_banner_ok check (banner is null
  or (char_length(banner) < 600000 and banner ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(banner) < 300 and banner ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/u/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif$')));

-- ---------------------------------------------------------------- Gruppen: dasselbe

alter table public.groups drop constraint if exists groups_avatar_ok;
alter table public.groups add constraint groups_avatar_ok check (avatar is null
  or (char_length(avatar) < 150000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(avatar) < 300 and avatar ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/g/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif$')));
alter table public.groups drop constraint if exists groups_banner_ok;
alter table public.groups add constraint groups_banner_ok check (banner is null
  or (char_length(banner) < 600000 and banner ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  or (char_length(banner) < 300 and banner ~ ('^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/media/g/' || id::text || '/[A-Za-z0-9._-]{1,80}\.gif$')));

-- ---------------------------------------------------------------- Gruppen loeschen

drop policy if exists groups_delete on public.groups;
create policy groups_delete on public.groups for delete to authenticated
  using (owner = auth.uid() or (public.is_app_admin() and public.is_group_member(id, auth.uid())));
grant delete on public.groups to authenticated;
