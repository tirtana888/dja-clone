import type { Metadata } from "next";
import { AnnouncementSummary } from "@/components/sites/dja/AnnouncementSummary";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { ANNOUNCEMENTS, BASE } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Announcements | OpenJournalSystems.com Theme & Template Design",
};

export default function AnnouncementsPage() {
  return (
    <DjaShell
      heroTitle="Announcements"
      pathname={`${BASE}/announcement`}
      bodyClass="pkp_page_announcement pkp_op_index has_site_logo"
    >
      <div id="main-content" className="page page_announcements">
        <Breadcrumbs items={[{ label: "Announcements" }]} />
        <h1>Announcements</h1>
        <div className="announcements">
          {ANNOUNCEMENTS.map((ann) => (
            <AnnouncementSummary key={ann.id} announcement={ann} />
          ))}
        </div>
      </div>
    </DjaShell>
  );
}
