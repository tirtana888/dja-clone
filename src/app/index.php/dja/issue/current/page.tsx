import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { IssueToc } from "@/components/sites/dja/IssueToc";
import { BASE, CURRENT_ISSUE_ID, getIssue, issueFullTitle } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Vol. 1 No. 2 (2016): Lorem ipsum dolor sit amet | OpenJournalSystems.com Theme & Template Design",
};

export default function CurrentIssuePage() {
  const issue = getIssue(CURRENT_ISSUE_ID)!;
  const fullTitle = issueFullTitle(issue);

  return (
    <DjaShell
      heroTitle={fullTitle}
      pathname={`${BASE}/issue/current`}
      bodyClass="pkp_page_issue pkp_op_view has_site_logo"
    >
      <div id="main-content" className="page page_issue">
        <Breadcrumbs
          items={[
            { label: "Archives", href: `${BASE}/issue/archive` },
            { label: fullTitle },
          ]}
        />
        <IssueToc issue={issue} />
      </div>
    </DjaShell>
  );
}
