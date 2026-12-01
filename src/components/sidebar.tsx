"use client";

import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";
import { useToc } from "@/components/toc-context";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/contacts", label: "Contacts" },
  { href: "/follow-ups", label: "Follow-ups" },
  { href: "/tasks", label: "Công việc" },
  { href: "/chores", label: "Việc nhà" },
  { href: "/calendar", label: "Lịch" },
  { href: "/journal", label: "Tổng kết ngày" },
  { href: "/warehouse-leads", label: "Tìm kho hàng" },
  { href: "/lessons", label: "Bài học" },
  { href: "/tags", label: "Tags" },
  { href: "/settings", label: "Settings" },
];

export function Sidebar() {
  const toc = useToc();

  return (
    <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-neutral-200 bg-white md:flex">
      <div className="px-5 py-5">
        <span className="text-base font-semibold text-neutral-900">
          Personal CRM
        </span>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            {item.label}
          </Link>
        ))}
        {toc.length > 0 && (
          <div className="mt-4 border-t border-neutral-200 pt-4">
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
              Mục lục
            </p>
            {toc.map((item, i) => (
              <a
                key={item.id}
                href={`#chapter-${item.id}`}
                className="block truncate rounded-md px-3 py-1.5 text-sm text-blue-700 hover:bg-neutral-100 hover:underline"
              >
                {i + 1}. {item.title}
              </a>
            ))}
          </div>
        )}
      </nav>
      <form action={logoutAction} className="border-t border-neutral-200 p-3">
        <button
          type="submit"
          className="w-full rounded-md px-3 py-2 text-left text-sm text-neutral-500 hover:bg-neutral-100"
        >
          Đăng xuất
        </button>
      </form>
    </aside>
  );
}
