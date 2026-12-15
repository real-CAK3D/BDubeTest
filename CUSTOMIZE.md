<div align="center">

<img src="public/images/logo.webp" alt="Dube Family Creations" width="140">

# Changing the shop

**What you can change from the dashboard, and where to look when you need the code.**

[About the shop](README.md) · [Owner setup guide](HANDOVER.md) · [How everything works](GUIDE.md)

</div>

---

## At a glance

| I want to change... | Use | Code needed? |
|---|---|---|
| Words, prices, products, photos, colors, layout, pages, shipping, discounts | **[The dashboard](#1-the-dashboard)** | No |
| The same things, by editing one file | **[`site-variables.ts`](#2-the-settings-file-site-variablests)** | No, but type carefully |
| How something works, or add something new | **[Edit points in the code](#3-code-changes-edit-points)** | Yes |

Start with the dashboard. It covers almost everything, and changes show on the shop right away.

```mermaid
flowchart LR
    D([Dashboard]) -->|shows right away| S([Your shop])
    D -->|saves a copy| F[site-variables.ts<br>on GitHub]
    F -->|edited by hand| V[Vercel rebuilds]
    C[Code on GitHub] -->|edited by hand| V
    V -->|only if the build works| S
```

**You can't take the shop down with a typo.** If a change on GitHub has a mistake that breaks the build, Vercel doesn't publish it and the current site stays up.

---

## 1. The dashboard

<table>
<tr>
<td><img src="docs/screenshots/admin-words.jpg" alt="The Words and logos page"></td>
<td><img src="docs/screenshots/admin-themes.jpg" alt="The Look and layout page"></td>
</tr>
<tr>
<td align="center"><sub><b>Words & logos</b>: every word, logo and photo</sub></td>
<td align="center"><sub><b>Look & layout</b>: 18 themes and 6 layouts</sub></td>
</tr>
</table>

| To change | Go to |
|---|---|
| Items, prices, stock, photos | **Products** |
| Words, logo, browser tab icon, policies | **Words & logos** |
| Colors, fonts, layout, watermark | **Look & layout** |
| Which pages show, and the menu order | **Pages & menu** |
| Shipping prices, pickup, tax, ways to pay | **Settings** |
| Holiday banners | **Seasonal banners** |
| Answers the Ask-us chat gives | **Chat** |
| The dashboard's own colors and menu | **Customize dashboard** |

[GUIDE.md](GUIDE.md) explains every page.

---

## 2. The settings file: `site-variables.ts`

Once a GitHub token is added, the dashboard also saves a copy of everything (words, products, prices, designs, discounts, pages, theme...) to [`site-variables.ts`](site-variables.ts) on GitHub. It's a backup with history, and it's what a fresh copy of the shop starts from.

You never have to open it, but you can edit it by hand:

1. Open [`site-variables.ts`](site-variables.ts) on GitHub and click the **pencil**.
2. Change the value. Every value has a note saying what it does.
3. Click **Commit changes**. Vercel updates the shop in a minute or two.

### When the file and the dashboard both change something

Whichever was changed **most recently** wins. When the file changes, **only the values that changed in the file** are applied. Everything else keeps what was set in the dashboard.

- **Removing a product from the file** removes it from the shop. To hide one but keep it, set `visible: false`.
- **Products added only in the dashboard** aren't touched by the file.
- **Orders, expenses and customers** live only in the dashboard.

### Photos

Upload them in the dashboard (**Products**, **Designs**, **Words & logos**). Or, on GitHub, upload to the `public/images` folder and refer to them as `"/images/file-name.jpg"`.

---

## 3. Code changes: edit points

Places in the code meant to be edited are labeled like this, with a note on what to change:

```ts
/*
 * EDIT-POINT: THEMES
 * The color + font themes the owner picks under Look & layout.
 * ...
 */
```

**To make a change:**

1. Find the name in the lists below and open its file on GitHub.
2. Search the file for `EDIT-POINT` and read the note.
3. Click the **pencil**, make the change, and click **Commit changes**. Vercel rebuilds by itself.

You can also search the whole repository: press `/` on GitHub and type `EDIT-POINT: NAME`.

> **Passwords and keys never go in any file.** This code is public. They go in Vercel › **Settings** › **Environment Variables**, or the dashboard's **Accounts & keys**.

### Look and pages

| Edit point | File | What you change there |
|---|---|---|
| `THEMES` | [`lib/themes.ts`](lib/themes.ts) | Add or change color and font themes |
| `LAYOUTS` | [`lib/themes.ts`](lib/themes.ts) | The six layouts for the home and Shop pages |
| `STOREFRONT-STYLES` | [`app/shop.css`](app/shop.css) | Shape, spacing and sizes on the shop |
| `HOME-PAGE-SECTIONS` | [`components/shop/Sections.tsx`](components/shop/Sections.tsx) | The About and Contact pages |
| `PAGES` | [`lib/site-structure.ts`](lib/site-structure.ts) | The shop's built-in pages (ordered and switched on or off in Pages & menu) |
| `FOOTER` | [`components/shop/Footer.tsx`](components/shop/Footer.tsx) | Small print at the bottom |
| `EMBLEM` | [`components/shop/Emblem.tsx`](components/shop/Emblem.tsx) | Built-in badge shown before a logo is uploaded |
| `TAB-ICON` | [`app/api/favicon/route.ts`](app/api/favicon/route.ts) | How the browser tab icon is made from the logo |
| `APP-ICON` | [`app/api/manifest/route.ts`](app/api/manifest/route.ts) | Home-screen app name and icon |
| `LINK-ICONS` | [`components/LinkIcon.tsx`](components/LinkIcon.tsx) | The little pictures for social and contact links |
| `LINK-PAGE` | [`lib/link-page.ts`](lib/link-page.ts) | The Socials page, like Linktree (the page itself is `app/(links)/socials/page.tsx`) |
| `SEASONS` | [`lib/seasons.ts`](lib/seasons.ts) | Holiday banners and their dates |
| `WHATS-TO-COME` | [`lib/upcoming-defaults.ts`](lib/upcoming-defaults.ts) | What the What's to come page starts with |
| `3D-SHAPES` | [`components/shop/Viewer3D.tsx`](components/shop/Viewer3D.tsx) | The 3D shapes (tumbler, mug, sign...) and how a laser mark looks on each |
| `WATERMARK` | [`lib/watermark.ts`](lib/watermark.ts) | Which photos get the watermark (the stamping is in `app/api/wm/route.ts`) |
| `SHOP-SEARCH` | [`lib/search.ts`](lib/search.ts) | How the shop's search box matches words |

### Products, prices and checkout

| Edit point | File | What you change there |
|---|---|---|
| `PRICING` | [`lib/pricing.ts`](lib/pricing.ts) | How size and design choices set an item's price |
| `PAYMENTS` | [`lib/payments.ts`](lib/payments.ts) | The ways customers can pay |
| `CHECKOUT` | [`app/api/checkout/route.ts`](app/api/checkout/route.ts) | Stripe checkout options |
| `CHECKOUT-REMINDERS` | [`lib/abandoned.ts`](lib/abandoned.ts) | The reminder for a cart that wasn't paid for |
| `DISCOUNTS` | [`lib/discounts.ts`](lib/discounts.ts) | Promo codes and discounts |
| `SALES-TAX` | [`lib/tax.ts`](lib/tax.ts) | How sales tax is worked out |
| `TAX-RATES` | [`lib/tax.ts`](lib/tax.ts) | Each state's usual rate |
| `STRIPE-CATALOG` | [`lib/stripe-catalog.ts`](lib/stripe-catalog.ts) | How products made in Stripe map to shop items |
| `PRODUCT-FEED` | [`app/feed.xml/route.ts`](app/feed.xml/route.ts) | The product list for Facebook, Instagram and Google |
| `BLANKS` | [`lib/blanks.ts`](lib/blanks.ts) | Counting the plain stock you engrave |

### Orders, shipping and messages

| Edit point | File | What you change there |
|---|---|---|
| `SHIPPING` | [`lib/shipping.ts`](lib/shipping.ts) | How shipping is priced by distance (the prices are in Settings › Store) |
| `SHIPPING-LABELS` | [`lib/shippo.ts`](lib/shippo.ts) | Buying postage through Shippo |
| `ORDER-CODES` | [`lib/order-code.ts`](lib/order-code.ts) | Order codes like DFC1042-7KQ3 |
| `NOTIFICATION-TEXT` | [`lib/orders.ts`](lib/orders.ts) | Wording of new-order phone alerts |
| `EMAILS` | [`lib/email.ts`](lib/email.ts) | Wording of the emails customers get |
| `CUSTOMER-ACCOUNTS` | [`lib/customer.ts`](lib/customer.ts) | How customers sign in to see their orders |

### Chat

| Edit point | File | What you change there |
|---|---|---|
| `CHAT` | [`lib/chat.ts`](lib/chat.ts) | The Ask-us chat |
| `CHAT-STARTERS` | [`lib/chat-defaults.ts`](lib/chat-defaults.ts) | The questions and answers it starts with |
| `CHAT-BRAIN` | [`lib/chat-brain.ts`](lib/chat-brain.ts) | How it answers without any AI service |
| `CHAT-ACTIONS` | [`lib/chat-actions.ts`](lib/chat-actions.ts) | What it can do: look up an order, quote shipping... |
| `MEANING-MODEL` | [`lib/meaning.ts`](lib/meaning.ts) | The small built-in model that matches questions worded differently |
| `AI-PROVIDERS` | [`lib/ai-providers.ts`](lib/ai-providers.ts) | The optional AI services it can use |
| `LIVE-CHAT` | [`lib/live-chat.ts`](lib/live-chat.ts) | Live chat between you and a customer |

### Dashboard, logins and privacy

| Edit point | File | What you change there |
|---|---|---|
| `ADMIN-MENU` | [`lib/admin-pages.ts`](lib/admin-pages.ts) | Dashboard pages (you order and hide them in Customize dashboard) |
| `ADMIN-DEFAULTS` | [`lib/site-structure.ts`](lib/site-structure.ts) | How the dashboard looks before it's customized |
| `LOGIN` | [`lib/auth.ts`](lib/auth.ts) | How long you stay logged in |
| `ADMIN-ACCOUNTS` | [`lib/admin-accounts.ts`](lib/admin-accounts.ts) | Each person's own name and password |
| `ADMIN-SECURITY` | [`lib/admin-security.ts`](lib/admin-security.ts) | Signed-in devices, the PIN lock, and lockouts |
| `PRIVATE-DATA` | [`lib/private-data.ts`](lib/private-data.ts) | How customer details are encrypted |
| `SECURITY-POLICY` | [`next.config.mjs`](next.config.mjs) | Which outside services a page may load |
| `ACCOUNTS` | [`components/admin/KeysManager.tsx`](components/admin/KeysManager.tsx) | The Accounts & keys page |
| `API-KEYS` | [`lib/keys.ts`](lib/keys.ts) | The keys listed there, and how to use a new service's key |
| `TEAM-CHAT` | [`lib/team-chat.ts`](lib/team-chat.ts) | Private chat between the people who run the shop |

### Saving, backups and guides

| Edit point | File | What you change there |
|---|---|---|
| `SITE-VARIABLES` | [`site-variables.ts`](site-variables.ts) | All words, prices, products and settings (see above) |
| `VARIABLES-FILE` | [`lib/variables-file.ts`](lib/variables-file.ts) | How the dashboard writes that file |
| `GITHUB-SYNC` | [`lib/github-sync.ts`](lib/github-sync.ts) | Saving dashboard edits to GitHub |
| `BACKUPS` | [`lib/backup.ts`](lib/backup.ts) | The backup you download from Site health |
| `SITE-HEALTH` | [`lib/health.ts`](lib/health.ts) | The checks on the Site health page |
| `HELP` | [`lib/help.ts`](lib/help.ts) | The Help page and GUIDE.md |
| `SETUP-STEPS` | [`lib/setup-steps.ts`](lib/setup-steps.ts) | The Setup page and SETUP.md |

---

## Trying changes on your own computer

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the shop and http://localhost:3000/admin for the dashboard. Nothing you do there touches the live shop, as long as you haven't put the live keys in `.env.local`.

Before sending a change to GitHub, run the same checks GitHub runs:

```bash
npx tsc --noEmit
npm run build
```

After editing `lib/help.ts` or `lib/setup-steps.ts`, run `npm run guide` to rebuild GUIDE.md and SETUP.md.

<sub>Screenshots are from a test copy of the site with demo data.</sub>
