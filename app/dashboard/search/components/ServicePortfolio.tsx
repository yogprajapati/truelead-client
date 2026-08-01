import type { CorporateCatalogItem } from "@/app/types/companySearch";

interface ServicePortfolioProps {
  services: CorporateCatalogItem[];
}

// Single-column descriptive blocks — service offerings read better as short
// paragraphs than as grid tiles, since a service description is usually
// longer-form than a product's.
export default function ServicePortfolio({ services }: ServicePortfolioProps) {
  if (services.length === 0) {
    return <p className="text-sm text-foreground/50">No services listed.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {services.map((item, i) => (
        <div key={`${item.name}-${i}`} className="rounded-DEFAULT border border-border bg-muted p-4">
          <h4 className="text-sm font-semibold text-foreground">{item.name}</h4>
          <p className="mt-1 text-sm leading-relaxed text-foreground/70">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
