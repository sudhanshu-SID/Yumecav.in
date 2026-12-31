-- Apply once with the API paused. Duplicate legacy identifiers abort the migration.
begin;
lock table public.orders in access exclusive mode;
alter table public.orders
  add column checkout_id uuid,
  add column checkout_hash text,
  add column is_test boolean not null default false;

create unique index orders_checkout_once on public.orders(user_id, checkout_id);
create unique index orders_number_once on public.orders(order_number);
create unique index orders_gateway_once on public.orders(razorpay_order_id);
create unique index orders_payment_once on public.orders(razorpay_payment_id);

create sequence public.checkout_numbers;
select setval('public.checkout_numbers', greatest(coalesce(max(order_number),0)+1,1), false)
from public.orders;
grant usage on sequence public.checkout_numbers to service_role;

-- Only the Express server can access the order tables through the Data API.
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.orders, public.order_items from public, anon, authenticated;
grant select, insert, update on public.orders, public.order_items to service_role;

create function public.create_checkout(p_order jsonb, p_items jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  saved public.orders%rowtype;
  created boolean;
begin
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) = 0
    or p_order->>'checkout_id' is null or p_order->>'checkout_hash' is null
    or (p_order->>'payment_method') not in ('cod','prepaid') then
    raise exception 'Invalid checkout';
  end if;

  insert into public.orders (
    user_id, checkout_id, checkout_hash, is_test, order_number,
    total_amount, payment_method, status, razorpay_order_id,
    shipping_name, shipping_email, shipping_phone, shipping_address,
    shipping_city, shipping_state, shipping_pincode
  ) values (
    p_order->>'user_id', (p_order->>'checkout_id')::uuid, p_order->>'checkout_hash',
    true, nextval('public.checkout_numbers'), (p_order->>'total_amount')::numeric,
    p_order->>'payment_method',
    case when p_order->>'payment_method' = 'cod' then 'COD_CONFIRMED' else 'PENDING' end,
    p_order->>'razorpay_order_id', p_order->>'shipping_name', p_order->>'shipping_email',
    p_order->>'shipping_phone', p_order->>'shipping_address', p_order->>'shipping_city',
    p_order->>'shipping_state', p_order->>'shipping_pincode'
  ) on conflict (user_id, checkout_id) do nothing returning * into saved;
  created := found;

  if created then
    insert into public.order_items(order_id, product_id, product_name, quantity, price)
    select saved.id, i.product_id, i.product_name, i.quantity, i.price
    from jsonb_to_recordset(p_items) as i(product_id integer, product_name text, quantity integer, price numeric);
  else
    select * into strict saved from public.orders
      where user_id = p_order->>'user_id' and checkout_id = (p_order->>'checkout_id')::uuid;
  end if;
  return jsonb_build_object('order', to_jsonb(saved), 'created', created);
end;
$$;
revoke execute on function public.create_checkout(jsonb,jsonb) from public, anon, authenticated;
grant execute on function public.create_checkout(jsonb,jsonb) to service_role;
commit;
