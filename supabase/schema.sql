-- Content Agent — Supabase Schema
-- Run this in the Supabase SQL Editor to set up the database

-- Content items: AI-generated or manually created content
CREATE TABLE IF NOT EXISTS content_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  body TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('social', 'email', 'blog', 'caption')),
  platform TEXT NOT NULL CHECK (platform IN ('x', 'linkedin', 'instagram', 'email')),
  tone TEXT CHECK (tone IN ('professional', 'casual', 'humorous', 'urgent')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'queued', 'published', 'failed')),
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  engagement_metrics JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Analytics events: engagement tracking
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_item_id UUID REFERENCES content_items(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('view', 'click', 'share', 'reply')),
  event_count INTEGER DEFAULT 1,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast content lookups by status
CREATE INDEX IF NOT EXISTS idx_content_items_status ON content_items(status);
CREATE INDEX IF NOT EXISTS idx_content_items_platform ON content_items(platform);
CREATE INDEX IF NOT EXISTS idx_content_items_type ON content_items(content_type);
CREATE INDEX IF NOT EXISTS idx_content_items_scheduled ON content_items(scheduled_at) WHERE scheduled_at IS NOT NULL;

-- Index for analytics queries
CREATE INDEX IF NOT EXISTS idx_analytics_content ON analytics_events(content_item_id);
CREATE INDEX IF NOT EXISTS idx_analytics_type ON analytics_events(event_type);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER content_items_updated_at
  BEFORE UPDATE ON content_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Row Level Security
ALTER TABLE content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Policy: users can read/write their own content (user_id from auth)
-- For Phase 1, we use a placeholder user_id. Replace with actual auth integration.
CREATE POLICY "Users can manage own content"
  ON content_items
  FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can read own analytics"
  ON analytics_events
  FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own analytics"
  ON analytics_events
  FOR INSERT
  WITH CHECK (true);

-- Sample data for development
INSERT INTO content_items (title, body, content_type, platform, tone, status, engagement_metrics, published_at)
VALUES
  (
    'Q3 Growth Announcement',
    'Excited to share that we grew 140% this quarter. Thank you to every customer who trusted us. Big things coming in Q4.',
    'social',
    'x',
    'professional',
    'published',
    '{"views": 4820, "clicks": 312, "shares": 87, "replies": 24}'::jsonb,
    '2026-06-10T09:00:00Z'
  ),
  (
    'New Feature Launch Email',
    'Introducing AI-powered scheduling. Plan your entire month of content in under 10 minutes.',
    'email',
    'email',
    'professional',
    'published',
    '{"views": 2100, "clicks": 840, "shares": 12, "replies": 31}'::jsonb,
    '2026-06-08T10:00:00Z'
  ),
  (
    'Behind the Scenes Blog',
    'How we rebuilt our content pipeline from scratch using AI agents.',
    'blog',
    'linkedin',
    'casual',
    'queued',
    '{}'::jsonb,
    NULL
  )
ON CONFLICT DO NOTHING;
