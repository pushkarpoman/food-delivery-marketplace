alter table public.cart_items add column if not exists addons jsonb not null default '[]'::jsonb;
alter table public.order_items add column if not exists addons jsonb not null default '[]'::jsonb;
alter table public.payments alter column provider set default 'none';

create or replace function public.transition_order_status(target_order uuid, next_status public.order_status, transition_reason text default null)
returns public.orders language plpgsql security invoker set search_path = public as $$
declare current_order public.orders;
old_status public.order_status;
begin
  select * into current_order from public.orders where id = target_order for update;
  old_status := current_order.status;
  if current_order.id is null then raise exception 'ORDER_NOT_FOUND'; end if;
  if (select auth.uid()) is null or not (public.can_manage_restaurant(current_order.restaurant_id) or current_order.customer_id = (select auth.uid()) or public.is_admin()) then raise exception 'UNAUTHORIZED'; end if;
  if not ((current_order.status = 'PENDING_PAYMENT' and next_status = 'CONFIRMED') or (current_order.status = 'CONFIRMED' and next_status = 'RESTAURANT_ACCEPTED') or (current_order.status = 'RESTAURANT_ACCEPTED' and next_status = 'PREPARING') or (current_order.status = 'PREPARING' and next_status = 'READY_FOR_PICKUP') or (current_order.status = 'READY_FOR_PICKUP' and next_status = 'PICKED_UP') or (current_order.status = 'PICKED_UP' and next_status = 'OUT_FOR_DELIVERY') or (current_order.status = 'OUT_FOR_DELIVERY' and next_status = 'DELIVERED') or (next_status = 'CANCELLED' and current_order.status not in ('DELIVERED','CANCELLED'))) then raise exception 'INVALID_ORDER_TRANSITION'; end if;
  update public.orders set status = next_status, updated_at = now(), accepted_at = case when next_status = 'RESTAURANT_ACCEPTED' then now() else accepted_at end, prepared_at = case when next_status = 'READY_FOR_PICKUP' then now() else prepared_at end, delivered_at = case when next_status = 'DELIVERED' then now() else delivered_at end, cancelled_at = case when next_status = 'CANCELLED' then now() else cancelled_at end where id = target_order returning * into current_order;
  insert into public.order_status_history(order_id, old_status, new_status, changed_by, reason) values(target_order, old_status, next_status, (select auth.uid()), transition_reason);
  return current_order;
end;
$$;
revoke all on function public.transition_order_status(uuid, public.order_status, text) from public;
grant execute on function public.transition_order_status(uuid, public.order_status, text) to authenticated;

create or replace function public.create_development_order(address_id uuid, request_key text)
returns public.orders language plpgsql security definer set search_path = public as $$
declare uid uuid := (select auth.uid()); c public.carts; r public.restaurants; a public.addresses; o public.orders; row_item record; subtotal numeric := 0; delivery numeric := 0; packaging numeric := 0; tax numeric := 0; total numeric := 0;
begin
  if uid is null then raise exception 'UNAUTHORIZED'; end if;
  select * into o from public.orders where customer_id=uid and special_instructions=request_key limit 1;
  if o.id is not null then return o; end if;
  select * into a from public.addresses where id=address_id and user_id=uid;
  if a.id is null then raise exception 'ADDRESS_NOT_FOUND'; end if;
  select * into c from public.carts where user_id=uid;
  if c.id is null then raise exception 'CART_EMPTY'; end if;
  select * into r from public.restaurants where id=c.restaurant_id and is_active and approval_status='APPROVED' and is_open;
  if r.id is null then raise exception 'RESTAURANT_UNAVAILABLE'; end if;
  for row_item in select ci.*, mi.name, mi.price, mi.discount_price, mi.is_available from public.cart_items ci join public.menu_items mi on mi.id=ci.menu_item_id where ci.cart_id=c.id loop
    if not row_item.is_available then raise exception 'ITEM_UNAVAILABLE'; end if;
    if row_item.quantity < 1 or row_item.quantity > 50 then raise exception 'INVALID_QUANTITY'; end if;
    row_item.unit_price := coalesce(row_item.discount_price,row_item.price);
    subtotal := subtotal + row_item.unit_price * row_item.quantity;
  end loop;
  delivery := r.delivery_fee; packaging := round(subtotal * 0.02, 2); tax := round((subtotal + packaging) * 0.05, 2); total := subtotal + delivery + packaging + tax;
  insert into public.orders(customer_id,restaurant_id,delivery_address_id,status,payment_status,subtotal,delivery_fee,packaging_fee,tax,total,placed_at,special_instructions) values(uid,r.id,a.id,'CONFIRMED','PENDING',subtotal,delivery,packaging,tax,total,now(),request_key) returning * into o;
  for row_item in select ci.*, mi.name, mi.price, mi.discount_price from public.cart_items ci join public.menu_items mi on mi.id=ci.menu_item_id where ci.cart_id=c.id loop
    insert into public.order_items(order_id,menu_item_id,item_name,quantity,unit_price,total_price,special_instructions,addons) values(o.id,row_item.menu_item_id,row_item.name,row_item.quantity,coalesce(row_item.discount_price,row_item.price),coalesce(row_item.discount_price,row_item.price)*row_item.quantity,row_item.special_instructions,row_item.addons);
  end loop;
  insert into public.order_status_history(order_id,new_status,changed_by,reason) values(o.id,'CONFIRMED',uid,'Development order created; payment pending');
  insert into public.payments(order_id,provider,amount,status) values(o.id,'none',total,'PENDING');
  insert into public.notifications(user_id,type,title,message,metadata) values(uid,'ORDER_CREATED','Order placed','Your development order is ready for restaurant review.',jsonb_build_object('order_id',o.id,'order_number',o.order_number));
  delete from public.carts where id=c.id;
  return o;
end;
$$;
revoke all on function public.create_development_order(uuid,text) from public;
grant execute on function public.create_development_order(uuid,text) to authenticated;
