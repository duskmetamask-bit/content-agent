"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PenSquare, Calendar, BarChart2, Settings } from "lucide-react";

const navLinks = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/create", label: "Create", icon: PenSquare },
  { href: "/scheduler", label: "Scheduler", icon: Calendar },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function NavHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-hairline bg-surface-1/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Content Agent home">
          <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center">
            <span className="text-white font-semibold text-sm">C</span>
          </div>
          <span className="text-body font-medium text-ink-primary">Content Agent</span>
        </Link>

        {/* Nav Links */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-md text-body-sm transition-colors duration-150
                      ${isActive
                        ? "bg-surface-2 text-ink-primary"
                        : "text-ink-subtle hover:text-ink-primary hover:bg-surface-2/50"
                      }
                    `}
                  >
                    <Icon size={16} strokeWidth={1.5} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA */}
        <Link
          href="/create"
          className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-button rounded-md transition-colors duration-150"
        >
          New Content
        </Link>
      </div>
    </header>
  );
}
