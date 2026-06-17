"use client";

import { useState } from "react";
import { BarChart2, TrendingUp, Eye, MousePointer, Share2, MessageCircle } from "lucide-react";
import KPICard from "@/components/KPICard";
import ToastContainer from "@/components/ToastContainer";
import { mockContentItems, mockStats } from "@/app/data";

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  const publishedItems = mockContentItems.filter((i) => i.status === "published");
  const totalViews = publishedItems.reduce((sum, i) => sum + (i.engagement_metrics.views || 0), 0);
  const totalClicks = publishedItems.reduce((sum, i) => sum + (i.engagement_metrics.clicks || 0), 0);
  const totalShares = publishedItems.reduce((sum, i) => sum + (i.engagement_metrics.shares || 0), 0);
  const totalReplies = publishedItems.reduce((sum, i) => sum + (i.engagement_metrics.replies || 0), 0);

  // Simple bar chart for engagement trend
  const maxViews = Math.max(...mockStats.engagementTrend.map((d) => d.views));

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display-md font-semibold text-ink-primary mb-2">Analytics</h1>
          <p className="text-body-lg text-ink-muted">Track your content performance</p>
        </div>
        <div className="flex gap-2">
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`
                px-3 py-1.5 rounded-md text-body-sm transition-colors duration-150
                ${period === p
                  ? "bg-accent text-white"
                  : "bg-surface-1 text-ink-subtle border border-hairline hover:text-ink-primary"
                }
              `}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          icon={<Eye size={24} strokeWidth={1.5} />}
          label="Total Views"
          value={totalViews.toLocaleString()}
          trend="+18% vs last period"
          trendUp
        />
        <KPICard
          icon={<MousePointer size={24} strokeWidth={1.5} />}
          label="Total Clicks"
          value={totalClicks.toLocaleString()}
          trend="+12% vs last period"
          trendUp
        />
        <KPICard
          icon={<Share2 size={24} strokeWidth={1.5} />}
          label="Total Shares"
          value={totalShares.toLocaleString()}
          trend="+8% vs last period"
          trendUp
        />
        <KPICard
          icon={<MessageCircle size={24} strokeWidth={1.5} />}
          label="Total Replies"
          value={totalReplies.toLocaleString()}
          trend="+5% vs last period"
          trendUp
        />
      </div>

      {/* Engagement trend chart */}
      <div className="bg-surface-1 rounded-lg p-6 border border-hairline mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-headline font-semibold text-ink-primary">Engagement Trend</h2>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-caption text-ink-subtle">
              <span className="w-3 h-3 rounded-xs bg-accent" /> Views
            </span>
            <span className="flex items-center gap-1.5 text-caption text-ink-subtle">
              <span className="w-3 h-3 rounded-xs bg-accent/50" /> Clicks
            </span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="h-48 flex items-end gap-1">
          {mockStats.engagementTrend.map((d, i) => {
            const heightPct = (d.views / maxViews) * 100;
            const clickHeightPct = (d.clicks / maxViews) * 100;
            return (
              <div key={i} className="flex-1 flex items-end gap-0.5 group">
                <div
                  className="flex-1 bg-accent/80 rounded-t-sm hover:bg-accent transition-colors cursor-pointer relative"
                  style={{ height: `${heightPct}%` }}
                  title={`${d.date}: ${d.views.toLocaleString()} views`}
                >
                  <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-surface-2 border border-hairline rounded px-2 py-1 text-caption text-ink-primary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {d.views.toLocaleString()}
                  </div>
                </div>
                <div
                  className="flex-1 bg-accent/30 rounded-t-sm"
                  style={{ height: `${clickHeightPct}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="flex gap-1 mt-2 overflow-hidden">
          {mockStats.engagementTrend.map((d, i) => (
            <div key={i} className="flex-1 text-center text-caption text-ink-subtle truncate">
              {i % 3 === 0 ? new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}
            </div>
          ))}
        </div>
      </div>

      {/* Platform breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-headline font-semibold text-ink-primary mb-4">By Platform</h2>
          <div className="bg-surface-1 rounded-lg border border-hairline overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="text-left text-caption font-medium text-ink-subtle px-4 py-3">Platform</th>
                  <th className="text-right text-caption font-medium text-ink-subtle px-4 py-3">Posts</th>
                  <th className="text-right text-caption font-medium text-ink-subtle px-4 py-3">Avg. Engagement</th>
                </tr>
              </thead>
              <tbody>
                {mockStats.platformBreakdown.map((p, i) => (
                  <tr key={p.platform} className={`border-hairline ${i > 0 ? "border-t" : ""}`}>
                    <td className="px-4 py-3 text-body-sm text-ink-primary font-medium">{p.platform}</td>
                    <td className="px-4 py-3 text-body-sm text-ink-muted text-right">{p.posts}</td>
                    <td className="px-4 py-3 text-body-sm text-ink-primary text-right">{p.avgEngagement}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top content */}
        <div>
          <h2 className="text-headline font-semibold text-ink-primary mb-4">Top Content</h2>
          <div className="space-y-3">
            {publishedItems
              .sort((a, b) => (b.engagement_metrics.views || 0) - (a.engagement_metrics.views || 0))
              .slice(0, 5)
              .map((item, i) => (
                <div key={item.id} className="bg-surface-1 rounded-lg p-4 border border-hairline">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-caption text-ink-subtle">#{i + 1}</span>
                        <span className="text-body-sm font-medium text-ink-primary truncate">
                          {item.title || item.body.slice(0, 40)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-caption text-ink-subtle">
                        <span className="capitalize">{item.platform}</span>
                        <span>{(item.engagement_metrics.views || 0).toLocaleString()} views</span>
                        <span>{(item.engagement_metrics.clicks || 0).toLocaleString()} clicks</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
