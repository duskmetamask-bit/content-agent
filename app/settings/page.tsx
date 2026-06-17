"use client";

import { useState } from "react";
import { Link2, Bell, Sparkles, ExternalLink } from "lucide-react";
import Button from "@/components/Button";
import ToastContainer from "@/components/ToastContainer";
import { toast } from "@/components/ToastContainer";

export default function SettingsPage() {
  const [aiTone, setAiTone] = useState("professional");
  const [autoHashtags, setAutoHashtags] = useState(true);
  const [emailDigest, setEmailDigest] = useState("weekly");
  const [xConnected] = useState(false);
  const [linkedinConnected] = useState(false);
  const [instagramConnected] = useState(false);

  function handleConnect(platform: string) {
    toast(`Connect ${platform} coming in Phase 2`, "info");
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-display-md font-semibold text-ink-primary mb-2">Settings</h1>
        <p className="text-body-lg text-ink-muted">Configure your content agent preferences</p>
      </div>

      <div className="space-y-8">
        {/* Channel Connections */}
        <section className="bg-surface-1 rounded-lg border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline">
            <h2 className="text-headline font-semibold text-ink-primary flex items-center gap-2">
              <Link2 size={20} strokeWidth={1.5} className="text-accent" />
              Channel Connections
            </h2>
            <p className="text-body-sm text-ink-subtle mt-1">
              Connect your social accounts to enable one-click publishing
            </p>
          </div>

          <div className="divide-y divide-hairline">
            {/* X / Twitter */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-body font-medium text-ink-primary">X / Twitter</div>
                <div className="text-caption text-ink-subtle">Post directly to your X timeline</div>
              </div>
              {xConnected ? (
                <span className="text-body-sm text-semantic-success">Connected</span>
              ) : (
                <Button variant="secondary" size="sm" onClick={() => handleConnect("X")}>
                  Connect
                </Button>
              )}
            </div>

            {/* LinkedIn */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-body font-medium text-ink-primary">LinkedIn</div>
                <div className="text-caption text-ink-subtle">Share articles and updates to LinkedIn</div>
              </div>
              {linkedinConnected ? (
                <span className="text-body-sm text-semantic-success">Connected</span>
              ) : (
                <Button variant="secondary" size="sm" onClick={() => handleConnect("LinkedIn")}>
                  Connect
                </Button>
              )}
            </div>

            {/* Instagram */}
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-body font-medium text-ink-primary">Instagram</div>
                <div className="text-caption text-ink-subtle">Schedule captions and story posts</div>
              </div>
              {instagramConnected ? (
                <span className="text-body-sm text-semantic-success">Connected</span>
              ) : (
                <Button variant="secondary" size="sm" onClick={() => handleConnect("Instagram")}>
                  Connect
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* AI Settings */}
        <section className="bg-surface-1 rounded-lg border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline">
            <h2 className="text-headline font-semibold text-ink-primary flex items-center gap-2">
              <Sparkles size={20} strokeWidth={1.5} className="text-accent" />
              AI Preferences
            </h2>
            <p className="text-body-sm text-ink-subtle mt-1">
              Customise how AI generates your content
            </p>
          </div>

          <div className="px-6 py-4 space-y-6">
            {/* Default tone */}
            <div>
              <label className="block text-body-sm font-medium text-ink-primary mb-2">
                Default AI Tone
              </label>
              <select
                value={aiTone}
                onChange={(e) => setAiTone(e.target.value)}
                className="
                  w-full bg-canvas border border-hairline rounded-md px-3 py-2
                  text-body text-ink-primary focus:outline-none focus:border-accent
                  focus:ring-2 focus:ring-accent/20 transition-colors duration-150
                "
              >
                <option value="professional">Professional</option>
                <option value="casual">Casual</option>
                <option value="humorous">Humorous</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            {/* Auto hashtags */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-body font-medium text-ink-primary">Auto Hashtags</div>
                <div className="text-caption text-ink-subtle">
                  Automatically suggest relevant hashtags for social posts
                </div>
              </div>
              <button
                onClick={() => setAutoHashtags(!autoHashtags)}
                className={`
                  relative w-11 h-6 rounded-full transition-colors duration-200
                  ${autoHashtags ? "bg-accent" : "bg-hairline-strong"}
                `}
                role="switch"
                aria-checked={autoHashtags}
              >
                <span
                  className={`
                    absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm
                    transition-transform duration-200
                    ${autoHashtags ? "translate-x-5" : "translate-x-0"}
                  `}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-surface-1 rounded-lg border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline">
            <h2 className="text-headline font-semibold text-ink-primary flex items-center gap-2">
              <Bell size={20} strokeWidth={1.5} className="text-accent" />
              Notifications
            </h2>
            <p className="text-body-sm text-ink-subtle mt-1">
              Control how you receive updates about your content
            </p>
          </div>

          <div className="px-6 py-4">
            <label className="block text-body-sm font-medium text-ink-primary mb-2">
              Email Digest Frequency
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["daily", "weekly", "never"].map((freq) => (
                <button
                  key={freq}
                  onClick={() => setEmailDigest(freq)}
                  className={`
                    px-3 py-2 rounded-md text-body-sm capitalize transition-all duration-150 border
                    ${emailDigest === freq
                      ? "bg-accent text-white"
                      : "bg-canvas border-hairline text-ink-subtle hover:text-ink-primary hover:border-hairline-strong"
                    }
                  `}
                >
                  {freq === "never" ? "Off" : freq.charAt(0).toUpperCase() + freq.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-caption text-ink-subtle mt-2">
              Get a weekly summary of your content performance via email
            </p>
          </div>
        </section>
      </div>

      <ToastContainer />
    </div>
  );
}
