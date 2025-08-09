import { RawPost } from "./types";

const X_BEARER = process.env.X_BEARER;

async function getUserId(username: string) {
  const r = await fetch(`https://api.x.com/2/users/by/username/${username}`, {
    headers: { Authorization: `Bearer ${X_BEARER}` },
    cache: "no-store",
  });
  if (!r.ok) throw new Error("X user lookup failed");
  const j = await r.json();
  return j.data?.id as string;
}

export async function fetchXTweets(username: string, sinceISO: string): Promise<RawPost[]> {
  if (!X_BEARER) return [];
  const uid = await getUserId(username);
  const url = new URL(`https://api.x.com/2/users/${uid}/tweets`);
  url.searchParams.set("tweet.fields", "created_at,public_metrics");
  url.searchParams.set("max_results", "20");
  url.searchParams.set("exclude", "replies,retweets");
  const r = await fetch(url.toString(), { headers: { Authorization: `Bearer ${X_BEARER}` } });
  if (!r.ok) return [];
  const j = await r.json();
  const posts: RawPost[] = (j.data || []).map((t: any) => ({
    id: t.id,
    platform: "x",
    author: username,
    url: `https://x.com/${username}/status/${t.id}`,
    text: t.text,
    createdAt: t.created_at,
    metrics: {
      likes: t.public_metrics?.like_count ?? 0,
      comments: t.public_metrics?.reply_count ?? 0,
      reposts: t.public_metrics?.retweet_count ?? 0,
      quotes: t.public_metrics?.quote_count ?? 0,
      views: t.public_metrics?.impression_count ?? 0,
    },
  }));
  const since = new Date(sinceISO).getTime();
  return posts.filter(p => new Date(p.createdAt).getTime() >= since);
}
