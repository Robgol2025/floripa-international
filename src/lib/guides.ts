import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { images, lifestyle } from "@/lib/images";

// Practical guides live as Markdown in /content/guides (EN drafts, front matter on top).
export type Guide = {
  slug: string;
  title: string;
  short: string;
  category: string;
  lastVerified: string;
  intro: string;
  image: string;
  main: boolean;
  order: number;
};

const dir = path.join(process.cwd(), "content", "guides");

// Robson's order (2026-12-09): six main guides, three supporting ones.
const meta: Record<string, { short: string; image: string; order: number; main: boolean }> = {
  "visa-and-residency": { short: "Visa and residency", image: lifestyle.passport, order: 1, main: true },
  "banking-pix": { short: "Banking and Pix", image: lifestyle.payment, order: 2, main: true },
  schools: { short: "International schools", image: lifestyle.classroom, order: 3, main: true },
  "getting-around": { short: "Getting around", image: images.bridge, order: 4, main: true },
  car: { short: "Getting a car", image: lifestyle.carCoast, order: 5, main: true },
  "company-coworking": { short: "Opening a company", image: lifestyle.coworking, order: 6, main: true },
  cpf: { short: "Your CPF", image: images.cityWater, order: 7, main: false },
  health: { short: "Health", image: lifestyle.doctor, order: 8, main: false },
  "phone-internet": { short: "Phone and internet", image: images.boatsIsland, order: 9, main: false },
};

function parse(file: string) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm: Record<string, string> = {};
  if (m) for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  return { fm, body: m ? raw.slice(m[0].length) : raw };
}

function firstParagraph(body: string) {
  const p = body.split(/\n\s*\n/).map((s) => s.trim()).find((s) => s && !s.startsWith("#") && !s.startsWith(">") && !s.startsWith("<!--"));
  return (p ?? "").replace(/\*\*|\[|\]\([^)]*\)/g, "").slice(0, 220);
}

export function getGuides(): Guide[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { fm, body } = parse(f);
      const m = meta[fm.slug] ?? { short: fm.title, image: images.hero, order: 99, main: false };
      return { slug: fm.slug, title: fm.title, category: fm.category ?? "", lastVerified: fm.last_verified ?? "", intro: firstParagraph(body), ...m };
    })
    .sort((a, b) => a.order - b.order);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Turns the editorial markers into the site's blocks: sponsor slot, partner block, concierge CTA. */
function blocks(body: string) {
  return body
    .replace(/<!--\s*EDITOR:[\s\S]*?-->/g, "")
    .replace(/^>\s*\*\*\[SPONSOR SLOT:\s*([^\]]+)\]\*\*.*$/gm, (_, what) =>
      `<aside class="fi-sponsor"><span class="tag">Sponsored</span><p><strong>Featured partner</strong> · ${esc(what.split("—")[0].trim())}</p><p class="fi-muted">One verified partner per guide, always labelled. <a href="/en/partners">Become the featured partner</a></p></aside>`)
    .replace(/^>\s*\*\*\[PARTNER BLOCK:\s*([^\]]+)\]\*\*(.*)$/gm, (_, what, rest) => {
      const text = rest.replace(/→\s*`[^`]*`/, "").trim();
      return `<aside class="fi-partner"><span class="tag tag-blue">Recommended partner</span><p><strong>${esc(what.trim())}</strong>${text ? ` · ${esc(text)}` : ""}</p><p><a href="/en/concierge#request">Get an introduction through our concierge →</a></p></aside>`;
    })
    .replace(/^>\s*\*\*\[CONCIERGE CTA(?::\s*([^\]]+))?\]\*\*(.*)$/gm, (_, title, rest) => {
      const text = rest.replace(/→\s*`[^`]*`/, "").trim();
      return `<aside class="fi-cta"><p class="fi-cta-title">${esc(title?.trim() ?? "Prefer we handle it?")}</p><p>${esc(text)}</p><a class="btn btn-green" href="/en/concierge#request">Ask the concierge</a></aside>`;
    });
}

export function getGuide(slug: string) {
  const file = fs.readdirSync(dir).find((f) => f.endsWith(".md") && parse(f).fm.slug === slug);
  if (!file) return null;
  const { body } = parse(file);
  const guide = getGuides().find((g) => g.slug === slug)!;
  const html = marked.parse(blocks(body), { async: false }) as string;
  return { ...guide, html };
}
