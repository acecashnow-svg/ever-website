import Link from "next/link";
import {
  LinkIcon,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "How We Work", href: "/#how-we-work" },
  { label: "News & Insights", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Market Entry", href: "/services" },
  { label: "Government Relations", href: "/services" },
  { label: "Procurement Support", href: "/services" },
  { label: "Workforce Solutions", href: "/services" },
  { label: "Logistics & Site Support", href: "/services" },
];

const industryLinks = [
  { label: "Oil & Gas", href: "/industries" },
  { label: "Pipelines", href: "/industries" },
  { label: "Power", href: "/industries" },
  { label: "Infrastructure", href: "/industries" },
  { label: "Industrial Projects", href: "/industries" },
];

export default function Footer() {
  return (
    <footer className="bg-[#041522] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center border border-[#c89b3c] bg-[#08233d]">
                <span className="text-sm font-bold text-[#c89b3c]">
                  EVER
                </span>
              </div>

              <div>
                <p className="text-2xl font-bold">EVER LLC</p>

                <p className="mt-1 text-sm text-[#c89b3c]">
                  Execution. Value. Reliability.
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm leading-7 text-slate-400">
              Supporting international companies with market entry,
              procurement, logistics, workforce, stakeholder coordination, and
              in-country execution across Iraq.
            </p>

            <a
              href="#"
              aria-label="EVER LLC social profile"
              className="mt-7 inline-flex h-11 w-11 items-center justify-center border border-white/15 transition hover:border-[#c89b3c] hover:bg-[#c89b3c] hover:text-white"
            >
              <LinkIcon size={20} />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c89b3c]">
              Company
            </h3>

            <nav className="mt-6 space-y-4">
              {companyLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex w-fit items-center gap-2 text-slate-300 transition hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c89b3c]">
              Services
            </h3>

            <nav className="mt-6 space-y-4">
              {serviceLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-slate-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-[#c89b3c]">
              Industries
            </h3>

            <nav className="mt-6 space-y-4">
              {industryLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-slate-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#c89b3c]">
              Contact
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 text-[#c89b3c]" size={20} />

                <div>
                  <p className="text-sm text-slate-500">Email</p>

                  <a
                    href="mailto:info@ever-llc.com"
                    className="mt-1 block text-slate-300 transition hover:text-white"
                  >
                    info@ever-llc.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 text-[#c89b3c]" size={20} />

                <div>
                  <p className="text-sm text-slate-500">Phone</p>

                  <a
                    href="tel:+12025550187"
                    className="mt-1 block text-slate-300 transition hover:text-white"
                  >
                    +1 (202) 555-0187
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 text-[#c89b3c]" size={20} />

                <div>
                  <p className="text-sm text-slate-500">Headquarters</p>

                  <p className="mt-1 text-slate-300">
                    Texas, United States
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-[#c89b3c] px-6 py-3 font-semibold text-white transition hover:bg-[#b4862f]"
            >
              Book a Meeting
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} EVER LLC. All rights reserved.
          </p>

          <p>
            Built for international projects and in-country execution in Iraq.
          </p>
        </div>
      </div>
    </footer>
  );
}