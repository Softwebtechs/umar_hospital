"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Menu, X, LayoutDashboard, ListChecks, FilePlus2, LogOut } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "All Certificates", href: "/admin/certificates", icon: ListChecks },
  { name: "New Certificate", href: "/admin/certificates/new", icon: FilePlus2 },
];

export default function AdminHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 bg-[#2f56b5] shadow-lg">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href="/admin" className="flex min-w-0 items-center gap-2 hover:no-underline">
            <Image
              src="/images/umar-logo.jpg"
              alt="Umar Emergency Clinic Logo"
              width={40}
              height={40}
              className="h-10 w-10 flex-shrink-0 rounded-full object-cover shadow ring-2 ring-white/50"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold text-white sm:text-base">
                Certificate Portal
              </span>
              <span className="hidden truncate text-[11px] font-semibold text-[#a8e37f] sm:block">
                Umar Emergency Clinic
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#a8e37f] hover:no-underline"
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#2f56b5] transition hover:bg-gray-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="-m-2 p-2 text-white md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="border-t border-white/20 bg-[#2f56b5] md:hidden">
          <div className="container mx-auto space-y-1 py-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:no-underline"
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-lg bg-white px-3 py-3 text-sm font-bold text-[#2f56b5]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
