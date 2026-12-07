# Askim Rewards

The `/rewards-demo` route is a preview-only simulation; test visits stay on the device. In Cashier demo, expand **Edit the reward**: save a name and optional terms. Earned claims keep the offer they originally unlocked. Nothing is activated on the live menu, POS, or staff dashboard. To try the route locally: run `npm run dev` and open `/rewards-demo`.

## Pilot flow

1. A countertop QR opens the web card enrollment page; the QR itself never earns stamps.
2. The member keeps a browser card, or saves a native Wallet pass when issuer accounts are configured. The unique customer barcode identifies the member to staff; its value cannot read or modify the private card.
3. Staff check a real paid receipt and scan the customer card. Count at most one day per customer across both branches and one use per branch receipt. Use a receipt key with register/date if numbers repeat.
4. Five distinct paid days between Monday 00:00 and next Monday 00:00 in Algeria unlock one reward. The demo assumes redemption in that same week; tune the expiry and offer before publishing.
5. Staff redeem the code once. Tests and production must remain separate.

## Staged core and remaining launch work

The SQL migration has no effect until applied. The authenticated **Staff → Fidélité** editor is gated by `ASKIM_REWARDS_STAFF=1` on the staff deployment. Only an admin can set the first offer or change it. New claims copy the latest offer version; neither an edit nor a stale editor can rewrite earned claims. No visits are accepted until an offer is set. Customer create/read RPCs require a backend service role and a high-entropy random bearer secret kept in an HttpOnly secure cookie; the RPC receives only a hash. Production routes must add rate limiting, origin checks and privacy/retention rules. The stamp/redeem RPCs check staff membership; the initial role is the existing admin. Connect authenticated cashier UI, validate receipt conventions with the restaurant, confirm the offer, and test at each branch.

Apple Wallet uses a signed PassKit store card and Wallet web service for refresh after each stamp/redeem and at weekly rollover. Establish Pass Type ID and signing certificate in Apple's developer account. Google Wallet uses a loyalty class and one object per card, an issuer-approved save link, and an object update after each change. Confirm native availability on a customer phone in Algeria. The browser card is the zero-subscription fallback and requires neither provider when deployed on a suitable existing hosting plan. Do not add real pass buttons until issuers are configured and tested. Keep all signing credentials server-only.
