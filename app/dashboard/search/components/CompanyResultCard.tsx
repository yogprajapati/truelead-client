import { Globe, MapPin, User } from "lucide-react";
import {
  BUSINESS_MODEL_HYBRID,
  BUSINESS_MODEL_PRODUCT,
  type FirmographicLookup,
} from "@/app/types/companySearch";
import HybridCatalogTabs from "@/app/dashboard/search/components/HybridCatalogTabs";
import ProductCatalogGrid from "@/app/dashboard/search/components/ProductCatalogGrid";
import ServicePortfolio from "@/app/dashboard/search/components/ServicePortfolio";

interface CompanyResultCardProps {
  company: FirmographicLookup;
}

// Header block (logo/name/website/location/contact) plus a catalog section
// whose layout is picked entirely by business_model — service businesses
// get a single-column portfolio, product businesses get a tile grid, hybrid
// businesses get a tab switch between the two. No mock data: every field
// here comes straight from the backend's FirmographicLookupDoc.
export default function CompanyResultCard({ company }: CompanyResultCardProps) {
  const products = company.products ?? [];
  const services = company.services ?? [];

  return (
    <div className="rounded-DEFAULT border border-border bg-background">
      <div className="flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          {company.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element -- external, unpredictable-origin logo URLs from the lookup pipeline, not a local/optimizable asset
            <img
              src={company.logo_url}
              alt={`${company.company_name} logo`}
              width={56}
              height={56}
              className="h-14 w-14 flex-shrink-0 rounded-DEFAULT border border-border object-contain"
            />
          ) : (
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-DEFAULT border border-border bg-muted text-lg font-bold text-foreground/40">
              {company.company_name.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <h2 className="text-xl font-bold text-foreground">{company.company_name}</h2>
            <div className="mt-1 flex flex-col gap-1 text-sm text-foreground/70">
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-primary"
                >
                  <Globe className="h-3.5 w-3.5 flex-shrink-0" />
                  {company.website}
                </a>
              )}
              {company.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  {company.location}
                </span>
              )}
              {company.contact_person && (
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 flex-shrink-0" />
                  {company.contact_person}
                  {company.contact_details ? ` — ${company.contact_details}` : ""}
                </span>
              )}
            </div>
          </div>
        </div>

        <span
          className={`inline-block flex-shrink-0 rounded-DEFAULT border px-2 py-0.5 text-xs font-medium ${
            company.verified
              ? "border-success/30 bg-success/10 text-success"
              : "border-warning/30 bg-warning/10 text-warning"
          }`}
        >
          {company.verified ? "Verified" : "Unverified"}
        </span>
      </div>

      <div className="p-6">
        {company.business_model === BUSINESS_MODEL_HYBRID ? (
          <HybridCatalogTabs products={products} services={services} />
        ) : company.business_model === BUSINESS_MODEL_PRODUCT ? (
          <ProductCatalogGrid products={products} />
        ) : (
          <ServicePortfolio services={services} />
        )}
      </div>
    </div>
  );
}
