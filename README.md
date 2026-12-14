<div align="center">

<img src="public/images/logo.webp" alt="Dube Family Creations" width="140">

# Dube Family Creations

**An online shop plus a private dashboard for running it, from a phone or a computer.**

Custom laser-engraved tumblers, signs and gifts from a veteran-owned family workshop.

[Owner setup guide](HANDOVER.md) · [How everything works](GUIDE.md) · [Changing the code](CUSTOMIZE.md)

</div>

---

## At a glance

<table>
<tr>
<td width="68%"><img src="docs/screenshots/shop-home.jpg" alt="The shop's home page"></td>
<td width="32%"><img src="docs/screenshots/phone-home.jpg" alt="The shop on a phone"></td>
</tr>
<tr>
<td align="center"><sub>The shop on a computer</sub></td>
<td align="center"><sub>Same shop on a phone</sub></td>
</tr>
</table>

The site has two sides:

| | Who sees it | What it's for |
|---|---|---|
| **The shop** | Everyone | Browse items, pick options, pay, ask questions, track an order |
| **Shop HQ** (the dashboard) | Only the owner and people he invites | Products, photos, orders, money, words, look, chat, settings |

Customers never see the dashboard. There's no login link on the shop, and every dashboard page needs a name and password.

---

## How it works

```mermaid
flowchart LR
    C([Customer]) -->|browses, pays| V[Website on Vercel]
    O([Owner]) -->|Shop HQ| V
    V <-->|products, orders, settings, photos| S[(Supabase)]
    V -->|payments| P[Stripe / PayPal]
    V -->|order alerts, emails| N[Phone + email]
    V -->|saves a copy of every setting| G[GitHub]
    G -->|any change rebuilds the site| V
```

- **GitHub** holds the code, plus a readable copy of every setting in [`site-variables.ts`](site-variables.ts), so nothing is ever lost.
- **Vercel** runs the website. It rebuilds by itself whenever GitHub changes.
- **Supabase** is the database and photo storage. One locked table holds everything, and only the website's secret key can read or write it.
- **Stripe** (or PayPal, Venmo, Cash App, Zelle) takes payments. Prices always come from the server, never from the customer's browser.

Changes made in the dashboard show up on the shop right away. No code and no redeploy needed.

---

## The shop

### Product pages and checkout

<table>
<tr>
<td><img src="docs/screenshots/shop-product.jpg" alt="A product page"></td>
<td><img src="docs/screenshots/shop-cart.jpg" alt="The cart"></td>
</tr>
<tr>
<td align="center"><sub>Photos, price, stock left, bulk discounts</sub></td>
<td align="center"><sub>Cart with promo codes, shipping by ZIP, or local pickup</sub></td>
</tr>
</table>

- **Items:** up to 12 photos each, sizes with their own prices, choices, sale prices, and "only 2 left" stock warnings.
- **Designs:** customers can pick a design, see it drawn on the item, or upload their own artwork.
- **3D and 360°:** spinning 3D models and "view in your room" on phones.
- **Shipping:** priced by distance from the shop's ZIP, or free local pickup.
- **Sales tax:** worked out automatically from the shop's ZIP and where the order ships.
- **Discounts:** promo codes, gift cards, bulk tiers (5% off 10+ items, and so on), and a veteran / first-responder discount.
- **After the sale:** customer accounts, a wishlist, order tracking, and reviews with photos (each one is approved before it shows).
- **Custom orders:** a request form that takes reference photos.

### Ask-us chat

<img src="docs/screenshots/shop-chat.jpg" alt="The shop's chat answering a shipping question">

The **Ask us** button answers questions about shipping, custom orders, care and so on, from answers the owner writes in the dashboard. It works without any AI service. When the owner is signed in, the button turns into **Live chat** with a red dot, and customers can talk to him directly.

### Holiday banners

A banner for the next holiday turns on and off by itself (Christmas, Mother's Day, Veterans Day…). Each holiday can be switched off or reworded.

---

## Shop HQ, the owner's dashboard

<img src="docs/screenshots/admin-dashboard.jpg" alt="The dashboard home">

The home screen shows who's on the shop right now, sales, orders, profit, visitors, items running low, and how much setup is left.

<table>
<tr>
<td><img src="docs/screenshots/admin-products.jpg" alt="Products list"></td>
<td><img src="docs/screenshots/admin-themes.jpg" alt="Theme picker"></td>
</tr>
<tr>
<td align="center"><sub><b>Products</b>: add, edit, hide, reorder; categories</sub></td>
<td align="center"><sub><b>Look & layout</b>: 18 themes × 6 layouts, live preview</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/admin-words.jpg" alt="Words and logos editor"></td>
<td><img src="docs/screenshots/admin-chat.jpg" alt="Chat answers editor"></td>
</tr>
<tr>
<td align="center"><sub><b>Words & logos</b>: every word on the site</sub></td>
<td align="center"><sub><b>Chat</b>: the answers the Ask-us chat gives</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/admin-seasonal.jpg" alt="Seasonal banners"></td>
<td><img src="docs/screenshots/admin-health.jpg" alt="Site health checks"></td>
</tr>
<tr>
<td align="center"><sub><b>Seasonal banners</b>: one switch per holiday</sub></td>
<td align="center"><sub><b>Site health</b>: checks itself daily, says what to fix</sub></td>
</tr>
</table>

<table>
<tr>
<td width="32%"><img src="docs/screenshots/phone-admin.jpg" alt="The dashboard on a phone"></td>
<td>

**Works on a phone like an app.** Add it to the home screen and get a notification for every order.

Also in the dashboard:

- **Orders:** status, tracking numbers, a one-tap "shipped" email, packing slips, QR labels
- **Money:** income vs. expenses, profit, spreadsheets for taxes
- **Customers, Requests, Inbox:** buyers, custom-order requests (quote or decline in one tap), messages
- **Designs and Blanks:** the decal/engraving library and blank stock on hand
- **Discounts:** codes, gift cards, thank-you codes
- **Sell online:** product feed for Facebook, Instagram and Google Shopping
- **Team:** invite a helper with their own name and password, plus a team chat
- **Help:** the **?** button opens the guide for the page you're on

</td>
</tr>
</table>

---

## Security

- The dashboard is hidden from customers and search engines.
- Each person has their own name and password. Passwords are stored as one-way hashes.
- Wrong passwords lock the login for 15 minutes after 5 tries.
- Optional PIN lock screen. There's a list of signed-in devices, and any of them can be signed out remotely.
- Customer details and saved API keys are encrypted (AES-256-GCM).
- Prices, stock and totals are always checked on the server.
- No passwords or keys are ever stored in GitHub. They live in Vercel and Supabase. [`.env.example`](.env.example) lists the names only.
- GitHub checks every change (type check, build, security audit), and Dependabot keeps libraries up to date.

---

## Setting it up

New owner? Follow **[HANDOVER.md](HANDOVER.md)** step by step. In short:

1. **Supabase:** make a project, then run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. **Vercel:** import this repository and add the environment variables:

   | Name | Where it comes from |
   |---|---|
   | `ADMIN_PASSWORD` | Starter password for the first sign-in (you choose it) |
   | `AUTH_SECRET` | Any long random text (you make it) |
   | `CRON_SECRET` | Any long random text (you make it) |
   | `SUPABASE_URL` | Supabase › **Connect** (looks like `https://xxxx.supabase.co`) |
   | `SUPABASE_SECRET_KEY` | Supabase › Project Settings › API Keys › **Secret keys** (`sb_secret_…`, **not** the publishable key) |
   | `NEXT_PUBLIC_SITE_URL` | The site's address, added as a plain (not Secret) variable |

3. **Redeploy** in Vercel. Then sign in at `/admin`. **Settings › Site health** should say *Saved in Supabase*.
4. Everything else (payments, email, phone alerts, a domain) is added later from the dashboard. The **Setup** page tracks it.

<details>
<summary><b>Common problems</b></summary>

| What you see | What it means | Fix |
|---|---|---|
| "Photo storage isn't connected yet" | Vercel can't see the Supabase variables | Check `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (spelling, Production ticked), then redeploy |
| "Supabase is connected but the shop table isn't set up yet" | The SQL step was skipped | Run `supabase/schema.sql` in Supabase › SQL Editor |
| Logs say "violates row-level security policy" or 401 | The publishable key was pasted instead of the secret one | Put the `sb_secret_…` key in `SUPABASE_SECRET_KEY`, then redeploy |
| Vercel won't save `NEXT_PUBLIC_SITE_URL` as Secret | Public variables can't be secret | Add it as a normal variable |
| Changes to variables don't do anything | Vercel only reads them on a build | Deployments › ⋯ › **Redeploy** |

</details>

---

## For developers

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the shop and http://localhost:3000/admin for the dashboard (the starter password is `changeme` unless `ADMIN_PASSWORD` is set). Without Supabase, data goes to `.data/db.json` and photos to `public/uploads/`. Both are git-ignored.

- **Stack:** Next.js 15 (App Router) and TypeScript, with no CSS framework. Themes are CSS variables in `lib/themes.ts`.
- **Storage:** `lib/store.ts` is a key/value store on Supabase (`shop_kv`), with Upstash Redis or a local file as fallbacks.
- **Login:** `middleware.ts` protects `/admin` and `/api/admin` with a signed, HTTP-only cookie.
- **Payments:** `lib/orders.ts` turns paid checkouts into orders exactly once; `lib/tax.ts` holds the built-in state tax rates.
- **Settings:** dashboard edits are saved to `site-variables.ts` on GitHub when a GitHub token is added.
- **Editing spots:** spots meant for hand editing are marked `EDIT-POINT` (`npm run edit-points`). See [CUSTOMIZE.md](CUSTOMIZE.md).
- **Guides:** after editing `lib/help.ts` or `lib/setup-steps.ts`, run `npm run guide` to rebuild GUIDE.md and SETUP.md.

<sub>Screenshots are from a test copy of the site with demo data.</sub>
