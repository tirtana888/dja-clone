import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE, EDITORIAL_TEXT, LOREM } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "About the Journal | OpenJournalSystems.com Theme & Template Design",
};

export default function AboutPage() {
  return (
    <DjaShell
      heroTitle="About the Journal"
      pathname={`${BASE}/about`}
      bodyClass="pkp_page_about pkp_op_index has_site_logo"
    >
      <div id="main-content" className="page page_about">
        <Breadcrumbs items={[{ label: "About the Journal" }]} />
        <div className="page-header">
          <h1>About the Journal</h1>
        </div>
        <p>{LOREM}</p>
        <div className="page-header">
          <h1>Editorial Team</h1>
        </div>
        <p>{EDITORIAL_TEXT}</p>
      </div>
    </DjaShell>
  );
}
