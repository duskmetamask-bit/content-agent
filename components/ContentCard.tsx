import { ContentItem } from "@/app/types";
import { Clock, Eye, MousePointer, Share2, MessageCircle } from "lucide-react";

type Status = ContentItem["status"];

const statusConfig: Record<Status, { label: string; className: string }> = {
  draft: { label: "Draft", className: "bg-hairline text-ink-subtle" },
  queued: { label: "Queued", className: "bg-accent/20 text-accent-hover" },
  published: { label: "Published", className: "bg-semantic-success/20 text-semantic-success" },
  failed: { label: "Failed", className: "bg-red-500/20 text-red-400" },
};

const platformConfig: Record<string, { label: string; color: string }> = {
  x: { label: "X", color: "bg-slate-700 text-slate-200" },
  linkedin: { label: "LinkedIn", color: "bg-blue-700 text-blue-200" },
  instagram: { label: "Instagram", color: "bg-pink-700 text-pink-200" },
  email: { label: "Email", color: "bg-emerald-700 text-emerald-200" },
};

const typeConfig: Record<string, { label: string }> = {
  social: { label: "Social" },
  email: { label: "Email" },
  blog: { label: "Blog" },
  caption: { label: "Caption" },
};

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface ContentCardProps {
  item: ContentItem;
  onClick?: () => void;
  selected?: boolean;
}

export default function ContentCard({ item, onClick, selected }: ContentCardProps) {
  const status = statusConfig[item.status];
  const platform = platformConfig[item.platform] ?? { label: item.platform, color: "bg-hairline text-ink-subtle" };
  const type = typeConfig[item.content_type] ?? { label: item.content_type };

  return (
    <article
      onClick={onClick}
      className={`
        bg-surface-1 rounded-lg p-4 cursor-pointer transition-all duration-150 border
        ${selected ? "border-accent shadow-focus" : "border-hairline hover:border-hairline-strong hover:shadow-lift hover:-translate-y-0.5"}
      `}
    >
      {/* Top row: platform + type badges */}
      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-0.5 rounded-xs text-caption font-medium ${platform.color}`}>
          {platform.label}
        </span>
        <span className="text-caption text-ink-subtle">{type.label}</span>
      </div>

      {/* Title */}
      {item.title && (
        <h3 className="text-body-sm font-medium text-ink-primary mb-2 line-clamp-1">
          {item.title}
        </h3>
      )}

      {/* Body preview */}
      <p className="text-body-sm text-ink-muted mb-3 line-clamp-2">
        {item.body}
      </p>

      {/* Bottom row: date + status + metrics */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-caption text-ink-subtle">
          {item.scheduled_at ? (
            <span className="flex items-center gap-1">
              <Clock size={12} strokeWidth={1.5} />
              {formatDate(item.scheduled_at)}
            </span>
          ) : item.published_at ? (
            <span className="flex items-center gap-1">
              <Eye size={12} strokeWidth={1.5} />
              {formatDate(item.published_at)}
            </span>
          ) : (
            <span>{formatDate(item.created_at)}</span>
          )}
        </div>

        <span className={`px-2 py-0.5 rounded-xs text-caption font-medium ${status.className}`}>
          {status.label}
        </span>
      </div>

      {/* Engagement metrics */}
      {item.status === "published" && item.engagement_metrics && (
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-hairline">
          {item.engagement_metrics.views != null && (
            <span className="flex items-center gap-1 text-caption text-ink-subtle">
              <Eye size={12} strokeWidth={1.5} />
              {item.engagement_metrics.views.toLocaleString()}
            </span>
          )}
          {item.engagement_metrics.clicks != null && (
            <span className="flex items-center gap-1 text-caption text-ink-subtle">
              <MousePointer size={12} strokeWidth={1.5} />
              {item.engagement_metrics.clicks.toLocaleString()}
            </span>
          )}
          {item.engagement_metrics.shares != null && (
            <span className="flex items-center gap-1 text-caption text-ink-subtle">
              <Share2 size={12} strokeWidth={1.5} />
              {item.engagement_metrics.shares}
            </span>
          )}
          {item.engagement_metrics.replies != null && (
            <span className="flex items-center gap-1 text-caption text-ink-subtle">
              <MessageCircle size={12} strokeWidth={1.5} />
              {item.engagement_metrics.replies}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

export { statusConfig, platformConfig, typeConfig };
