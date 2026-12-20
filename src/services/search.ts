// Accent- and case-insensitive matching shared by every search box in the app.
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Every word of the query must appear somewhere in the haystack. */
export function matches(query: string, ...fields: string[]): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = normalize(fields.join(" "));
  return words.every((w) => hay.includes(w));
}

/** Livestreams are titled "Directo 🔴 …" / "Live 🔴 …" by the feed. */
export function isLivestream(title: string): boolean {
  return /🔴|\bdirecto\b|\blive(stream)?\b|\bao vivo\b/i.test(title);
}

export type VideoCategory = "videos" | "shorts" | "live";
export type VideoFilter = "all" | VideoCategory;
type CategorizedVideo = { title: string; kind?: "short" };

export function videoCategory(video: CategorizedVideo): VideoCategory {
  if (video.kind === "short") return "shorts";
  return isLivestream(video.title) ? "live" : "videos";
}

export function videoCounts(items: readonly CategorizedVideo[]): Record<VideoFilter, number> {
  const counts = { all: items.length, videos: 0, shorts: 0, live: 0 };
  for (const item of items) counts[videoCategory(item)]++;
  return counts;
}
