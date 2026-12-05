import Link from "next/link";
import { BASE, getArticle, issueFullTitle, pdfHref, type Issue } from "./data";

export function IssueToc({ issue }: { issue: Issue }) {
  return (
    <div className="issue-toc">
      <div className="heading">
        <div className="thumbnail">
          <Link className="cover" href={`${BASE}/issue/view/${issue.id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={issue.cover} alt={`View ${issueFullTitle(issue)}`} />
          </Link>
        </div>
        {issue.description ? (
          <div className="description">
            <p>{issue.description}</p>
          </div>
        ) : null}
      </div>

      <div className="sections issueTocPublishArticles">
        {issue.sections.map((section) => (
          <section key={section.title} className="section">
            <h2 className="current_issue_title lead">{section.title}</h2>
            <div className="media-list">
              {section.articleIds.map((articleId) => {
                const article = getArticle(articleId);
                if (!article) return null;
                return (
                  <div key={article.id} className="article-summary media">
                    {article.cover ? (
                      <div className="cover media-left">
                        <Link href={`${BASE}/article/view/${article.id}`} className="file">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={article.cover} alt="" />
                        </Link>
                      </div>
                    ) : null}
                    <div className="media-body">
                      <div className="WrpMediaCnt">
                        <h3 className="media-heading">
                          <Link href={`${BASE}/article/view/${article.id}`}>{article.title}</Link>
                        </h3>
                        <div className="meta">
                          <div className="authors">{article.authors}</div>
                        </div>
                      </div>
                      <div className="galleryLinksWrp">
                        <p className="pages">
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
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
