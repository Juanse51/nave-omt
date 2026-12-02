-- Nave OMT People: base de datos para la versión de Vercel.
-- Ejecuta este script una vez en Supabase: SQL Editor > New query > Run.

-- Guarda escritorios, carteles, enlaces de salas y pizarras.
create table if not exists public.kv (
  path text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Para que los borrados (liberar escritorio) lleguen en tiempo real.
alter table public.kv replica identity full;

-- Acceso con la clave pública (anon). Cualquiera con el enlace de la nave puede leer y escribir.
alter table public.kv enable row level security;
drop policy if exists "kv leer" on public.kv;
drop policy if exists "kv crear" on public.kv;
drop policy if exists "kv cambiar" on public.kv;
drop policy if exists "kv borrar" on public.kv;
create policy "kv leer" on public.kv for select to anon using (true);
create policy "kv crear" on public.kv for insert to anon with check (true);
create policy "kv cambiar" on public.kv for update to anon using (true) with check (true);
create policy "kv borrar" on public.kv for delete to anon using (true);

-- Avisos en vivo cuando cambia algo.
do $$ begin
  alter publication supabase_realtime add table public.kv;
exception when duplicate_object then null;
end $$;
