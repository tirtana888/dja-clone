import Link from "next/link";
import { notFound } from "next/navigation";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { ANNOUNCEMENTS, BASE, getAnnouncement } from "@/components/sites/dja/data";

export function generateStaticParams() {
  return ANNOUNCEMENTS.map((a) => ({ id: a.id }));
}

export default async function AnnouncementDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ann = getAnnouncement(id);
  if (!ann) notFound();

  return (
    <DjaShell
      heroTitle={ann.title}
      pathname={`${BASE}/announcement/view/${ann.id}`}
      bodyClass="pkp_page_announcement pkp_op_view has_site_logo"
    >
      <div id="main-content" className="page page_announcement">
        <nav className="cmp_breadcrumbs cmp_breadcrumbs_announcement" role="navigation">
          <ol>
            <li>
              <Link href={`${BASE}/index`}>Home</Link>
              <span className="separator">/</span>
            </li>
            <li>
              <Link href={`${BASE}/announcement`}>Announcements</Link>
              <span className="separator">/</span>
            </li>
            <li className="current">
              <span aria-current="page">{ann.title}</span>
            </li>
          </ol>
        </nav>

        <article className="announcement-full">
          <header className="page-header">
            <h3>
              <span className="fa fa-pencil themeEditIcon" />
              <div className="titleWithThemeEditIcon">
                {ann.title}
                <small className="date">
                  <span className="glyphicon glyphicon-calendar" /> Posted on {ann.date}
                </small>
              </div>
            </h3>
          </header>
          <div className="description">
            <p>{ann.body}</p>
          </div>
        </article>
      </div>
    </DjaShell>
  );
}
