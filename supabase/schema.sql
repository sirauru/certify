-- Certify schema v1

-- Keeps updated_at current on every update
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

-- Tables
create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    display_name text not null default '' check (char_length(display_name) <= 80),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.projects (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    name text not null default 'Untitled certificate' check (char_length(name) between 1 and 120),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.certificates (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects (id) on delete cascade,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    page_order integer not null default 0,
    template_id text not null,
    recipient_name text not null default '' check (char_length(recipient_name) <= 120),
    verify_code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 16),
    data jsonb not null default '{}'::jsonb check (octet_length(data::text) <= 200000),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index projects_user_id_idx on public.projects (user_id, updated_at desc);
create index certificates_project_id_idx on public.certificates (project_id, page_order);
create index certificates_user_id_idx on public.certificates (user_id);

-- updated_at triggers
create trigger profiles_set_updated_at
    before update on public.profiles
    for each row execute function public.set_updated_at();

create trigger projects_set_updated_at
    before update on public.projects
    for each row execute function public.set_updated_at();

create trigger certificates_set_updated_at
    before update on public.certificates
    for each row execute function public.set_updated_at();

-- Creates a profile row for every new signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, display_name)
    values (
        new.id,
        left(coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)), 80)
    );
    return new;
end;
$$;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.certificates enable row level security;

create policy "Profiles: read own"
    on public.profiles for select to authenticated
    using ((select auth.uid()) = id);

create policy "Profiles: update own"
    on public.profiles for update to authenticated
    using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

create policy "Projects: manage own"
    on public.projects for all to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Certificates: manage own"
    on public.certificates for all to authenticated
    using ((select auth.uid()) = user_id)
    with check (
        (select auth.uid()) = user_id
        and exists (
            select 1 from public.projects p
            where p.id = project_id and p.user_id = (select auth.uid())
        )
    );

-- Data API access; anonymous visitors get nothing
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.certificates to authenticated;