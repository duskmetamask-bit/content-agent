import { ReactNode } from "react";

interface KPICardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
}

export default function KPICard({ icon, label, value, trend, trendUp }: KPICardProps) {
  return (
    <div className="bg-surface-1 rounded-lg p-6 border border-hairline hover:-translate-y-0.5 transition-transform duration-150">
      <div className="text-accent mb-3">{icon}</div>
      <div className="text-display-md font-semibold text-ink-primary mb-1">{value}</div>
      <div className="text-body-sm text-ink-subtle">{label}</div>
      {trend && (
        <div className={`text-caption mt-2 ${trendUp ? "text-semantic-success" : "text-red-400"}`}>
          {trend}
        </div>
      )}
    </div>
  );
}
