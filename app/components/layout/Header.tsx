"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, CTA_LABEL, CTA_HREF } from "@/app/constants/landing/nav";
import MobileNav from "@/app/components/layout/MobileNav";
import BrandName from "@/app/components/BrandName";
import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileNav = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMobileNav = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <BrandName />
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={CTA_HREF} size="sm">
            {CTA_LABEL}
          </Button>
        </div>

        <button
          type="button"
          onClick={toggleMobileNav}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden text-foreground"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <MobileNav open={mobileOpen} onNavigate={closeMobileNav} />
    </header>
  );
}
