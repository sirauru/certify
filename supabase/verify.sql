-- Public lookup by verify code; returns only what the verify page shows
create or replace function public.get_certificate_by_code(code text)
returns table (template_id text, recipient_name text, data jsonb, issued_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
    select c.template_id, c.recipient_name, c.data, c.created_at
    from public.certificates c
    where c.verify_code = code
    limit 1;
$$;

revoke execute on function public.get_certificate_by_code(text) from public;
grant execute on function public.get_certificate_by_code(text) to anon, authenticated;