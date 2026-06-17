"use client";

import { useState } from "react";
import { Sparkles, RefreshCw, Copy, Check } from "lucide-react";
import Button from "@/components/Button";
import ToastContainer, { toast } from "@/components/ToastContainer";
import { ContentType, Platform, Tone } from "@/app/types";

const contentTypes: { value: ContentType; label: string; charLimit: number }[] = [
  { value: "social", label: "Social Post", charLimit: 280 },
  { value: "email", label: "Email", charLimit: 2000 },
  { value: "blog", label: "Blog Post", charLimit: 3000 },
  { value: "caption", label: "Caption", charLimit: 150 },
];

const platforms: { value: Platform; label: string }[] = [
  { value: "x", label: "X / Twitter" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "instagram", label: "Instagram" },
  { value: "email", label: "Email" },
];

const tones: { value: Tone; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "humorous", label: "Humorous" },
  { value: "urgent", label: "Urgent" },
];

const charLimits: Record<ContentType, number> = {
  social: 280,
  email: 2000,
  blog: 3000,
  caption: 150,
};

export default function CreatePage() {
  const [contentType, setContentType] = useState<ContentType>("social");
  const [platform, setPlatform] = useState<Platform>("x");
  const [tone, setTone] = useState<Tone>("professional");
  const [prompt, setPrompt] = useState("");
  const [generated, setGenerated] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const charLimit = charLimits[contentType];
  const charCount = generated.length;
  const isOverLimit = charCount > charLimit;

  async function handleGenerate() {
    if (!prompt.trim()) {
      toast("Please enter a content brief", "error");
      return;
    }
    setIsGenerating(true);
    try {
      const res = await fetch("/api/content/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, type: contentType, platform, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setGenerated(data.content);
      toast("Content generated successfully", "success");
    } catch (err: any) {
      toast(err.message || "Generation failed", "error");
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSave() {
    if (!generated.trim()) {
      toast("Nothing to save", "error");
      return;
    }
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: prompt.slice(0, 40),
          body: generated,
          content_type: contentType,
          platform,
          tone,
          status: "draft",
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      toast("Content saved to drafts", "success");
    } catch {
      toast("Failed to save content", "error");
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast("Copied to clipboard", "success");
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-display-md font-semibold text-ink-primary mb-2">Create Content</h1>
        <p className="text-body-lg text-ink-muted">Generate AI-powered content in seconds</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div className="space-y-6">
          {/* Content Type */}
          <div>
            <label className="block text-body-sm font-medium text-ink-primary mb-2">Content Type</label>
            <div className="grid grid-cols-2 gap-2">
              {contentTypes.map((ct) => (
                <button
                  key={ct.value}
                  onClick={() => setContentType(ct.value)}
                  className={`
                    px-3 py-2 rounded-md text-body-sm text-left transition-all duration-150 border
                    ${contentType === ct.value
                      ? "bg-surface-2 border-accent text-ink-primary"
                      : "bg-surface-1 border-hairline text-ink-subtle hover:text-ink-primary hover:border-hairline-strong"
                    }
                  `}
                >
                  <div className="font-medium">{ct.label}</div>
                  <div className="text-caption text-ink-subtle">{ct.charLimit} chars</div>
                </button>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <label className="block text-body-sm font-medium text-ink-primary mb-2">Platform</label>
            <div className="grid grid-cols-2 gap-2">
              {platforms.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPlatform(p.value)}
                  className={`
                    px-3 py-2 rounded-md text-body-sm text-left transition-all duration-150 border
                    ${platform === p.value
                      ? "bg-surface-2 border-accent text-ink-primary"
                      : "bg-surface-1 border-hairline text-ink-subtle hover:text-ink-primary hover:border-hairline-strong"
                    }
                  `}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tone */}
          <div>
            <label className="block text-body-sm font-medium text-ink-primary mb-2">Tone</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTone(t.value)}
                  className={`
                    px-3 py-1.5 rounded-md text-body-sm transition-all duration-150 border
                    ${tone === t.value
                      ? "bg-accent text-white"
                      : "bg-surface-1 border-hairline text-ink-subtle hover:text-ink-primary hover:border-hairline-strong"
                    }
                  `}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt */}
          <div>
            <label className="block text-body-sm font-medium text-ink-primary mb-2">
              Content Brief
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Announce our new AI-powered scheduling feature. Mention it's available now and include a call to action."
              rows={5}
              className="
                w-full bg-canvas border border-hairline rounded-md px-3 py-2
                text-body text-ink-primary placeholder:text-ink-subtle
                focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20
                resize-none transition-colors duration-150
              "
            />
          </div>

          {/* Generate button */}
          <Button
            variant="primary"
            size="lg"
            icon={<Sparkles size={18} strokeWidth={1.5} />}
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating..." : "Generate Content"}
          </Button>
        </div>

        {/* Right: Preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-body-sm font-medium text-ink-primary">
              Generated Content
            </label>
            {generated && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-caption text-ink-subtle hover:text-ink-primary transition-colors"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex items-center gap-1 text-caption text-ink-subtle hover:text-ink-primary transition-colors"
                >
                  <RefreshCw size={12} className={isGenerating ? "animate-spin" : ""} />
                  Regenerate
                </button>
              </div>
            )}
          </div>

          <textarea
            value={generated}
            onChange={(e) => setGenerated(e.target.value)}
            placeholder="Your generated content will appear here. Edit it freely before saving."
            rows={14}
            className={`
              w-full bg-surface-1 border rounded-md px-3 py-2
              text-body text-ink-primary placeholder:text-ink-subtle
              focus:outline-none focus:ring-2 resize-none transition-colors duration-150
              ${isOverLimit ? "border-red-500 focus:ring-red-500/20" : "border-hairline focus:border-accent focus:ring-accent/20"}
            `}
          />

          {/* Char count + limit */}
          <div className="flex items-center justify-between mt-2">
            <div
              className={`text-caption ${isOverLimit ? "text-red-400" : "text-ink-subtle"}`}
            >
              {charCount} / {charLimit} characters
            </div>
            {isOverLimit && (
              <span className="text-caption text-red-400">
                Over limit by {charCount - charLimit}
              </span>
            )}
          </div>

          {/* Save button */}
          {generated && (
            <div className="mt-4 flex gap-3">
              <Button variant="primary" onClick={handleSave} className="flex-1">
                Save as Draft
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setGenerated("");
                  setPrompt("");
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
