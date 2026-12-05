"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Carousel } from "./Carousel";
import { ASSETS, BASE, LANGUAGES, localeHref } from "./data";

const SIDEBAR_COVERS = [
  `${ASSETS}/journal/122.jpg`,
  `${ASSETS}/journal/132.jpg`,
  `${ASSETS}/journal/142.jpg`,
];

export function Sidebar() {
  const pathname = usePathname() || BASE;
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (key: string) =>
    setCollapsed((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

  return (
    <aside id="sidebar" className="pkp_structure_sidebar col-md-3" role="complementary" aria-label="Sidebar">
      <div className="pkp_block block_make_submission">
        <div className="content">
          <Link className="block_make_submission_link" href={`${BASE}/about/submissions`}>
            Make a Submission
          </Link>
        </div>
      </div>

      <div
        className={`pkp_block block_custom${collapsed.journals ? " showHide" : ""}`}
        id="customblock-slider"
      >
        <div className="content">
          <div className="title" onClick={() => toggle("journals")}>
            Journals
          </div>
          <div className="content">
            <Carousel
              id="carousel-example-generic"
              indicators
              slides={SIDEBAR_COVERS.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt={`Recent Issue ${i + 1}`} />
              ))}
            />
          </div>
        </div>
      </div>

      <div
        className={`pkp_block block_custom${collapsed.twitter ? " showHide" : ""}`}
        id="customblock-twitter"
      >
        <div className="content">
          <div className="title" onClick={() => toggle("twitter")}>
            Twitter Feed
          </div>
          <div className="content">
            <a
              className="twitter-timeline"
              href="https://twitter.com/OpenJournalSys"
              target="_blank"
              rel="noreferrer"
            >
              Tweets by @OpenJournalSys
            </a>
          </div>
        </div>
      </div>

      <div className={`pkp_block block_information${collapsed.info ? " showHide" : ""}`}>
        <h2 className="title" onClick={() => toggle("info")}>
          Information
        </h2>
        <div className="content">
          <ul>
            <li>
              <Link href={`${BASE}/information/readers`}>For Readers</Link>
            </li>
            <li>
              <Link href={`${BASE}/information/authors`}>For Authors</Link>
            </li>
            <li>
              <Link href={`${BASE}/information/librarians`}>For Librarians</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={`pkp_block block_language${collapsed.lang ? " showHide" : ""}`}>
        <h2 className="title" onClick={() => toggle("lang")}>
          Language
        </h2>
        <div className="content">
          <ul>
            {LANGUAGES.map((lang) => (
              <li
                key={lang.code}
                className={`locale_${lang.code}${lang.code === "en" ? " current" : ""}`}
                lang={lang.code.replace("_", "-")}
              >
                <a href={localeHref(lang.code, pathname)} target="_blank" rel="noreferrer">
                  {lang.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
