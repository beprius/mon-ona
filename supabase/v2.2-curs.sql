-- =====================================================================
-- El món de l'Ona · v2.2: curs de l'infant a la taula `children`
-- Executeu-ho una vegada a Supabase → SQL Editor → New query → Run.
-- Es pot tornar a executar sense problemes. No esborra ni canvia cap dada:
-- només afegeix la columna `grade` i fa que la llista de l'administrador mostri el curs.
-- Si no s'executa, l'app funciona igual (el curs es desa dins del progrés de cada infant).
-- =====================================================================

alter table public.children add column if not exists grade text
  check (grade is null or grade in ('i3', 'i4', 'i5', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'));

-- La funció canvia les columnes que retorna: cal esborrar-la i tornar-la a crear.
drop function if exists public.admin_list_children();
create or replace function public.admin_list_children()
returns table (id uuid, name text, gender text, grade text, parent_email text, saved_at timestamptz, created_at timestamptz)
language sql stable security definer
set search_path = public
as $$
  select c.id, c.name, c.gender, c.grade, u.email::text, p.saved_at, c.created_at
  from public.children c
  join auth.users u on u.id = c.parent_id
  left join public.progress p on p.child_id = c.id
  where public.is_admin()
  order by u.email, c.name;
$$;
revoke all on function public.admin_list_children() from public, anon;
grant execute on function public.admin_list_children() to authenticated;
