"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Iraq Operations", href: "/operations" },
  { label: "How We Work", href: "/process" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05223d]/95 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-[1500px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          aria-label="EVER LLC home"
          className="flex shrink-0 items-center"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-extrabold tracking-[0.08em] text-white lg:text-4xl">
                EVER
              </span>

              <span className="pb-1 text-sm font-semibold text-white">
                LLC
              </span>
            </div>

            <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/75">
              Execution. Value. Reliability.
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden flex-1 items-center justify-center gap-5 xl:flex"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative whitespace-nowrap py-8 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ${
                  active
                    ? "text-[#d4a43c]"
                    : "text-white/85 hover:text-[#d4a43c]"
                }`}
              >
                {item.label}

                <span
                  className={`absolute inset-x-0 bottom-5 mx-auto h-0.5 bg-[#d4a43c] transition-all duration-300 ${
                    active ? "w-8 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden shrink-0 items-center justify-center border border-white/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:border-[#d4a43c] hover:bg-[#d4a43c] hover:text-[#061d33] sm:inline-flex"
        >
          Book a Meeting
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center border border-white/40 text-white transition hover:border-[#d4a43c] hover:text-[#d4a43c] xl:hidden"
        >
          {mobileMenuOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <Menu aria-hidden="true" size={22} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#061d33] px-6 pb-7 pt-3 shadow-2xl xl:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1500px] flex-col"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-white/10 py-4 text-sm font-semibold uppercase tracking-[0.08em] transition ${
                    active
                      ? "text-[#d4a43c]"
                      : "text-white/85 hover:text-[#d4a43c]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-6 bg-[#d4a43c] px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.1em] text-[#061d33] transition hover:bg-[#e4b64b]"
            >
              Book a Meeting
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}