"use client";

import { useState } from "react";
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react";
import ContentCard from "@/components/ContentCard";
import Button from "@/components/Button";
import ToastContainer from "@/components/ToastContainer";
import { mockContentItems } from "@/app/data";
import { ContentStatus } from "@/app/types";

type Tab = "queued" | "published" | "draft" | "failed";

const tabs: { value: Tab; label: string; icon: React.ReactNode }[] = [
  { value: "queued", label: "Queued", icon: <Clock size={14} strokeWidth={1.5} /> },
  { value: "published", label: "Published", icon: <CheckCircle size={14} strokeWidth={1.5} /> },
  { value: "draft", label: "Drafts", icon: <AlertCircle size={14} strokeWidth={1.5} /> },
  { value: "failed", label: "Failed", icon: <XCircle size={14} strokeWidth={1.5} /> },
];

const statusCounts = {
  queued: mockContentItems.filter((i) => i.status === "queued").length,
  published: mockContentItems.filter((i) => i.status === "published").length,
  draft: mockContentItems.filter((i) => i.status === "draft").length,
  failed: mockContentItems.filter((i) => i.status === "failed").length,
};

export default function SchedulerPage() {
  const [activeTab, setActiveTab] = useState<Tab>("queued");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const items = mockContentItems.filter((item) => item.status === activeTab);
  const selectedItem = mockContentItems.find((i) => i.id === selectedId) ?? null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-display-md font-semibold text-ink-primary mb-2">Scheduler</h1>
        <p className="text-body-lg text-ink-muted">Manage your content queue and publishing schedule</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-hairline mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`
              flex items-center gap-2 px-4 py-3 text-body-sm font-medium transition-colors duration-150
              border-b-2 -mb-px
              ${activeTab === tab.value
                ? "border-accent text-ink-primary"
                : "border-transparent text-ink-subtle hover:text-ink-primary"
              }
            `}
          >
            {tab.icon}
            {tab.label}
            <span className={`
              px-1.5 py-0.5 rounded-xs text-caption
              ${activeTab === tab.value ? "bg-accent/20 text-accent-hover" : "bg-hairline text-ink-subtle"}
            `}>
              {statusCounts[tab.value]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content list */}
        <div className="lg:col-span-2">
          {items.length === 0 ? (
            <div className="bg-surface-1 rounded-lg p-8 border border-hairline text-center">
              <Calendar size={48} strokeWidth={1} className="mx-auto text-ink-subtle mb-4" />
              <p className="text-body text-ink-muted">No {activeTab} content</p>
              <p className="text-body-sm text-ink-subtle mt-1">
                {activeTab === "queued"
                  ? "Create content and schedule it for publishing"
                  : "Content will appear here when it has this status"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item) => (
                <ContentCard
                  key={item.id}
                  item={item}
                  selected={selectedId === item.id}
                  onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div>
          {selectedItem ? (
            <div className="bg-surface-1 rounded-lg p-6 border border-hairline sticky top-24">
              <h3 className="text-card-title font-medium text-ink-primary mb-4">
                {selectedItem.title || "Untitled"}
              </h3>

              <div className="space-y-3 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-ink-subtle">Platform</span>
                  <span className="text-ink-primary capitalize">{selectedItem.platform}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-subtle">Type</span>
                  <span className="text-ink-primary capitalize">{selectedItem.content_type}</span>
                </div>
                {selectedItem.tone && (
                  <div className="flex justify-between">
                    <span className="text-ink-subtle">Tone</span>
                    <span className="text-ink-primary capitalize">{selectedItem.tone}</span>
                  </div>
                )}
                {selectedItem.scheduled_at && (
                  <div className="flex justify-between">
                    <span className="text-ink-subtle">Scheduled</span>
                    <span className="text-ink-primary">
                      {new Date(selectedItem.scheduled_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                )}
                {selectedItem.published_at && (
                  <div className="flex justify-between">
                    <span className="text-ink-subtle">Published</span>
                    <span className="text-ink-primary">
                      {new Date(selectedItem.published_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-hairline mt-4 pt-4">
                <p className="text-body-sm text-ink-primary leading-relaxed">
                  {selectedItem.body}
                </p>
              </div>

              <div className="flex gap-2 mt-4">
                {selectedItem.status === "queued" && (
                  <Button variant="primary" size="sm" className="flex-1">
                    Publish Now
                  </Button>
                )}
                {selectedItem.status === "draft" && (
                  <Button variant="primary" size="sm" className="flex-1">
                    Queue
                  </Button>
                )}
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
                <Button variant="danger" size="sm">
                  Delete
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-surface-1 rounded-lg p-6 border border-hairline text-center">
              <p className="text-body-sm text-ink-subtle">Select an item to see details</p>
            </div>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
