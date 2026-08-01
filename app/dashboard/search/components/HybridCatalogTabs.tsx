"use client";

import { useState } from "react";
import type { CorporateCatalogItem } from "@/app/types/companySearch";
import ProductCatalogGrid from "@/app/dashboard/search/components/ProductCatalogGrid";
import ServicePortfolio from "@/app/dashboard/search/components/ServicePortfolio";

interface HybridCatalogTabsProps {
  products: CorporateCatalogItem[];
  services: CorporateCatalogItem[];
}

type Tab = "products" | "services";

// A hybrid company sells both — local tab state toggles between the grid
// and portfolio layouts rather than stacking both catalogs at once.
export default function HybridCatalogTabs({ products, services }: HybridCatalogTabsProps) {
  const [tab, setTab] = useState<Tab>("products");

  return (
    <div>
      <div className="flex gap-1 border-b border-border">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`border-b-2 px-4 py-2 text-sm font-semibold ${
            tab === "products" ? "border-primary text-primary" : "border-transparent text-foreground/60"
          }`}
        >
          Products
        </button>
        <button
          type="button"
          onClick={() => setTab("services")}
          className={`border-b-2 px-4 py-2 text-sm font-semibold ${
            tab === "services" ? "border-primary text-primary" : "border-transparent text-foreground/60"
          }`}
        >
          Services
        </button>
      </div>
      <div className="pt-4">
        {tab === "products" ? <ProductCatalogGrid products={products} /> : <ServicePortfolio services={services} />}
      </div>
    </div>
  );
}
