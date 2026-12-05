import Link from "next/link";
import { AnnouncementSummary } from "./AnnouncementSummary";
import { DjaShell } from "./DjaShell";
import { IssueToc } from "./IssueToc";
import { ANNOUNCEMENTS, BASE, CURRENT_ISSUE_ID, LOREM_SHORT, getIssue } from "./data";

export function HomePage() {
  const currentIssue = getIssue(CURRENT_ISSUE_ID)!;

  return (
    <DjaShell isHome pathname={BASE} bodyClass="pkp_page_index pkp_op_index has_site_logo">
      <div id="main-content" className="page_index_journal" role="contentinfo">
        <div className="journalContentWr">
          <div className="boxWrpJournal">
            <div>
              <h2>
                <strong>About the Journal</strong>
              </h2>
              <p>
                {LOREM_SHORT}
                <br />
              </p>
              <div className="text-right">
                <Link href={`${BASE}/about`} className="moreBtn btn activeNow">
                  Find out more
                </Link>
              </div>
            </div>
          </div>

          <section className="cmp_announcements media">
            <header className="page-header">
              <h2>Announcements</h2>
            </header>
            <div className="media-list">
              {ANNOUNCEMENTS.map((ann) => (
                <AnnouncementSummary key={ann.id} announcement={ann} />
              ))}
            </div>
          </section>

          <section className="current_issue">
            <header className="page-header">
              <h2>Current Issue</h2>
            </header>
            <IssueToc issue={currentIssue} />
          </section>
        </div>
      </div>
    </DjaShell>
  );
}
