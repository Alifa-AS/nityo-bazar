"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
};

type MenuName = "brand" | "user" | "mobile";

type MenuProps = {
  items: NavItem[];
  onSelect: () => void;
  className: string;
};

const links: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Details", href: "/details" },
];

const brandMenu: NavItem[] = [
  { label: "Store settings", href: "/settings" },
  { label: "Grocery", href: "/categories/grocery" },
  { label: "Fashion", href: "/categories/fashion" },
  { label: "Electronics", href: "/categories/electronics" },
];

const userMenu: NavItem[] = [
  { label: "My profile", href: "/profile" },
  { label: "My orders", href: "/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Sign out", href: "/logout" },
];

function Menu({ items, onSelect, className }: MenuProps) {
  return (
    <div
      className={`absolute top-full z-50 mt-3 w-56 rounded-2xl border border-white/10 bg-[#19191b] p-2 shadow-2xl ${className}`}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onSelect}
          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-orange-500"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState<MenuName | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const toggle = (name: MenuName) =>
    setOpen((current) => (current === name ? null : name));
  const close = () => setOpen(null);

  // Baire click korle ba Escape chaple menu bondho hobe
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkClass = (href: string) =>
    pathname === href ? "text-white" : "text-zinc-400 hover:text-white";

  return (
    <header className="sticky top-0 z-40 bg-[#080808] px-3 py-3 sm:px-8 lg:px-12">
      <nav
        ref={navRef}
        className="relative mx-auto flex h-16 max-w-[1344px] items-center justify-between rounded-2xl border border-white/10 px-3 text-white sm:px-5"
      >
        <div className="flex items-center gap-4">
          {/* Brand dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggle("brand")}
              aria-expanded={open === "brand"}
              className="flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-3 text-sm font-bold hover:bg-white/15"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-orange-500">N</span>
              NityoBazar
              <span aria-hidden="true" className="text-zinc-400">▾</span>
            </button>
            {open === "brand" && <Menu items={brandMenu} onSelect={close} className="left-0" />}
          </div>

          {/* Desktop links */}
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 text-sm font-medium md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <Link href="/search" aria-label="Search" className="hidden p-2 text-zinc-400 hover:text-white sm:block">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>

          <Link href="/cart" aria-label="Cart" className="p-2 text-zinc-400 hover:text-white">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 4h2l2.5 11h10l2.5-8H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
          </Link>

          {/* Avatar dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggle("user")}
              aria-expanded={open === "user"}
              aria-label="Account menu"
              className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-bold"
            >
              U
              {/* Photo dite chaile "U" er jaygay:
                  <img src="/avatar.png" alt="" className="h-full w-full rounded-full object-cover" /> */}
            </button>
            {open === "user" && <Menu items={userMenu} onSelect={close} className="right-0" />}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => toggle("mobile")}
            aria-expanded={open === "mobile"}
            aria-label="Main menu"
            className="p-2 text-xl md:hidden"
          >
            {open === "mobile" ? "✕" : "☰"}
          </button>
        </div>

        {open === "mobile" && (
          <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-white/10 bg-[#19191b] p-2 shadow-2xl md:hidden">
            {[...links, { label: "Search", href: "/search" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className={`block rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/10 ${linkClass(l.href)}`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}