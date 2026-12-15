// Writes GUIDE.md (from lib/help.ts) and SETUP.md (from lib/setup-steps.ts),
// the same text as the dashboard's Help and Setup pages.
// Run: npm run guide
import { writeFileSync } from "fs";
import { HELP } from "../lib/help.ts";
import { PHASES, SETUP_STEPS } from "../lib/setup-steps.ts";

function blockLines(b) {
  if ("p" in b) return [b.p, ""];
  if ("h" in b) return [`#### ${b.h}`, ""];
  if ("tip" in b) return [`> **Tip:** ${b.tip}`, ""];
  if ("list" in b) return [...b.list.map((x) => `- ${x}`), ""];
  return [...b.steps.map((x, i) => `${i + 1}. ${x}`), ""];
}

// Pictures shown under a topic in GUIDE.md (files in docs/screenshots): [file, what it shows]
const SHOTS = {
  overview: [["shop-home.jpg", "The shop"], ["admin-dashboard.jpg", "The dashboard"]],
  "phone-app": [["phone-admin.jpg", "The dashboard on a phone"]],
  products: [["admin-products.jpg", "The Products page"]],
  words: [["admin-words.jpg", "The Words & logos page"]],
  chat: [["shop-chat.jpg", "What customers see"], ["admin-chat.jpg", "Where you write the answers"]],
  seasonal: [["admin-seasonal.jpg", "One switch per holiday"]],
  "site-health": [["admin-health.jpg", "Green is good, orange is worth a look, red needs fixing"]],
  look: [["admin-themes.jpg", "Picking a theme"]],
  "customer-view": [["shop-product.jpg", "An item's page"], ["shop-cart.jpg", "The cart"]],
};
// The "I want to..." list at the top of GUIDE.md: [task, topic id]
const FINDER = [
  ["Add an item or change a price", "products"],
  ["Ship an order", "orders"],
  ["Change the words, logo or tab icon", "words"],
  ["Change the colors or layout", "look"],
  ["Get paid", "ways-to-pay"],
  ["Make a promo code or gift card", "discounts"],
  ["Get a buzz for every order", "phone-app"],
  ["Answer customers' questions", "chat"],
  ["Let someone else sign in, or reset a password", "security"],
  ["Fix something that isn't working", "faq"],
];

function shotLines(id) {
  const shots = SHOTS[id];
  if (!shots) return [];
  const img = ([file, alt], width) => `<img src="docs/screenshots/${file}" alt="${alt.replace(/&/g, "&amp;")}"${width ? ` width="${width}"` : ""}>`;
  if (shots.length === 1) return [img(shots[0], shots[0][0].startsWith("phone-") ? 260 : 0), "", `<sub>${shots[0][1].replace(/&/g, "&amp;")}</sub>`, ""];
  return [
    "<table>", "<tr>", ...shots.map((s) => `<td>${img(s)}</td>`), "</tr>",
    "<tr>", ...shots.map((s) => `<td align="center"><sub>${s[1].replace(/&/g, "&amp;")}</sub></td>`), "</tr>", "</table>", "",
  ];
}

const topics = new Map(HELP.flatMap((g) => g.topics).map((t) => [t.id, t]));
for (const id of [...Object.keys(SHOTS), ...FINDER.map((f) => f[1])]) if (!topics.has(id)) throw new Error(`build-guide: no help topic called "${id}"`);
const cell = (s) => s.replace(/\|/g, "\\|");

const out = [
  "<!-- Generated from lib/help.ts by `npm run guide`. Edit that file, not this one. -->",
  "",
  '<div align="center">',
  "",
  '<img src="public/images/logo.webp" alt="Dube Family Creations" width="140">',
  "",
  "# Shop guide",
  "",
  "**How each part of the shop and its dashboard works.**",
  "",
  "[About the shop](README.md) · [Owner setup guide](HANDOVER.md) · [Changing the code](CUSTOMIZE.md)",
  "",
  "</div>",
  "",
  "---",
  "",
  "## At a glance",
  "",
  "The same guide is in the dashboard: tap the **?** button and it opens at the page you're on.",
  "",
  "| I want to... | Read |",
  "|---|---|",
  ...FINDER.map(([task, id]) => `| ${cell(task)} | [${cell(topics.get(id).title)}](#${id}) |`),
  "",
  '<a id="contents"></a>',
  "## Contents",
  "",
];
for (const g of HELP) {
  out.push(`### ${g.title}: topics`, "", "| Topic | What it covers |", "|---|---|");
  for (const t of g.topics) out.push(`| [${cell(t.title)}](#${t.id}) | ${cell(t.summary)} |`);
  out.push("");
}
for (const g of HELP) {
  out.push("---", "", `## ${g.title}`, "");
  for (const t of g.topics) {
    out.push(`<a id="${t.id}"></a>`, "", `### ${t.title}`, "", `_${t.summary}_`, "", ...shotLines(t.id));
    for (const b of t.blocks) out.push(...blockLines(b));
    out.push("<sub>[Back to contents](#contents)</sub>", "");
  }
}
out.push("---", "", "<sub>Screenshots are from a test copy of the site with demo data.</sub>", "");
writeFileSync(new URL("../GUIDE.md", import.meta.url), out.join("\n"));
console.log("Wrote GUIDE.md");

const setup = [
  "# Setting up the shop",
  "",
  "<!-- Generated from lib/setup-steps.ts by `npm run guide`. Edit that file, not this one. -->",
  "",
  "Getting the shop online, in order: GitHub, Vercel, Supabase, then Stripe (which also handles Apple Pay and Google Pay). " +
    "Once you can log in (step 3), the dashboard has a Setup page with the same list that checks steps off as you finish them.",
  "",
  "Handing the shop over to a new owner? Start with [HANDOFF.md](HANDOFF.md).",
  "",
];
const num = new Map(SETUP_STEPS.map((st, i) => [st.id, i + 1]));
for (const ph of PHASES) {
  setup.push(`**${ph.title}**`, "");
  for (const id of ph.steps) {
    const st = SETUP_STEPS.find((x) => x.id === id);
    setup.push(`${num.get(id)}. [${st.title}](#${st.id})${st.optional ? " (optional)" : ""}, ${st.time}`);
  }
  setup.push("");
}
let lastPhase = "";
SETUP_STEPS.forEach((st, i) => {
  const ph = PHASES.find((p) => p.steps.includes(st.id));
  if (ph && ph.id !== lastPhase) {
    setup.push(`## ${ph.title}`, "");
    lastPhase = ph.id;
  }
  setup.push(`<a id="${st.id}"></a>`, `### ${i + 1}. ${st.title}${st.optional ? " (optional)" : ""}`, "");
  for (const b of st.blocks) setup.push(...blockLines(b));
  if (st.links?.length) {
    setup.push("Links: " + st.links.map((l) => (l.url.startsWith("/") ? `${l.label} (dashboard, \`${l.url}\`)` : `[${l.label}](${l.url})`)).join(", "), "");
  }
});
writeFileSync(new URL("../SETUP.md", import.meta.url), setup.join("\n"));
console.log("Wrote SETUP.md");
