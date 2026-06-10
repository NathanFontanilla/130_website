"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/notes", label: "Notes" },
  { href: "/extra", label: "Extra" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="mb-12 flex items-start justify-between gap-8">
      <Link
        href="/"
        className="font-serif text-[30px] leading-tight no-underline"
      >
        Physics 130 Notes
      </Link>
      <nav className="flex shrink-0 gap-4 pt-1">
        {navItems.map(({ href, label }) => {
          const isActive =
            pathname === href ||
            (href !== "/" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={`nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
