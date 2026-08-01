import Link from "next/link";
import { NAV_LINKS, CTA_LABEL, CTA_HREF } from "@/app/constants/landing/nav";

interface MobileNavProps {
  open: boolean;
  onNavigate: () => void;
}

export default function MobileNav({ open, onNavigate }: MobileNavProps) {
  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4"
    >
      {NAV_LINKS.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          onClick={onNavigate}
          className="text-base font-medium text-foreground"
        >
          {link.label}
        </Link>
      ))}
      <Link
        href={CTA_HREF}
        onClick={onNavigate}
        className="inline-flex items-center justify-center rounded-DEFAULT bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        {CTA_LABEL}
      </Link>
    </div>
  );
}
