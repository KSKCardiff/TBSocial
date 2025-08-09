export type SourcePlatform = "x" | "instagram";

export interface Account {
  platform: SourcePlatform;
  handle: string; // X: username; IG: username
  url: string;
}

export interface RawPost {
  id: string;
  platform: SourcePlatform;
  author: string; // handle
  url: string;
  text?: string;
  createdAt: string; // ISO
  metrics: { likes: number; comments: number; reposts?: number; quotes?: number; views?: number };
}

export interface RankedResult {
  winner: RawPost | null;
  candidates: RawPost[];
}
