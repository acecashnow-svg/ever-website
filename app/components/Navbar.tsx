import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  {
    label: "Iraq Project Intelligence",
    href: "/project-intelligence",
  },
  { label: "How We Work", href: "/process" },
  { label: "News & Insights", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/15 bg-[#05223d]/35 backdrop-blur-sm">
      <div className="mx-auto flex min-h-20 max-w-[1500px] items-center justify-between gap-8 px-6 lg:px-10">
        <Link
          href="/"
          aria-label="EVER home"
          className="flex shrink-0 items-center"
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

            <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/80">
              Execution. Value. Reliability.
            </p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-6 xl:flex">
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative whitespace-nowrap py-8 text-[11px] font-semibold uppercase tracking-wide transition hover:text-[#d4a43c] ${
                index === 0 ? "text-white" : "text-white/85"
              }`}
            >
              {item.label}

              {index === 0 && (
                <span className="absolute inset-x-0 bottom-5 mx-auto h-0.5 w-8 bg-[#d4a43c]" />
              )}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden shrink-0 border border-white bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-[#d4a43c] hover:bg-[#d4a43c] hover:text-[#061d33] sm:inline-flex"
        >
          Book a Meeting
        </Link>

        <details className="relative xl:hidden">
          <summary className="cursor-pointer list-none border border-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
            Menu
          </summary>

          <div className="absolute right-0 top-12 w-72 border border-white/10 bg-[#061d33] p-5 shadow-2xl">
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-b border-white/10 py-3 text-sm text-white/85 transition hover:text-[#d4a43c]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/contact"
                className="mt-5 bg-[#d4a43c] px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#061d33]"
              >
                Book a Meeting
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}