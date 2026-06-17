import { NextRequest, NextResponse } from "next/server";
import { mockContentItems, mockStats } from "@/app/data";

export async function GET(_request: NextRequest) {
  const published = mockContentItems.filter((i) => i.status === "published");
  const totalViews = published.reduce((sum, i) => sum + (i.engagement_metrics.views || 0), 0);
  const totalClicks = published.reduce((sum, i) => sum + (i.engagement_metrics.clicks || 0), 0);
  const totalShares = published.reduce((sum, i) => sum + (i.engagement_metrics.shares || 0), 0);
  const totalReplies = published.reduce((sum, i) => sum + (i.engagement_metrics.replies || 0), 0);
  const engagementRate = totalViews > 0 ? ((totalClicks + totalShares + totalReplies) / totalViews) * 100 : 0;

  return NextResponse.json({
    summary: {
      totalViews,
      totalClicks,
      totalShares,
      totalReplies,
      engagementRate: engagementRate.toFixed(1),
      totalPosts: published.length,
    },
    trend: mockStats.engagementTrend,
    platformBreakdown: mockStats.platformBreakdown,
  });
}
