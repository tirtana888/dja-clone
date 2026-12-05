import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { SearchResults } from "@/components/sites/dja/SearchResults";
import { BASE } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Search | OpenJournalSystems.com Theme & Template Design",
};

export default function SearchPage() {
  return (
    <DjaShell
      heroTitle="Search"
      pathname={`${BASE}/search`}
      bodyClass="pkp_page_search pkp_op_search has_site_logo"
    >
      <div id="main-content" className="page page_search">
        <Breadcrumbs items={[{ label: "Search" }]} />
        <div className="page-header">
          <h1>Search</h1>
        </div>
        <Suspense fallback={<p>Loading search...</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </DjaShell>
  );
}
