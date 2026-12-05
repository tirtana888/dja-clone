"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ASSETS, BASE, LANGUAGES, MAIN_NAV, SOURCE_BASE, SOURCE_ORIGIN, localeHref } from "./data";

export function Header() {
  const pathname = usePathname() || BASE;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const menuCheckboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 100) {
        document.documentElement.classList.add("scrollNow");
      } else {
        document.documentElement.classList.remove("scrollNow");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuCheckboxRef.current) {
      menuCheckboxRef.current.checked = false;
    }
  }, [pathname]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `${BASE}/search?q=${encodeURIComponent(trimmed)}` : `${BASE}/search`);
  };

  const isActive = (href: string) => {
    if (href === BASE) {
      return pathname === "/" || pathname === BASE || pathname === `${BASE}/index`;
    }
    return pathname === href;
  };

  return (
    <>
      <nav id="accessibility-nav" className="sr-only" role="navigation" aria-labelledby="accessible-menu-label">
        <h2 id="accessible-menu-label">Skip to navigation</h2>
        <ul>
          <li>
            <a href="#main-navigation">Main Navigation</a>
          </li>
          <li>
            <a href="#main-content">Main Content</a>
          </li>
          <li>
            <a href="#sidebar">Sidebar</a>
          </li>
        </ul>
      </nav>

      <input ref={menuCheckboxRef} type="checkbox" name="menuOnTop" id="menuOnTop" />
      <label htmlFor="menuOnTop" aria-label="Toggle navigation menu">
        <i className="fa fa-bars" aria-hidden="true" />
        <i className="fa fa-times" aria-hidden="true" />
      </label>

      <header className="navbar navbar-default" id="headerNavigationContainer" role="banner">
        <div className="innerHeaderWrp">
          <div className="topHeader">
            <div className="topSocial">
              <ul>
                <li>
                  <a
                    href="https://www.facebook.com/OpenJournalSystems"
                    className="fa fa-facebook"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                  />
                </li>
                <li>
                  <a
                    href="https://twitter.com/@openjournalsys"
                    className="fa fa-twitter"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter"
                  />
                </li>
                <li>
                  <a
                    href="https://plus.google.com/+Openjournalsystems"
                    className="fa fa-google-plus"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Google Plus"
                  />
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/openjournalsystems-com"
                    className="fa fa-linkedin"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  />
                </li>
              </ul>
            </div>

            <div className="topSocial">
              <ul>
                <li className="callQuestion">
                  QUESTIONS? CALL:<strong> (602) 527-7080</strong>
                </li>
              </ul>
            </div>

            <div id="topMenuRight" className="pull-right">
              <ul className="menu">
                <li>
                  <div id="searchWrpNav">
                    <div className="searchCntNav">
                      <label className="show-search" htmlFor="header-search-input">
                        <i className="fa fa-search" />{" "}
                      </label>
                      <form role="search" onSubmit={handleSearch}>
                        <input
                          id="header-search-input"
                          className="form-control"
                          name="query"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          type="text"
                          aria-label="Search Query"
                          placeholder="Search"
                        />
                        <button type="submit" style={{ display: "none" }} className="btn btn-default">
                          Search
                        </button>
                      </form>
                    </div>
                  </div>
                </li>
                <li>
                  <a href={`${SOURCE_ORIGIN}/`} target="_blank" rel="noreferrer">
                    <i className="fa fa-university" /> Publication Home
                  </a>
                </li>
                <li className="newDropDown languages">
                  <a href="#language" aria-haspopup="true" onClick={(e) => e.preventDefault()}>
                    <span className="fa fa-globe" /> <span className="currentLanguage">English</span>
                  </a>
                  <ul id="navigationUser" role="navigation" aria-label="User Navigation">
                    {LANGUAGES.filter((l) => l.code !== "en").map((lang) => (
                      <li key={lang.code}>
                        <a href={localeHref(lang.code, pathname)} target="_blank" rel="noreferrer">
                          {lang.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  <a href={`${SOURCE_BASE}/user/register`} target="_blank" rel="noreferrer">
                    <i className="fa fa-key" /> Register
                  </a>
                </li>
                <li>
                  <a href={`${SOURCE_BASE}/login`} target="_blank" rel="noreferrer">
                    <i className="fa fa-user" /> Login
                  </a>
                </li>
              </ul>
              <div className="clearfix" />
            </div>
          </div>

          <div className="mainNavigation">
            <div className="navbar-header">
              <Link href={BASE}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${ASSETS}/journal/logo.png`}
                  alt="OpenJournalSystems.com"
                  className="img-responsive"
                />
              </Link>
            </div>
          </div>

          <div id="primaryMenuWrp">
            <ul id="main-navigation" className="nav navbar-nav">
              {MAIN_NAV.map((item) => (
                <li key={item.label} className={item.children ? "dropdown" : ""}>
                  <Link href={item.href} className={isActive(item.href) ? "active" : ""}>
                    {item.label}
                    {item.children ? (
                      <>
                        {" "}
                        <i className="fa fa-angle-down" aria-hidden="true" />
                      </>
                    ) : null}
                  </Link>
                  {item.children ? (
                    <ul className="dropdown-menu">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
