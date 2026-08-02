import Link from "next/link";
import { SITE_TAGLINE, COPYRIGHT_YEAR, COPYRIGHT_SUFFIX } from "@/app/constants/landing/site";
import { FOOTER_COLUMNS } from "@/app/constants/landing/footer";
import BrandName from "@/app/components/BrandName";
import Container from "@/app/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="text-lg font-bold">
              <BrandName />
            </p>
            <p className="mt-2 max-w-xs text-sm text-foreground/70">{SITE_TAGLINE}</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.id}>
              <p className="text-sm font-semibold text-foreground">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/70 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 border-t border-border pt-8 text-sm text-foreground/60">
          © {COPYRIGHT_YEAR} <BrandName /> {COPYRIGHT_SUFFIX}
        </p>
      </Container>
    </footer>
  );
}
