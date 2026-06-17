export type ContentType = "social" | "email" | "blog" | "caption";
export type Platform = "x" | "linkedin" | "instagram" | "email";
export type ContentStatus = "draft" | "queued" | "published" | "failed";
export type Tone = "professional" | "casual" | "humorous" | "urgent";

export interface ContentItem {
  id: string;
  title: string | null;
  body: string;
  content_type: ContentType;
  platform: Platform;
  tone: Tone | null;
  status: ContentStatus;
  scheduled_at: string | null;
  published_at: string | null;
  engagement_metrics: {
    views?: number;
    clicks?: number;
    shares?: number;
    replies?: number;
  };
  created_at: string;
  updated_at: string;
}

export interface AnalyticsEvent {
  id: string;
  content_item_id: string;
  event_type: "view" | "click" | "share" | "reply";
  event_count: number;
  recorded_at: string;
}

export interface GenerateContentRequest {
  prompt: string;
  type: ContentType;
  platform: Platform;
  tone: Tone;
}

export interface GenerateContentResponse {
  content: string;
  tokens_used?: number;
}
