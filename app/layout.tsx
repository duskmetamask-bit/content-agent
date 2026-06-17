import type { Metadata } from "next";
import "./globals.css";
import NavHeader from "@/components/NavHeader";

export const metadata: Metadata = {
  title: "Content Agent — AI Content Creation & Distribution",
  description: "Generate, schedule, and track marketing content across X, LinkedIn, Instagram, and email.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%235e6ad2'/><text x='16' y='22' text-anchor='middle' font-size='18' fill='white' font-family='sans-serif' font-weight='bold'>C</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#010102" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body>
        <a href="#main-content" className="skip-nav">Skip to content</a>
        <NavHeader />
        <main id="main-content" className="min-h-screen pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
