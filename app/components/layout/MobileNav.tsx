import Link from "next/link";
import { NAV_LINKS, CTA_LABEL, CTA_HREF } from "@/app/constants/landing/nav";
import Button from "@/app/components/ui/Button";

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
      <Button href={CTA_HREF} onClick={onNavigate} size="sm">
        {CTA_LABEL}
      </Button>
    </div>
  );
}
