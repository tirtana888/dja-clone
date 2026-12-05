import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { ARTICLES, BASE, getArticle, getIssue, issueFullTitle, pdfHref } from "@/components/sites/dja/data";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ id: a.id }));
}

export default async function ArticleViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticle(id);
  if (!article) notFound();

  const issue = getIssue(article.issueId);
  const issueTitle = issue ? issueFullTitle(issue) : "";

  return (
    <DjaShell
      heroTitle={article.title}
      pathname={`${BASE}/article/view/${article.id}`}
      bodyClass="pkp_page_article pkp_op_view has_site_logo"
    >
      <div id="main-content" className="page page_article">
        <Breadcrumbs
          items={[
            { label: "Archives", href: `${BASE}/issue/archive` },
            ...(issue ? [{ label: issueTitle, href: `${BASE}/issue/view/${issue.id}` }] : []),
            { label: article.section },
          ]}
        />

        <article className="article-details">
          <header>
            <h2 className="page-header">{article.title}</h2>
          </header>

          <div className="row">
            <section className="article-sidebar col-md-4">
              <div className="cover-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={article.sidebarCover} alt="" className="img-responsive" />
              </div>
              <div className="download">
                <div>
                  <a
                    className="galley-link btn btn-default"
                    role="button"
                    data-type="pdf"
                    href={pdfHref(article)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    PDF
                  </a>
                </div>
              </div>
              <div className="list-group">
                <div className="list-group-item date-published">
                  <strong>Published</strong> {article.published}
                </div>
              </div>
            </section>

            <div className="col-md-8">
              <section className="article-main">
                <div className="authors">
                  <strong>{article.authors}</strong>
                </div>
                <div className="article-summary" id="summary">
                  <h2>Abstract</h2>
                  <div className="article-abstract">
                    <p>{article.abstract}</p>
                  </div>
                </div>
              </section>

              <section className="article-more-details">
                {issue ? (
                  <div className="panel panel-default issue">
                    <div className="panel-heading">Issue</div>
                    <div className="panel-body">
                      <Link className="title" href={`${BASE}/issue/view/${issue.id}`}>
                        {issueTitle}
                      </Link>
                    </div>
                  </div>
                ) : null}
                <div className="panel panel-default section">
                  <div className="panel-heading">Section</div>
                  <div className="panel-body">{article.section}</div>
                </div>
              </section>
            </div>
          </div>
        </article>
      </div>
    </DjaShell>
  );
}
