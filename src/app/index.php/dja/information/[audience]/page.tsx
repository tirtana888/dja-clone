import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE, SOURCE_BASE } from "@/components/sites/dja/data";

const AUDIENCES = ["readers", "authors", "librarians"] as const;
type Audience = (typeof AUDIENCES)[number];

export function generateStaticParams() {
  return AUDIENCES.map((audience) => ({ audience }));
}

export default async function InformationPage({ params }: { params: Promise<{ audience: string }> }) {
  const { audience } = await params;
  if (!AUDIENCES.includes(audience as Audience)) notFound();

  const a = audience as Audience;
  const titleMap: Record<Audience, { hero: string; sub: string }> = {
    readers: { hero: "Information For Readers", sub: "Information for Readers" },
    authors: { hero: "Information For Authors", sub: "Information for Authors" },
    librarians: { hero: "Information For Librarians", sub: "Information for Librarians" },
  };

  const { hero, sub } = titleMap[a];

  return (
    <DjaShell
      heroTitle={hero}
      pathname={`${BASE}/information/${a}`}
      bodyClass="pkp_page_information pkp_op_index has_site_logo"
    >
      <div id="main-content" className="page page_information">
        <Breadcrumbs items={[{ label: hero }]} />
        <h1>{hero}</h1>
        <div className="description">
          <div className="page-header">
            <h1>{sub}</h1>
          </div>

          {a === "readers" ? (
            <p>
              We encourage readers to sign up for the publishing notification service for this journal. Use the{" "}
              <a href={`${SOURCE_BASE}/user/register`} target="_blank" rel="noreferrer">
                Register
              </a>{" "}
              link at the top of the home page for the journal. This registration will result in the reader receiving
              the Table of Contents by email for each new issue of the journal. This list also allows the journal to
              claim a certain level of support or readership. See the journal&apos;s{" "}
              <Link href={`${BASE}/about/submissions#privacyStatement`}>Privacy Statement</Link>, which assures readers
              that their name and email address will not be used for other purposes.
            </p>
          ) : null}

          {a === "authors" ? (
            <p>
              Interested in submitting to this journal? We recommend that you review the{" "}
              <Link href={`${BASE}/about`}>About the Journal</Link> page for the journal&apos;s section policies, as
              well as the <Link href={`${BASE}/about/submissions`}>Author Guidelines</Link>. Authors need to{" "}
              <a href={`${SOURCE_BASE}/user/register`} target="_blank" rel="noreferrer">
                register
              </a>{" "}
              with the journal prior to submitting or, if already registered, can simply{" "}
              <a href={`${SOURCE_BASE}/login`} target="_blank" rel="noreferrer">
                log in
              </a>{" "}
              and begin the five-step process.
            </p>
          ) : null}

          {a === "librarians" ? (
            <p>
              We encourage research librarians to list this journal among their library&apos;s electronic journal
              holdings. As well, it may be worth noting that this journal&apos;s open source publishing system is
              suitable for libraries to host for their faculty members to use with journals they are involved in editing
              (see{" "}
              <a href="http://pkp.sfu.ca/ojs" target="_blank" rel="noreferrer">
                Open Journal Systems
              </a>
              ).
            </p>
          ) : null}
        </div>
      </div>
    </DjaShell>
  );
}
