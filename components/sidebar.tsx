"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Book,
  Users,
  BarChart3,
  LogOut,
  BookOpenText,
  ArrowLeftRight,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/books", label: "Manajemen Buku", icon: Book },
  { href: "/members", label: "Anggota", icon: Users },
  { href: "/rentals", label: "Peminjaman", icon: ArrowLeftRight },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0083cb] text-white flex flex-col border-r border-[#000000]">
      <div className="p-6 border-b border-[#000000]">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <BookOpenText className="w-6 h-6" />
          School Library
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive
                  ? "bg-[#009ac7] text-white"
                  : "text-slate-300 hover:bg-[#000000]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#000000]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-[#000000] rounded-lg transition-colors text-sm font-medium"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
