/**
 * Converts the saved live HTML pages (resources/pages/*.html) into clean JSON
 * content that the React pages render. Run with: node scripts/extract-content.mjs
 */
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "resources/pages");
const OUT = path.join(ROOT, "public/content");
const assetMap = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "asset-map.json"), "utf8"));

const mapAsset = (u) => {
  if (!u) return u;
  const clean = u.replace(/&amp;/g, "&").trim();
  const key = clean.split("?")[0].split("#")[0];
  return assetMap[key] || clean;
};
const bestFromSrcset = (srcset) => {
  if (!srcset) return null;
  const parts = srcset.split(",").map((s) => s.trim().split(/\s+/)).filter((p) => p[0]);
  if (!parts.length) return null;
  // prefer the largest width descriptor, else the last entry
  let best = parts[parts.length - 1][0];
  let bestW = 0;
  for (const [url, desc] of parts) {
    const w = desc && desc.endsWith("w") ? parseFloat(desc) : 0;
    if (w >= bestW) { bestW = w; best = url; }
  }
  return best;
};

const DROP_ATTRS = new Set([
  "data-astro-cid-zpkbt6gy", "data-datocms-image", "data-testid", "referrerpolicy", "sizes", "srcset",
  "data-autoplay", "data-reveal", "data-reveal-delay", "data-reveal-delay-with-preloader",
  "data-reveal-translate-x", "data-disable-firefox-renderer", "data-scroll-repeat", "data-scroll-speed",
  "data-scroll-position", "data-scroll-direction", "data-scroll-delay", "data-scroll-target",
  "decoding", "data-cls-dialog-skip", "data-dato-image", "fetchpriority",
]);
const INLINE_TAGS = new Set(["a", "span", "strong", "em", "b", "i", "u", "sup", "sub", "br", "small", "code", "mark", "s", "abbr", "time", "wbr"]);

const cleanStyle = (style) => {
  if (!style) return null;
  if (/data:|background-image/i.test(style)) {
    style = style.replace(/background-image\s*:\s*url\([^)]*\)\s*;?/gi, "").replace(/background-size[^;]*;?/gi, "").replace(/background-repeat[^;]*;?/gi, "").replace(/background-position[^;]*;?/gi, "").replace(/color\s*:\s*transparent\s*;?/gi, "");
  }
  style = style.replace(/--progress\s*:\s*[^;]+;?/g, "").trim();
  return style.replace(/^;+|;+$/g, "").trim() || null;
};

function convertChildren($, el) {
  const out = [];
  const kids = $(el).contents().toArray();
  // A space at the edge of an inline element still separates it from the
  // text around it ("<strong>Bold </strong>next"), so keep it there.
  const parentTag = el.tagName?.toLowerCase();
  const parentInline = INLINE_TAGS.has(parentTag) && parentTag !== "br";
  kids.forEach((child, index) => {
    if (child.type === "text") {
      const raw = child.data || "";
      if (!raw.trim()) {
        // keep a single space only between inline siblings
        const prev = kids.slice(0, index).reverse().find((n) => n.type !== "comment");
        const next = kids.slice(index + 1).find((n) => n.type !== "comment");
        const prevInline = prev && (prev.type === "text" ? true : INLINE_TAGS.has(prev.tagName?.toLowerCase()));
        const nextInline = next && (next.type === "text" ? true : INLINE_TAGS.has(next.tagName?.toLowerCase()));
        if (prevInline && nextInline) out.push(" ");
        return;
      }
      let text = raw.replace(/\s+/g, " ");
      if (!parentInline && !prevIsInline(kids, index)) text = text.replace(/^\s+/, "");
      if (!parentInline && !nextIsInline(kids, index)) text = text.replace(/\s+$/, "");
      if (text) out.push(text);
      return;
    }
    if (child.type !== "tag") return;
    const node = convertNode($, child);
    if (Array.isArray(node)) out.push(...node);
    else if (node) out.push(node);
  });
  return out;
}
function prevIsInline(kids, index) {
  for (let i = index - 1; i >= 0; i--) { const n = kids[i]; if (n.type === "comment") continue; return n.type === "text" ? true : INLINE_TAGS.has(n.tagName?.toLowerCase()); }
  return false;
}
function nextIsInline(kids, index) {
  for (let i = index + 1; i < kids.length; i++) { const n = kids[i]; if (n.type === "comment") continue; return n.type === "text" ? true : INLINE_TAGS.has(n.tagName?.toLowerCase()); }
  return false;
}

function convertNode($, el) {
  const tag = el.tagName?.toLowerCase();
  if (!tag) return null;
  if (["script", "style", "template", "noscript", "link", "meta", "source", "track"].includes(tag)) return null;
  const $el = $(el);
  const attrs = el.attribs || {};

  if (tag === "c-dato-image") return convertChildren($, el);

  if (tag === "c-rive") {
    const src = mapAsset(attrs["data-src"] || "");
    const wrapEl = $el.children("div").first();
    const innerEl = wrapEl.children("div").first();
    const canvasEl = innerEl.children("canvas").first();
    const reveal = attrs["data-reveal"] !== "false";
    return {
      t: "Rive",
      src,
      wrap: wrapEl.attr("class") || "",
      inner: innerEl.attr("class") || "h-full w-full",
      canvas: canvasEl.attr("class") || "h-full w-full",
      reveal,
      delay: attrs["data-reveal-delay"] ? parseFloat(attrs["data-reveal-delay"]) : undefined,
      tx: attrs["data-reveal-translate-x"] && attrs["data-reveal-translate-x"] !== "0%" ? attrs["data-reveal-translate-x"] : undefined,
    };
  }

  if (tag === "video") {
    const sources = $el.children("source").map((i, s) => ({ src: mapAsset($(s).attr("data-src") || $(s).attr("src") || ""), type: $(s).attr("type") || "" })).get().filter((s) => s.src);
    const style = cleanStyle(attrs.style);
    return {
      t: "video",
      c: attrs.class || undefined,
      poster: attrs.poster ? mapAsset(attrs.poster) : undefined,
      w: attrs.width ? Number(attrs.width) : undefined,
      h: attrs.height ? Number(attrs.height) : undefined,
      loop: "loop" in attrs,
      sources,
      style: style || undefined,
    };
  }

  if (tag === "img") {
    let src = attrs.src && !attrs.src.startsWith("data:") ? attrs.src : null;
    if (!src) src = attrs["data-src"] || bestFromSrcset(attrs.srcset);
    if (!src || src.startsWith("data:")) return null;
    const node = { t: "img", src: mapAsset(src) };
    if (attrs.alt) node.alt = attrs.alt;
    if (attrs.class) node.c = attrs.class;
    if (attrs.width) node.w = Number(attrs.width);
    if (attrs.height) node.h = Number(attrs.height);
    if (attrs.loading) node.loading = attrs.loading;
    if (attrs.title) node.title = attrs.title;
    const style = cleanStyle(attrs.style);
    if (style) node.style = style;
    return node;
  }

  if (tag === "astro-island") {
    const comp = attrs["component-url"] || "";
    if (comp.includes("ContactForm")) return { t: "ContactForm" };
    if (comp.includes("TeamMemberModal")) return { t: "TeamMemberModal", data: attrs.props || "" };
    return null;
  }

  if (tag === "c-button-quote") {
    return { t: "QuoteButton", href: attrs.href || "/contact-us", c: attrs.class || undefined };
  }

  // generic element
  const node = { t: tag };
  let cls = attrs.class || "";
  if (cls) node.c = cls.replace(/\s+/g, " ").trim();
  const a = {};
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") continue;
    if (DROP_ATTRS.has(k) || k.startsWith("data-astro-cid")) continue;
    if (k === "style") { const s = cleanStyle(v); if (s) a.style = s; continue; }
    if (k === "src" || k === "data-src") { continue; }
    if (k === "href") { a.href = v; continue; }
    if (k.startsWith("data-scroll")) continue;
    if (k === "data-datocms-image") continue;
    if (k === "target" && v === "_self") continue;
    a[k] = v;
  }
  // keep src only for non-img elements that need it (none), drop empty
  const hasProgress = "data-scroll-css-progress" in attrs;
  // scroll-state mapping for the React scroll engine
  const clsList = cls.split(/\s+/);
  if (hasProgress) {
    a["data-css-progress"] = "enter";
    if (attrs["data-scroll-offset"]) a["data-hold-progress"] = "";
  } else if (clsList.includes("p-reveal")) {
    a["data-inview"] = "";
  } else if (clsList.includes("underline-wave") || clsList.includes("p-wave-scroll") || clsList.includes("c-tile-animated")) {
    a["data-once-inview"] = "";
  } else if ("data-scroll" in attrs) {
    a["data-once-inview"] = "";
  }
  if (attrs["data-scroll-speed"] && parseFloat(attrs["data-scroll-speed"]) !== 0 && !hasProgress) {
    a["data-parallax"] = attrs["data-scroll-speed"];
  }
  if (tag === "svg" || tag === "path" || tag === "g" || tag === "circle" || tag === "rect" || tag === "line" || tag === "polyline" || tag === "polygon" || tag === "defs" || tag === "linearGradient" || tag === "radialGradient" || tag === "stop" || tag === "clipPath" || tag === "mask" || tag === "use" || tag === "ellipse" || tag === "text" || tag === "tspan") {
    // keep svg naming exact
  }
  if (Object.keys(a).length) node.a = a;
  const children = convertChildren($, el);
  if (children.length) node.k = children;
  if (tag === "c-loop-video" || tag === "c-progress-indicator" || tag === "c-divider" || tag === "c-callout" || tag === "c-anchors-nav" || tag === "c-manifesto" || tag === "c-cards-carousel" || tag === "c-rail" || tag === "c-hero-masonry" || tag === "c-hero-illustration" || tag === "c-cls-hero" || tag === "c-cls-manifesto" || tag === "c-cls-decisions" || tag === "c-cls-decision-case" || tag === "c-process-callout" || tag === "c-inner-parallax" || tag === "c-pricing-hero" || tag === "c-study-builder" || tag === "c-articles-filters") {
    node.custom = true;
  }
  return node;
}

// ---- run ----
if (fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".html"));
let count = 0, bytes = 0;
const index = [];
for (const f of files) {
  const name = f.replace(/\.html$/, "");
  const urlPath = "/" + name.replace(/_/g, "/");
  const html = fs.readFileSync(path.join(SRC, f), "utf8");
  const $ = cheerio.load(html);
  const template = $("html").attr("data-template") || "page";
  if (template === "home" || name === "index") continue;
  const title = $("title").text().trim();
  const description = $('meta[name="description"]').attr("content") || "";
  const inner = $(".transition-inner").first();
  const footerEl = inner.find("footer.c-footer").first();
  let footer = null;
  if (footerEl.length) {
    const cta = footerEl.find("a.c-button").first();
    footer = { ctaHref: cta.attr("href") || "/contact-us", ctaLabel: cta.find(".c-button_label").first().text().trim() || "Get a quote" };
    footerEl.remove();
  }
  const sections = convertChildren($, inner.get(0));
  const page = { path: urlPath, template, title, description, footer, main: sections };
  const dest = path.join(OUT, urlPath + ".json");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const json = JSON.stringify(page);
  fs.writeFileSync(dest, json);
  bytes += json.length; count++;
  index.push({ path: urlPath, file: urlPath.slice(1) + ".json", template, title });
}
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index));
console.log("pages", count, "total MB", (bytes / 1048576).toFixed(1));
const sizes = index.map((p) => [p.path, fs.statSync(path.join(OUT, p.file)).size]).sort((a, b) => b[1] - a[1]).slice(0, 8);
console.log(sizes.map((s) => s[0] + " " + (s[1] / 1024).toFixed(0) + "KB").join("\n"));
