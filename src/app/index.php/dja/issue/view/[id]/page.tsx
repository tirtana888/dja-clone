import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { IssueToc } from "@/components/sites/dja/IssueToc";
import { BASE, ISSUES, getIssue, issueFullTitle } from "@/components/sites/dja/data";

export function generateStaticParams() {
  return ISSUES.map((i) => ({ id: i.id }));
}

export default async function IssueViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const issue = getIssue(id);
  if (!issue) notFound();

  const fullTitle = issueFullTitle(issue);

  return (
    <DjaShell
      heroTitle={fullTitle}
      pathname={`${BASE}/issue/view/${issue.id}`}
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
