import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE, ISSUES } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Archives | OpenJournalSystems.com Theme & Template Design",
};

export default function ArchivesPage() {
  return (
    <DjaShell
      heroTitle="Archives"
      pathname={`${BASE}/issue/archive`}
      bodyClass="pkp_page_issue pkp_op_archive has_site_logo"
    >
      <div id="main-content" className="page page_issue_archive">
        <Breadcrumbs items={[{ label: "Archives" }]} />
        {ISSUES.map((issue) => (
          <div key={issue.id} className="issue-summary media">
            <div className="media-left">
              <Link className="cover" href={`${BASE}/issue/view/${issue.id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="media-object" src={issue.cover} alt={issue.title} />
              </Link>
            </div>
            <div className="media-body">
              <h2 className="media-heading">
                <Link className="title" href={`${BASE}/issue/view/${issue.id}`}>
                  {issue.title}
                </Link>
                <div className="series lead">{issue.series}</div>
              </h2>
              <div className="description" />
            </div>
          </div>
        ))}
      </div>
    </DjaShell>
  );
}
