# Askim Food 2.0: staff and table ordering

Staff functionality is disabled until a dedicated Supabase project is configured. Do not use the Journal project or connect live tables to a protected Vercel preview.

1. Apply both SQL migrations in lexical order to a dedicated preview database. Keep the `askim_private` schema off the exposed schemas list. The second migration mirrors the existing menu and DZD prices.
2. In Supabase Auth, disable open signup and create staff users through the dashboard. Add each approved user's UUID to `public.staff_members` with role `admin` or `kitchen`. Never assign a role through user-editable metadata.
3. Set the project URL and **publishable** key from `.env.example` in Vercel for Preview only. Neither service-role credentials nor a database password is required by the app. Redeploy.
4. Sign in at `/staff`. An admin can create a table, download its QR as PNG, and disable the QR. Create a test table first. Open its QR link, submit a test cart, advance through preparing, ready and served from another staff session, then verify admin analytics. Don't send a restaurant order during verification.
5. After staff approve the flow and production is separately authorized, set `NEXT_PUBLIC_MENU_BASE_URL` to the public menu origin before printing QR codes. The URL is not proof of payment. Analytics count served orders and their value, not collected revenue.

The existing phone and show-cart flow remains available without QR ordering. Database access is restricted by RLS, role membership, a random per-table token, server-priced orders, idempotency, and per-table rate limits.

## Menu pricing and availability

Apply the menu-admin migration before deploying this version. Admins can change the price or mark an existing dish sold out in Staff → Menu. Categories and translations remain in the public menu code. Prices are read from the database before QR ordering, and the server rejects stale prices rather than silently repricing an order. Already placed orders retain their original prices.

Admins can hide an existing dish from the customer menu without removing its order history. The **Masqués** filter exposes a restore action. Restoring a dish preserves its previous price and sold-out setting. The archive migration must run before deploying this dashboard.

## Live customer menu only

Set `ASKIM_MENU_ONLY=1` in the Vercel Production environment, with the same catalog project URL and publishable key as Preview. The live menu reads current prices and visibility, staff continue using the protected Preview dashboard, and the production table-order endpoint is disabled. Do not print the Preview QA QR for customer use.

## One-table live order pilot

Leave the pilot variables unset unless a specific table and staffed time window are approved. Create a real table with an unambiguous branch and table label. Do not reuse a test-table token. In Production only, set `ASKIM_PILOT_TABLE_TOKEN`, `ASKIM_PILOT_START`, and `ASKIM_PILOT_END` (ISO timestamps with offsets; the window can be at most four hours). Keep `ASKIM_MENU_ONLY=1`. The public site's order API then accepts only that active table's QR and only during that window. The menu and phone links still work at other times. Share its production QR at that single table only. Staff can disable the table in the protected dashboard immediately; the pilot also closes automatically at its end time.
