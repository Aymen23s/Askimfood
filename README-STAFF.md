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

## No-QR pickup test (Preview only)

The protected customer preview can submit a cart for pickup at El Hadjar or Sidi Amar. Set `ASKIM_PICKUP_PREVIEW=1` only for the Preview branch with the server-only table tokens for two clearly labeled QA pickup destinations. The staff kitchen list shows the selected branch in the order label. Do not print QR codes for those QA destinations. This feature is disabled in production and does not collect personal information or take payment. Test orders must not be prepared.
