import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline-light" | "outline-dark" | "text";
  className?: string;
  showArrow?: boolean;
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-[#d4a43c] text-[#061d33] hover:bg-[#e4b64b] border border-[#d4a43c]",
    "outline-light":
      "border border-white/50 text-white hover:border-white hover:bg-white hover:text-[#061d33]",
    "outline-dark":
      "border border-[#071426]/30 text-[#071426] hover:border-[#071426] hover:bg-[#071426] hover:text-white",
    text:
      "border-b border-[#c39028] text-[#071426] px-0 py-2 hover:text-[#b98518]",
  };

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}

      {showArrow && (
        <ArrowRight
          aria-hidden="true"
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}