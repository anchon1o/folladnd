-- ============================================================
-- Libro de Heroes · nube (prefixo dnd_), proxecto «cousas»
-- Sen contas: cada libro ten unha clave longa; aquí só se garda a súa pegada.
-- As táboas están pechadas (RLS sen políticas): só se entra polas funcións.
-- ============================================================
create table if not exists public.dnd_libros(
  id uuid primary key default gen_random_uuid(), pegada text not null unique,
  creado timestamptz not null default now(), visto timestamptz not null default now());
create table if not exists public.dnd_follas(
  libro uuid not null references public.dnd_libros(id) on delete cascade, id text not null,
  nome text not null default '', data jsonb not null, retrato text not null default '',
  rev int not null default 1, borrado timestamptz, actualizado timestamptz not null default now(),
  primary key(libro,id));
create table if not exists public.dnd_versions(
  libro uuid not null, folla text not null, rev int not null, data jsonb not null, feito timestamptz not null default now(),
  primary key(libro,folla,rev), foreign key(libro,folla) references public.dnd_follas(libro,id) on delete cascade);
create table if not exists public.dnd_partidas(
  codigo text primary key, nome text not null default '', escudo int not null default 0,
  master uuid not null references public.dnd_libros(id) on delete cascade,
  estado jsonb not null default '{}', grupo jsonb not null default '{}', segredo jsonb not null default '{}',
  rev bigint not null default 1, creado timestamptz not null default now(), actualizado timestamptz not null default now());
create index if not exists dnd_partidas_master on public.dnd_partidas(master);
create table if not exists public.dnd_asentos(
  partida text not null references public.dnd_partidas(codigo) on delete cascade,
  libro uuid not null references public.dnd_libros(id) on delete cascade, folla text not null,
  resumo jsonb not null default '{}', actualizado timestamptz not null default now(), primary key(partida,libro,folla));
create index if not exists dnd_asentos_libro on public.dnd_asentos(libro);
create table if not exists public.dnd_tiradas(
  id bigint generated always as identity primary key,
  partida text not null references public.dnd_partidas(codigo) on delete cascade,
  quen text not null, que jsonb not null, feito timestamptz not null default now());
create index if not exists dnd_tiradas_partida on public.dnd_tiradas(partida,id desc);
alter table public.dnd_libros enable row level security;
alter table public.dnd_follas enable row level security;
alter table public.dnd_versions enable row level security;
alter table public.dnd_partidas enable row level security;
alter table public.dnd_asentos enable row level security;
alter table public.dnd_tiradas enable row level security;
revoke all on public.dnd_libros,public.dnd_follas,public.dnd_versions,public.dnd_partidas,public.dnd_asentos,public.dnd_tiradas from anon,authenticated;

-- ---------- internas ----------
create or replace function public.dnd__libro(p_clave text) returns uuid language plpgsql security definer set search_path='' as $$
declare v uuid;
begin
  if p_clave is null or length(p_clave)<16 or length(p_clave)>64 then raise exception 'clave_mala'; end if;
  update public.dnd_libros set visto=now() where pegada=encode(sha256(convert_to(p_clave,'UTF8')),'hex') returning id into v;
  if v is null then raise exception 'sen_libro'; end if;
  return v;
end $$;
create or replace function public.dnd__dentro(p_libro uuid,p_codigo text) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.dnd_partidas where codigo=p_codigo and master=p_libro)
      or exists(select 1 from public.dnd_asentos where partida=p_codigo and libro=p_libro) $$;
create or replace function public.dnd__codigo() returns text language sql volatile set search_path='' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789',1+(get_byte(b,i)%31),1),'')
  from (select uuid_send(gen_random_uuid()) b) x, unnest(array[0,1,2,3,4,5]) i $$;

-- ---------- libro ----------
create or replace function public.dnd_crea(p_clave text) returns boolean language plpgsql security definer set search_path='' as $$
begin
  if p_clave is null or length(p_clave)<16 or length(p_clave)>64 then raise exception 'clave_mala'; end if;
  if (select count(*) from public.dnd_libros where creado>now()-interval '1 hour')>=300 then raise exception 'moitos_libros'; end if;
  if pg_total_relation_size('public.dnd_follas')+pg_total_relation_size('public.dnd_versions')>157286400 then raise exception 'nube_chea'; end if;
  insert into public.dnd_libros(pegada) values(encode(sha256(convert_to(p_clave,'UTF8')),'hex')) on conflict do nothing;
  return true;
end $$;
create or replace function public.dnd_lista(p_clave text) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin
  delete from public.dnd_follas where libro=v and borrado<now()-interval '60 days';
  return (select coalesce(jsonb_agg(jsonb_build_object('id',id,'nome',nome,'cls',data->>'cls','lv',data->>'level','rev',rev,'borrado',borrado,'t',actualizado) order by actualizado desc),'[]') from public.dnd_follas where libro=v);
end $$;
create or replace function public.dnd_le(p_clave text,p_id text) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin return (select jsonb_build_object('id',id,'rev',rev,'data',data,'retrato',retrato) from public.dnd_follas where libro=v and id=p_id); end $$;
-- p_base: revisión que tiña o aparello. Se outro aparello gardou antes, devolve conflito sen tocar nada.
create or replace function public.dnd_garda(p_clave text,p_id text,p_base int,p_data jsonb,p_retrato text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); f public.dnd_follas; n int;
begin
  if p_id is null or length(p_id) not between 1 and 64 or jsonb_typeof(p_data)<>'object' then raise exception 'folla_mala'; end if;
  if length(p_data::text)>700000 or length(coalesce(p_retrato,''))>700000 then raise exception 'folla_grande'; end if;
  perform 1 from public.dnd_libros where id=v for update;
  select * into f from public.dnd_follas where libro=v and id=p_id for update;
  if f.id is null then
    if (select count(*) from public.dnd_follas where libro=v)>=80 or (select coalesce(sum(pg_column_size(data)+pg_column_size(retrato)),0) from public.dnd_follas where libro=v)>12000000 then raise exception 'libro_cheo'; end if;
    insert into public.dnd_follas(libro,id,nome,data,retrato) values(v,p_id,left(coalesce(p_data->>'name',''),120),p_data,coalesce(p_retrato,''));
    return jsonb_build_object('ok',true,'rev',1);
  end if;
  if f.rev<>coalesce(p_base,0) then return jsonb_build_object('conflito',true,'rev',f.rev); end if;
  -- unha versión de reserva cada media hora de xogo, ata dez
  if f.data is distinct from p_data and not exists(select 1 from public.dnd_versions where libro=v and folla=p_id and feito>now()-interval '30 minutes') then
    insert into public.dnd_versions(libro,folla,rev,data) values(v,p_id,f.rev,f.data) on conflict do nothing;
    delete from public.dnd_versions where libro=v and folla=p_id and rev not in(select rev from public.dnd_versions where libro=v and folla=p_id order by rev desc limit 10);
  end if;
  n:=f.rev+1;
  update public.dnd_follas set nome=left(coalesce(p_data->>'name',''),120),data=p_data,retrato=coalesce(p_retrato,retrato),rev=n,borrado=null,actualizado=now() where libro=v and id=p_id;
  return jsonb_build_object('ok',true,'rev',n);
end $$;
create or replace function public.dnd_borra(p_clave text,p_id text,p_volver boolean default false) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); n int;
begin
  update public.dnd_follas set borrado=case when p_volver then null else now() end,rev=rev+1 where libro=v and id=p_id returning rev into n;
  if not p_volver then
    update public.dnd_partidas set rev=rev+1 where codigo in(select partida from public.dnd_asentos where libro=v and folla=p_id);
    delete from public.dnd_asentos where libro=v and folla=p_id;
  end if;
  return jsonb_build_object('rev',n);
end $$;
create or replace function public.dnd_historial(p_clave text,p_id text,p_rev int default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin
  if p_rev is not null then return (select data from public.dnd_versions where libro=v and folla=p_id and rev=p_rev); end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('rev',rev,'t',feito,'lv',data->>'level','pv',(data->>'hpCur')||'/'||(data->>'hpMax')) order by rev desc),'[]') from public.dnd_versions where libro=v and folla=p_id);
end $$;

-- borra o libro enteiro da nube (follas, versións e partidas das que é máster)
create or replace function public.dnd_esquece(p_clave text) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin delete from public.dnd_libros where id=v; return true; end $$;

-- ---------- partidas ----------
create or replace function public.dnd_partida_crea(p_clave text,p_nome text,p_escudo int) returns text language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); c text;
begin
  if (select count(*) from public.dnd_partidas where master=v)>=20 then raise exception 'moitas_partidas'; end if;
  loop c:=public.dnd__codigo(); exit when not exists(select 1 from public.dnd_partidas where codigo=c); end loop;
  insert into public.dnd_partidas(codigo,nome,escudo,master) values(c,left(coalesce(nullif(trim(p_nome),''),'A nosa partida'),60),coalesce(p_escudo,0),v);
  return c;
end $$;
create or replace function public.dnd_partida_entra(p_clave text,p_codigo text,p_folla text,p_resumo jsonb) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); c text:=upper(trim(p_codigo));
begin
  if length(p_resumo::text)>40000 or length(p_folla)>64 then raise exception 'folla_grande'; end if;
  perform 1 from public.dnd_partidas where codigo=c for update;
  if not found then raise exception 'sen_partida'; end if;
  if (select count(*) from public.dnd_asentos where partida=c)>=16 and not exists(select 1 from public.dnd_asentos where partida=c and libro=v and folla=p_folla) then raise exception 'partida_chea'; end if;
  insert into public.dnd_asentos(partida,libro,folla,resumo) values(c,v,p_folla,p_resumo)
    on conflict(partida,libro,folla) do update set resumo=excluded.resumo,actualizado=now();
  update public.dnd_partidas set rev=rev+1 where codigo=c;
  return true;
end $$;
create or replace function public.dnd_partida_sae(p_clave text,p_codigo text,p_libro uuid,p_folla text) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); m boolean:=exists(select 1 from public.dnd_partidas where codigo=p_codigo and master=v);
begin
  delete from public.dnd_asentos where partida=p_codigo and folla=p_folla and ((p_libro is null and libro=v) or (p_libro is not null and libro=p_libro and (m or libro=v)));
  if found then update public.dnd_partidas set rev=rev+1 where codigo=p_codigo; end if;
  return true;
end $$;
create or replace function public.dnd_partida_borra(p_clave text,p_codigo text) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin delete from public.dnd_partidas where codigo=p_codigo and master=v; return found; end $$;
create or replace function public.dnd_partidas_minas(p_clave text) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin return (select coalesce(jsonb_agg(jsonb_build_object('codigo',p.codigo,'nome',p.nome,'escudo',p.escudo,'master',p.master=v,'t',p.actualizado,
   'follas',(select coalesce(jsonb_agg(folla),'[]') from public.dnd_asentos where partida=p.codigo and libro=v),
   'heroes',(select coalesce(jsonb_agg(resumo->>'n' order by actualizado),'[]') from public.dnd_asentos where partida=p.codigo)) order by p.actualizado desc),'[]')
  from public.dnd_partidas p where p.master=v or exists(select 1 from public.dnd_asentos a where a.partida=p.codigo and a.libro=v)); end $$;
-- p_rev: se nada cambiou desde esa revisión devolve só {igual:true} (consulta barata, faise cada poucos segundos)
create or replace function public.dnd_partida_ve(p_clave text,p_codigo text,p_rev bigint default 0) returns jsonb language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); p public.dnd_partidas;
begin
  select * into p from public.dnd_partidas where codigo=upper(trim(p_codigo));
  if p.codigo is null or not public.dnd__dentro(v,p.codigo) then raise exception 'sen_partida'; end if;
  if p.rev=p_rev then return jsonb_build_object('igual',true); end if;
  return jsonb_build_object('codigo',p.codigo,'nome',p.nome,'escudo',p.escudo,'master',p.master=v,'estado',p.estado,'grupo',p.grupo,'rev',p.rev,'segredo',case when p.master=v then p.segredo end,
   'heroes',(select coalesce(jsonb_agg(jsonb_build_object('libro',libro,'folla',folla,'meu',libro=v,'r',resumo,'t',actualizado) order by resumo->>'n'),'[]') from public.dnd_asentos where partida=p.codigo),
   'tiradas',(select coalesce(jsonb_agg(jsonb_build_object('i',id,'q',quen,'x',que,'t',feito) order by id desc),'[]') from (select * from public.dnd_tiradas where partida=p.codigo order by id desc limit 25) z));
end $$;
create or replace function public.dnd_partida_garda(p_clave text,p_codigo text,p_grupo jsonb default null,p_estado jsonb default null,p_nome text default null,p_escudo int default null,p_segredo jsonb default null) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); m boolean:=exists(select 1 from public.dnd_partidas where codigo=p_codigo and master=v);
begin
  if not public.dnd__dentro(v,p_codigo) then raise exception 'sen_partida'; end if;
  if length(coalesce(p_grupo,'{}')::text)>120000 or length(coalesce(p_estado,'{}')::text)>120000 or length(coalesce(p_segredo,'{}')::text)>200000 then raise exception 'folla_grande'; end if;
  update public.dnd_partidas set grupo=case when jsonb_typeof(p_grupo)='object' then grupo||p_grupo else grupo end,
    estado=case when m and p_estado is not null then p_estado else estado end,
    segredo=case when m and jsonb_typeof(p_segredo)='object' then p_segredo else segredo end,
    nome=case when m and p_nome is not null then left(p_nome,60) else nome end,
    escudo=case when m and p_escudo is not null then p_escudo else escudo end,
    rev=rev+1,actualizado=now() where codigo=p_codigo and length((grupo||coalesce(p_grupo,'{}'))::text)<240000;
  return found;
end $$;
create or replace function public.dnd_resumo(p_clave text,p_folla text,p_resumo jsonb) returns int language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave); n int;
begin
  if length(p_resumo::text)>40000 then raise exception 'folla_grande'; end if;
  with a as (update public.dnd_asentos set resumo=p_resumo,actualizado=now() where libro=v and folla=p_folla and resumo is distinct from p_resumo returning partida)
  update public.dnd_partidas set rev=rev+1 where codigo in(select partida from a);
  get diagnostics n=row_count; return n;
end $$;
create or replace function public.dnd_tira(p_clave text,p_codigo text,p_quen text,p_que jsonb) returns boolean language plpgsql security definer set search_path='' as $$
declare v uuid:=public.dnd__libro(p_clave);
begin
  if length(p_que::text)>1000 then raise exception 'folla_grande'; end if;
  if not public.dnd__dentro(v,p_codigo) then raise exception 'sen_partida'; end if;
  insert into public.dnd_tiradas(partida,quen,que) values(p_codigo,left(p_quen,60),p_que);
  delete from public.dnd_tiradas where partida=p_codigo and id<(select min(id) from (select id from public.dnd_tiradas where partida=p_codigo order by id desc limit 60) z);
  update public.dnd_partidas set rev=rev+1,actualizado=now() where codigo=p_codigo;
  return true;
end $$;

-- ---------- permisos: as internas (dnd__) non se poden chamar desde fóra ----------
do $$ declare f record; begin
  for f in select p.oid::regprocedure s,p.proname from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname like 'dnd\_%' loop
    execute format('revoke all on function %s from public,anon,authenticated',f.s);
    if f.proname not like 'dnd\_\_%' then execute format('grant execute on function %s to anon,authenticated',f.s); end if;
  end loop; end $$;
