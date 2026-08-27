create index if not exists reviews_restaurant_created_idx on public.reviews(restaurant_id, created_at desc);
create index if not exists restaurant_staff_user_idx on public.restaurant_staff(user_id, restaurant_id);
create index if not exists menu_categories_restaurant_order_idx on public.menu_categories(restaurant_id, display_order);

alter table public.audit_logs enable row level security;
drop policy if exists audit_logs_manage on public.audit_logs;
create policy audit_logs_manage on public.audit_logs for select to authenticated using(actor_id = (select auth.uid()) or public.is_admin());

insert into storage.buckets (id, name, public) values ('restaurant-assets', 'restaurant-assets', true) on conflict (id) do nothing;
drop policy if exists restaurant_assets_public_read on storage.objects;
create policy restaurant_assets_public_read on storage.objects for select to public using(bucket_id = 'restaurant-assets');
drop policy if exists restaurant_assets_owner_insert on storage.objects;
create policy restaurant_assets_owner_insert on storage.objects for insert to authenticated with check(bucket_id = 'restaurant-assets' and public.is_admin());

alter publication supabase_realtime add table public.orders;
alter publication supabase_realtime add table public.notifications;
