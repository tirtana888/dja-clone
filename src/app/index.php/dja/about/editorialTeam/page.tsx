import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE, EDITORIAL_TEXT } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Editorial Team | OpenJournalSystems.com Theme & Template Design",
};

export default function EditorialTeamPage() {
  return (
    <DjaShell
      heroTitle="Editorial Team"
      pathname={`${BASE}/about/editorialTeam`}
      bodyClass="pkp_page_about pkp_op_editorialTeam has_site_logo"
    >
      <div id="main-content" className="page page_editorial_team">
        <Breadcrumbs items={[{ label: "Editorial Team" }]} />
        <p>{EDITORIAL_TEXT}</p>
      </div>
    </DjaShell>
  );
}
