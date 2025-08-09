import { RawPost } from "./types";

// Basit bir etkileşim skoru
export function score(p: RawPost): number {
  const { likes, comments, reposts = 0, quotes = 0, views = 0 } = p.metrics;
  const s = likes * 1 + comments * 2 + reposts * 2 + quotes * 1.5 + Math.min(views, 5000) * 0.001;
  return Math.round(s * 100) / 100;
}

export function rank(posts: RawPost[]): RawPost[] {
  return [...posts].sort((a, b) => score(b) - score(a));
}
