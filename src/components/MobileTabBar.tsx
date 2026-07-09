"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { mobileTabs } from "@/data/site";

const icons: Record<string, ReactNode> = {
  home: (
    <path
      d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinejoin="round"
    />
  ),
  learn: (
    <path
      d="M4 7.5A2.5 2.5 0 0 1 6.5 5H20v12H6.5A2.5 2.5 0 0 0 4 19.5V7.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinejoin="round"
    />
  ),
  biz: (
    <>
      <rect
        x="4"
        y="8"
        width="16"
        height="12"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M9 8V6.5A2.5 2.5 0 0 1 11.5 4h1A2.5 2.5 0 0 1 15 6.5V8"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </>
  ),
  community: (
    <>
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <circle cx="16" cy="10" r="2" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path
        d="M4.5 18c.8-2.4 2.7-3.5 4.5-3.5s3.7 1.1 4.5 3.5M13.5 15.2c1.1-.4 2.4-.3 3.7.8.8.7 1.4 1.7 1.8 2"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
  plans: (
    <path
      d="M7 4h10a1 1 0 0 1 1 1v14l-6-3-6 3V5a1 1 0 0 1 1-1Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinejoin="round"
    />
  ),
};

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur md:hidden"
      aria-label="Mobile"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {mobileTabs.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`focus-ring flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-medium ${
                  active ? "text-teal" : "text-ink-soft"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                  {icons[tab.icon]}
                </svg>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
