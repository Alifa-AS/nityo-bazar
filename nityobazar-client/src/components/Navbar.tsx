
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
      className={`absolute top-full z-50 mt-3 w-56 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onSelect}
          className="block rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-[#f48721]/10 hover:text-[#f48721] dark:text-zinc-200 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#f48721]"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState<MenuName | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const toggle = (name: MenuName) => {
    setOpen((current) => (current === name ? null : name));
  };

  const close = () => setOpen(null);

  // Outside click and Escape key
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setOpen(null);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
      }
    };

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Active navigation link
  const linkClass = (href: string) =>
    pathname === href
      ? "text-[#f48721]"
      : "text-zinc-800 hover:text-[#f48721] dark:text-zinc-400 dark:hover:text-white";

  // Theme toggle
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");

    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage unavailable
    }
  };

  const iconButton =
    "grid h-10 w-10 place-items-center rounded-full text-zinc-800 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10";

  // Search form
  const search = (
    <form action="/search" role="search" className="flex w-full">
      <input
        type="search"
        name="q"
        aria-label="Search products"
        placeholder="Search for rice, oil, vegetables..."
        className="min-w-0 flex-1 rounded-l-full border border-zinc-300 bg-white px-5 py-2.5 text-sm text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-[#f48721] dark:border-white/15 dark:bg-white/5 dark:text-white"
      />

      <button
        type="submit"
        className="rounded-r-full bg-[#f48721] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#df7415]"
      >
        Search
      </button>
    </form>
  );

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-zinc-200 bg-[#fbf9f5] text-zinc-800 dark:border-white/10 dark:bg-zinc-950 dark:text-white"
    >
      {/* Top Navbar */}
      <div className="mx-auto flex h-16 max-w-[1344px] items-center justify-between gap-3 px-3 sm:px-8 md:h-20 lg:px-12">

        {/* Brand Dropdown */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => toggle("brand")}
            aria-expanded={open === "brand"}
            aria-label="Open store menu"
            className="flex items-center gap-2 rounded-lg transition-opacity hover:opacity-80"
          >
            {/* Light Mode Logo */}
            <Image
              src="/images/NityoBazar.png"
              alt="NityoBazar"
              width={190}
              height={65}
              priority
              className="h-auto w-36 object-contain object-left dark:hidden sm:w-40"
            />

            {/* Dark Mode Logo */}
            <Image
              src="/images/NityoBazar-dark.png"
              alt="NityoBazar"
              width={190}
              height={65}
              priority
              className="hidden h-auto w-36 object-contain object-left dark:block sm:w-40"
            />

            <span
              aria-hidden="true"
              className={`text-sm text-zinc-500 transition-transform dark:text-zinc-400 ${
                open === "brand" ? "rotate-180" : ""
              }`}
            >
              ▾
            </span>
          </button>

          {open === "brand" && (
            <Menu
              items={brandMenu}
              onSelect={close}
              className="left-0"
            />
          )}
        </div>

        {/* Desktop Search */}
        <div className="hidden max-w-xl flex-1 md:block">
          {search}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Change theme"
            className="relative mx-1 h-7 w-14 shrink-0 rounded-full bg-zinc-200 transition-colors dark:bg-[#f48721]"
          >
            <span className="absolute left-0.5 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-white text-xs shadow transition-transform dark:translate-x-7">
              <span className="dark:hidden">☀️</span>
              <span className="hidden dark:inline">🌙</span>
            </span>
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className={iconButton}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 4h2l2.5 11h10l2.5-8H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
          </Link>

          {/* User Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggle("user")}
              aria-expanded={open === "user"}
              aria-label="Account menu"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#f48721] text-sm font-bold text-white transition-transform hover:scale-105"
            >
              U
            </button>

            {open === "user" && (
              <Menu
                items={userMenu}
                onSelect={close}
                className="right-0"
              />
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => toggle("mobile")}
            aria-expanded={open === "mobile"}
            aria-label="Main menu"
            className={`${iconButton} text-xl md:hidden`}
          >
            {open === "mobile" ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-3 pb-3 sm:px-8 md:hidden">
        {search}
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden justify-center gap-10 bg-[#f48721] text-sm font-semibold dark:bg-zinc-900 md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`border-b-2 py-3 text-[#fbf9f5] transition-colors ${
              pathname === link.href
                ? "border-white text-white dark:border-[#f48721] dark:text-[#f48721]"
                : "border-transparent hover:border-white/60"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Mobile Navigation */}
      {open === "mobile" && (
        <nav className="border-t border-zinc-200 bg-[#fbf9f5] p-2 dark:border-white/10 dark:bg-zinc-950 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${linkClass(
                link.href
              )}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
