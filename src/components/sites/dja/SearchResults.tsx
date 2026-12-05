"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ANNOUNCEMENTS, ARTICLES, BASE, pdfHref } from "./data";

export function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initial = searchParams.get("q") ?? "";
  const [input, setInput] = useState(initial);

  const q = initial.trim().toLowerCase();
  const matchedArticles = q
    ? ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.authors.toLowerCase().includes(q) ||
          a.section.toLowerCase().includes(q) ||
          a.abstract.toLowerCase().includes(q),
      )
    : ARTICLES;

  const matchedAnnouncements = q
    ? ANNOUNCEMENTS.filter(
        (a) => a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q),
      )
    : [];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    router.push(trimmed ? `${BASE}/search?q=${encodeURIComponent(trimmed)}` : `${BASE}/search`);
  };

  return (
    <div>
      <form onSubmit={onSubmit} className="form-inline" style={{ marginBottom: 24 }}>
        <div className="form-group" style={{ marginRight: 8 }}>
          <input
            type="text"
            className="form-control"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search articles and announcements..."
            aria-label="Search Query"
            style={{ minWidth: 280 }}
          />
        </div>
        <button type="submit" className="btn btn-default">
          Search
        </button>
      </form>

      {q ? (
        <p className="text-muted">
          Showing {matchedArticles.length + matchedAnnouncements.length} result(s) for <strong>&ldquo;{initial}&rdquo;</strong>
        </p>
      ) : (
        <p className="text-muted">Showing all {matchedArticles.length} indexed articles.</p>
      )}

      {matchedArticles.length > 0 ? (
        <div className="media-list">
          {matchedArticles.map((article) => (
            <div key={article.id} className="article-summary media">
              <div className="media-body">
                <div className="WrpMediaCnt">
                  <h3 className="media-heading">
                    <Link href={`${BASE}/article/view/${article.id}`}>{article.title}</Link>
                  </h3>
                  <div className="meta">
                    <div className="authors">
                      {article.authors} &middot; {article.section}
                    </div>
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
          ))}
        </div>
      ) : null}

      {matchedAnnouncements.length > 0 ? (
        <div style={{ marginTop: 24 }}>
          <h2 className="current_issue_title lead">Announcements</h2>
          {matchedAnnouncements.map((ann) => (
            <div key={ann.id} className="article-summary">
              <h3 className="media-heading">
                <Link href={`${BASE}/announcement/view/${ann.id}`}>{ann.title}</Link>
              </h3>
              <p className="text-muted">{ann.date}</p>
            </div>
          ))}
        </div>
      ) : null}

      {matchedArticles.length === 0 && matchedAnnouncements.length === 0 ? (
        <div className="alert alert-info">No matching articles or announcements found.</div>
      ) : null}
    </div>
  );
}
