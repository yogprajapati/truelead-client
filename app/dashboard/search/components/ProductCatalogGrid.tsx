import type { CorporateCatalogItem } from "@/app/types/companySearch";

interface ProductCatalogGridProps {
  products: CorporateCatalogItem[];
}

// Responsive tile grid — products are usually enumerable, short-description
// items, so a grid of equal-weight tiles reads better than a scrolling list.
export default function ProductCatalogGrid({ products }: ProductCatalogGridProps) {
  if (products.length === 0) {
    return <p className="text-sm text-foreground/50">No products listed.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((item, i) => (
        <div key={`${item.name}-${i}`} className="rounded-DEFAULT border border-border bg-muted p-4">
          <h4 className="text-sm font-semibold text-foreground">{item.name}</h4>
          <p className="mt-1 text-sm leading-relaxed text-foreground/70">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
