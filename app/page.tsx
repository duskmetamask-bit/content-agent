"use client";

import { useState } from "react";
import { Calendar, Clock, TrendingUp, Zap } from "lucide-react";
import KPICard from "@/components/KPICard";
import ContentCard from "@/components/ContentCard";
import ToastContainer from "@/components/ToastContainer";
import { mockContentItems, mockStats } from "@/app/data";
import { ContentType, Platform } from "@/app/types";

const contentTypeFilters: { label: string; value: ContentType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Social", value: "social" },
  { label: "Email", value: "email" },
  { label: "Blog", value: "blog" },
  { label: "Caption", value: "caption" },
];

const platformFilters: { label: string; value: Platform | "all" }[] = [
  { label: "All Platforms", value: "all" },
  { label: "X", value: "x" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "Instagram", value: "instagram" },
  { label: "Email", value: "email" },
];

export default function DashboardPage() {
  const [typeFilter, setTypeFilter] = useState<ContentType | "all">("all");
  const [platformFilter, setPlatformFilter] = useState<Platform | "all">("all");

  const filtered = mockContentItems.filter((item) => {
    if (typeFilter !== "all" && item.content_type !== typeFilter) return false;
    if (platformFilter !== "all" && item.platform !== platformFilter) return false;
    return true;
  });

  const recentContent = [...mockContentItems]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-display-md font-semibold text-ink-primary mb-2">Dashboard</h1>
        <p className="text-body-lg text-ink-muted">Your content overview at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          icon={<Calendar size={24} strokeWidth={1.5} />}
          label="Total Posts"
          value={mockStats.totalPosts}
          trend="+12 this month"
          trendUp
        />
        <KPICard
          icon={<TrendingUp size={24} strokeWidth={1.5} />}
          label="Engagement Rate"
          value={`${mockStats.engagementRate}%`}
          trend="+2.1% vs last month"
          trendUp
        />
        <KPICard
          icon={<Zap size={24} strokeWidth={1.5} />}
          label="Scheduled"
          value={mockStats.scheduled}
          trend={`${mockStats.thisWeek.queued} queued this week`}
        />
        <KPICard
          icon={<Clock size={24} strokeWidth={1.5} />}
          label="Drafts"
          value={mockStats.thisWeek.draft}
          trend="Needs attention"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Content */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-headline font-semibold text-ink-primary">Recent Content</h2>
            <a href="/scheduler" className="text-body-sm text-accent hover:text-accent-hover transition-colors">
              View all
            </a>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {contentTypeFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setTypeFilter(f.value)}
                className={`
                  px-3 py-1.5 rounded-md text-body-sm transition-colors duration-150
                  ${typeFilter === f.value
                    ? "bg-accent text-white"
                    : "bg-surface-1 text-ink-subtle hover:text-ink-primary border border-hairline"
                  }
                `}
              >
                {f.label}
              </button>
            ))}
            <div className="border-l border-hairline mx-1" />
            {platformFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setPlatformFilter(f.value)}
                className={`
                  px-3 py-1.5 rounded-md text-body-sm transition-colors duration-150
                  ${platformFilter === f.value
                    ? "bg-surface-2 text-ink-primary border border-accent"
                    : "bg-surface-1 text-ink-subtle hover:text-ink-primary border border-hairline"
                  }
                `}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.slice(0, 6).map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Right sidebar: Top performing */}
        <div>
          <h2 className="text-headline font-semibold text-ink-primary mb-4">Top Performing</h2>
          <div className="bg-surface-1 rounded-lg p-4 border border-hairline">
            <div className="text-body-sm font-medium text-ink-primary mb-1">
              {mockStats.topPerforming}
            </div>
            <div className="text-caption text-ink-subtle mb-3">Published 8 days ago</div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-body font-semibold text-ink-primary">4.8K</div>
                <div className="text-caption text-ink-subtle">Views</div>
              </div>
              <div>
                <div className="text-body font-semibold text-ink-primary">312</div>
                <div className="text-caption text-ink-subtle">Clicks</div>
              </div>
              <div>
                <div className="text-body font-semibold text-ink-primary">87</div>
                <div className="text-caption text-ink-subtle">Shares</div>
              </div>
            </div>
          </div>

          {/* Platform breakdown */}
          <h2 className="text-headline font-semibold text-ink-primary mt-6 mb-4">By Platform</h2>
          <div className="space-y-3">
            {mockStats.platformBreakdown.map((p) => (
              <div key={p.platform} className="bg-surface-1 rounded-lg p-3 border border-hairline">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm font-medium text-ink-primary">{p.platform}</span>
                  <span className="text-caption text-ink-subtle">{p.posts} posts</span>
                </div>
                <div className="h-1 bg-hairline rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${(p.avgEngagement / 12) * 100}%` }}
                  />
                </div>
                <div className="text-caption text-ink-subtle mt-1">{p.avgEngagement}% avg engagement</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
