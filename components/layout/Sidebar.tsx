"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Coins,
  Droplets,
  Zap,
  ArrowLeftRight,
  FileCode,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tokens", label: "Tokens", icon: Coins },
  { href: "/top-volume", label: "Top Volume", icon: TrendingUp },
  { href: "/pools", label: "Pools", icon: Droplets },
  { href: "/auctions", label: "Auctions", icon: Zap },
  { href: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { href: "/contracts", label: "Contracts", icon: FileCode },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen border-r border-border bg-card transition-all duration-300 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <Droplets className="h-6 w-6 text-accent" />
            <span className="text-lg font-bold text-foreground">
              Liquid<span className="text-accent">Dex</span>
            </span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-muted hover:bg-border hover:text-foreground transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="mt-4 flex flex-col gap-1 px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-border hover:text-foreground"
              }`}
            >
              <item.icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-4 left-0 right-0 px-3">
        {!collapsed && (
          <div className="rounded-lg border border-border bg-background p-3">
            <p className="text-xs text-muted">Network</p>
            <p className="text-sm font-medium text-foreground">Base Mainnet</p>
            <p className="text-xs text-muted">Chain ID: 8453</p>
          </div>
        )}
      </div>
    </aside>
  );
}
