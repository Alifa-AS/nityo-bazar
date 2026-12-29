
import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Categories", href: "/categories" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "My Account",
    links: [
      { label: "My Profile", href: "/profile" },
      { label: "My Orders", href: "/orders" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Return Policy", href: "/returns" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

const features = [
  {
    icon: "🚚",
    title: "Home Delivery",
    text: "Delivered to your door",
  },
  {
    icon: "💵",
    title: "Cash on Delivery",
    text: "Pay when you receive",
  },
  {
    icon: "✅",
    title: "Quality Products",
    text: "Carefully selected items",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.8-.1-1.6-.2-2.4-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.7V21h3.3Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.6 7.2a5.6 5.6 0 0 1-3.5-1.2v7.1a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.2a3 3 0 1 0 1.8 2.8V2.5h3.1a5.6 5.6 0 0 0 3.5 3.5v3.2Z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200 bg-[#fbf9f5] text-[#3b2314] dark:border-white/10 dark:bg-[#171717] dark:text-white">

      {/* Feature Strip */}
      <div className="bg-[#f48721] text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-6 sm:grid-cols-3 lg:px-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-center gap-3 sm:justify-center"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-xl">
                {feature.icon}
              </span>

              <div>
                <p className="font-bold">{feature.title}</p>
                <p className="text-sm">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12 lg:px-8">

        {/* Brand Section */}
        <div className="flex flex-col items-start">

          <Link href="/" className="inline-flex h-12 items-center">
            {/* Light Mode Logo */}
            <Image
              src="/images/NityoBazar.png"
              alt="NityoBazar Logo"
              width={190}
              height={65}
              className="h-auto w-40 object-contain object-left dark:hidden"
            />

            {/* Dark Mode Logo */}
            <Image
              src="/images/NityoBazar-dark.png"
              alt="NityoBazar Logo"
              width={190}
              height={65}
              className="hidden h-auto w-40 object-contain object-left dark:block"
            />
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-[#6b4a35] dark:text-zinc-400">
            Everything you need, every day. Groceries and home essentials in one place.
          </p>

          {/* Social Media */}
          <h3 className="mb-3 mt-6 text-sm font-bold">
            Follow Us
          </h3>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f48721]/30 bg-white text-[#3b2314] transition-all duration-300 hover:-translate-y-1 hover:border-[#f48721] hover:bg-[#f48721] hover:text-white dark:border-white/10 dark:bg-zinc-800 dark:text-white"
              >
                <span className="h-5 w-5">
                  {social.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Link Columns */}
        {columns.map((column) => (
          <div key={column.title} className="pt-1">
            <h3 className="text-base font-bold">
              {column.title}
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-[#6b4a35] dark:text-zinc-400">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[#f48721]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Copyright */}
      <div className="border-t border-[#f48721]/20 px-5 py-5 text-center text-sm text-[#6b4a35] dark:text-zinc-400">
        © 2026 NityoBazar. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
