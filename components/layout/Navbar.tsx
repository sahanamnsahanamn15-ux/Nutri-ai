"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menus = [
    { name: "🏠 Dashboard", href: "/dashboard" },
    { name: "🔍 Search", href: "/search" },
    { name: "📷 Scan", href: "/scan" },
    { name: "📤 Upload", href: "/upload" },
    { name: "📊 Reports", href: "/reports" },
    { name: "📜 History", href: "/history" },
    { name: "👤 Profile", href: "/profile" },
    { name: "⚙️ Settings", href: "/settings" },
  ];

  return (
    <nav className="bg-gradient-to-r from-green-600 to-pink-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">

        <h1 className="text-2xl font-bold">
          🥗 Nutri-AI
        </h1>

        <div className="flex flex-wrap gap-3 mt-3 md:mt-0">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className={`px-4 py-2 rounded-xl transition ${
                pathname === menu.href
                  ? "bg-white text-green-700 font-bold"
                  : "hover:bg-white hover:text-green-700"
              }`}
            >
              {menu.name}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}