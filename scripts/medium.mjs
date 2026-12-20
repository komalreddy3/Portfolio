import { readFile, writeFile } from "node:fs/promises";
import { portfolioData } from "../src/data/portfolioData.js";

const OUT = new URL("../src/data/posts.json", import.meta.url);
const feedUrl = portfolioData.profile.medium.replace("medium.com/", "medium.com/feed/");

const cdata = (s) => s?.replace(/^<!\[CDATA\[|\]\]>$/g, "").trim();
const tag = (xml, name) => cdata(xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1]);
const text = (html) =>
  html.replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&#8217;/g, "’")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ").trim();

function excerpt(html) {
  const first = text(html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? "");
  const sentence = first.match(/^.{20,200}?[.?!](\s|$)/)?.[0].trim();
  return sentence || (first.length > 180 ? first.slice(0, first.lastIndexOf(" ", 177)) + "…" : first);
}

function parse(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
    const body = tag(it, "content:encoded") ?? "";
    const words = text(body).split(" ").length;
    const images = (body.match(/<img /g) || []).length;
    const img = body.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? null;
    const url = tag(it, "link").split("?")[0];
    return {
      id: url.split("-").pop(),
      title: tag(it, "title"),
      url,
      date: new Date(tag(it, "pubDate")).toISOString().slice(0, 10),
      readMin: Math.max(1, Math.round(words / 230 + images * 0.1)),
      excerpt: excerpt(body),
      cover: img && (img.match(/\/(\d\*[^/?]+)$/)?.[1] ?? img),
    };
  });
}

try {
  const res = await fetch(feedUrl, { headers: { "user-agent": "Mozilla/5.0 (portfolio build)" }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const posts = parse(await res.text());
  if (!posts.length) throw new Error("feed has no posts");
  await writeFile(OUT, JSON.stringify(posts, null, 2) + "\n");
  console.log(`medium: ${posts.length} post(s)`);
} catch (e) {
  const saved = JSON.parse(await readFile(OUT, "utf8").catch(() => "[]"));
  if (!saved.length) await writeFile(OUT, "[]\n");
  console.warn(`medium: feed failed (${e.message}), using ${saved.length} saved post(s)`);
}
