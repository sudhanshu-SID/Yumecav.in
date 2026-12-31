import { PGlite } from '@electric-sql/pglite';
import { readFile } from 'node:fs/promises';

// Match the hosted table types without copying any customer records.
export async function database() {
  const db = new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create table orders (
      id uuid primary key default gen_random_uuid(), user_id text not null, total_amount numeric not null,
      status text, payment_method text, order_number bigint, created_at timestamptz default now(),
      shipping_name text, shipping_email text, shipping_phone text, shipping_address text,
      shipping_city text, shipping_state text, shipping_pincode text,
      razorpay_order_id text, razorpay_payment_id text, paid_at timestamptz,
      shiprocket_order_id text, shipment_id text, awb_number text, courier_name text, shipping_status text
    );
    create table order_items (
      id uuid primary key default gen_random_uuid(), order_id uuid references orders,
      product_id integer not null, product_name text not null, quantity integer not null, price numeric not null
    );
    insert into orders(user_id,total_amount,order_number) values ('legacy', 99, 41);
  `);
  await db.exec(await readFile(new URL('../server/migrations/001_checkout.sql', import.meta.url), 'utf8'));
  await db.exec('set role service_role');

  // Translate only the query methods used by the order routes to local Postgres.
  const supabase = {
    async rpc(name, { p_order, p_items }) {
      if (name !== 'create_checkout') throw Error('Unexpected RPC');
      const result = await db.query('select create_checkout($1,$2) as data', [JSON.stringify(p_order), JSON.stringify(p_items)]);
      return result.rows[0];
    },
    from(table) {
      if (table !== 'orders') throw Error('Unexpected table');
      const filters = [], args = [];
      let changes, includeItems = false, sort = '';
      const bind = value => { args.push(value); return '$' + args.length; };
      async function run() {
        const where = ' where ' + filters.join(' and ');
        const items = includeItems ? ', (select json_agg(i) from order_items i where i.order_id = orders.id) as order_items' : '';
        const sql = changes
          ? 'update orders set ' + changes + where + ' returning *'
          : 'select *' + items + ' from orders' + where + sort;
        return { data: (await db.query(sql, args)).rows };
      }
      return {
        select(columns) { includeItems = columns.includes('order_items'); return this; },
        update(fields) {
          changes = Object.entries(fields).map(([key, value]) => key + '=' + bind(value)).join(',');
          return this;
        },
        order() { sort = ' order by created_at desc'; return this; },
        eq(key, value) { filters.push(key + '=' + bind(value)); return this; },
        in(key, values) { filters.push(key + ' in (' + values.map(bind).join(',') + ')'); return this; },
        async maybeSingle() {
          const { data } = await run();
          if (data.length > 1) throw Error('Expected one row');
          return { data: data[0] || null };
        },
        single() { return this.maybeSingle(); },
        then(resolve, reject) { return run().then(resolve, reject); },
      };
    },
  };
  return { db, supabase };
}
