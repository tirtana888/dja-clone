import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE, SOURCE_BASE } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Submissions | OpenJournalSystems.com Theme & Template Design",
};

export default function SubmissionsPage() {
  return (
    <DjaShell
      heroTitle="Submissions"
      pathname={`${BASE}/about/submissions`}
      bodyClass="pkp_page_about pkp_op_submissions has_site_logo"
    >
      <div id="main-content" className="page page_submissions">
        <Breadcrumbs items={[{ label: "Submissions" }]} />
        <div className="page-header">
          <h1>Submissions</h1>
        </div>
        <div className="alert alert-info">
          <a href={`${SOURCE_BASE}/login`} target="_blank" rel="noreferrer">
            Login
          </a>{" "}
          or{" "}
          <a href={`${SOURCE_BASE}/user/register`} target="_blank" rel="noreferrer">
            Register
          </a>{" "}
          to make a submission.
        </div>

        <div className="submission_checklist">
          <div className="page-header">
            <h2>Submission Preparation Checklist</h2>
          </div>
          <p className="lead description">
            As part of the submission process, authors are required to check off their submission&apos;s compliance
            with all of the following items, and submissions may be returned to authors that do not adhere to these
            guidelines.
          </p>
          <ul className="list-group">
            <li className="list-group-item">
              <span className="fa fa-check" aria-hidden="true" />
              <span className="item-content">
                <p>All submissions must meet the following requirements.</p>
                <ul>
                  <li>
                    The submission has not been previously published, nor is it before another journal for consideration
                    (or an explanation has been provided in Comments to the Editor).
                  </li>
                  <li>The submission file is in OpenOffice, Microsoft Word, or RTF document file format.</li>
                  <li>Where available, URLs for the references have been provided.</li>
                  <li>
                    The text is single-spaced; uses a 12-point font; employs italics, rather than underlining (except
                    with URL addresses); and all illustrations, figures, and tables are placed within the text at the
                    appropriate points, rather than at the end.
                  </li>
                  <li>
                    The text adheres to the stylistic and bibliographic requirements outlined in the Author Guidelines.
                  </li>
                </ul>
              </span>
            </li>
          </ul>
        </div>

        <div className="privacy-statement" id="privacyStatement">
          <div className="page-header">
            <h2>Privacy Statement</h2>
          </div>
          The names and email addresses entered in this journal site will be used exclusively for the stated purposes
          of this journal and will not be made available for any other purpose or to any other party.
        </div>
      </div>
    </DjaShell>
  );
}
