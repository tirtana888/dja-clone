// Content extracted from https://ojs3modern12.openjournalsystems.com/index.php/dja

export const SOURCE_ORIGIN = "https://ojs3modern12.openjournalsystems.com";
export const SOURCE_BASE = `${SOURCE_ORIGIN}/index.php/dja`;
export const BASE = "/index.php/dja";
export const ASSETS = "/sites/dja";

export const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ultrices lorem et lacinia consequat. Donec tristique finibus iaculis. Nulla sit amet justo commodo, pellentesque elit eget, varius enim. Sed enim odio, venenatis a ultricies vel, ullamcorper quis justo. Quisque porttitor risus in vehicula vestibulum. In in eros tempor, blandit erat eu, suscipit mauris. Aliquam facilisis, eros eget fermentum efficitur, justo metus varius mi, nec aliquet augue leo at arcu.";

export const LOREM_SHORT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ultrices lorem et lacinia consequat. Donec tristique finibus iaculis. Nulla sit amet justo commodo, pellentesque elit eget, varius enim. Sed enim odio, venenatis a ultricies vel ";

export const EDITORIAL_TEXT =
  "Demo Journal Editorial Board members oversee the peer review process for the journal, including evaluating submissions, selecting reviewers and assessing their comments, and making editorial decisions. Together with Advisory Editorial Board Members they are involved in the development of journal policies and ethics standards and work to promote the Demo Journal mission to provide resources, support and advice for early stage researchers in their journey from writing to publishing their scientific papers while at the same time making free public access to scientific research.";

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: BASE },
  {
    label: "About",
    href: `${BASE}/about`,
    children: [
      { label: "About the Journal", href: `${BASE}/about` },
      { label: "Submissions", href: `${BASE}/about/submissions` },
      { label: "Editorial Team", href: `${BASE}/about/editorialTeam` },
      { label: "Contact", href: `${BASE}/about/contact` },
    ],
  },
  { label: "Current", href: `${BASE}/issue/current` },
  { label: "Archives", href: `${BASE}/issue/archive` },
  { label: "Announcements", href: `${BASE}/announcement` },
];

export const LANGUAGES = [
  { code: "ar", label: "العربية" },
  { code: "de", label: "Deutsch" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr_CA", label: "Français" },
  { code: "it", label: "Italiano" },
];

export const localeHref = (code: string, path = BASE) =>
  `${SOURCE_BASE}/user/setLocale/${code}?source=${encodeURIComponent(path)}`;

export type Announcement = { id: string; title: string; date: string; body: string };

export const ANNOUNCEMENTS: Announcement[] = [
  { id: "11", title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit", date: "2017-01-20", body: LOREM },
  { id: "12", title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit", date: "2017-01-20", body: LOREM },
];

export type Article = {
  id: string;
  galleyId: string;
  title: string;
  authors: string;
  /** Cover shown in TOC listings (only article 44 has one). */
  cover?: string;
  /** Cover shown in the article detail sidebar (falls back to issue cover). */
  sidebarCover: string;
  section: string;
  issueId: string;
  published: string;
  abstract: string;
};

export const ARTICLES: Article[] = [
  {
    id: "44",
    galleyId: "49",
    title: "Test Article A: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    authors: "David Green",
    cover: `${ASSETS}/journal/article_44_cover.jpg`,
    sidebarCover: `${ASSETS}/journal/article_44_cover.jpg`,
    section: "Editorials",
    issueId: "13",
    published: "Jan 20, 2017",
    abstract: LOREM,
  },
  {
    id: "45",
    galleyId: "50",
    title: "Test Article B: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    authors: "David Green",
    sidebarCover: `${ASSETS}/journal/cover_issue_13.jpg`,
    section: "Research Articles",
    issueId: "13",
    published: "Jan 20, 2017",
    abstract: LOREM,
  },
  {
    id: "46",
    galleyId: "51",
    title: "Test Article C: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    authors: "David Green",
    sidebarCover: `${ASSETS}/journal/cover_issue_12.jpg`,
    section: "Case Reports",
    issueId: "12",
    published: "Jan 20, 2017",
    abstract: LOREM,
  },
  {
    id: "47",
    galleyId: "52",
    title: "Test Article D: Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    authors: "David Green",
    sidebarCover: `${ASSETS}/journal/cover_issue_12.jpg`,
    section: "Original Articles",
    issueId: "12",
    published: "Jan 20, 2017",
    abstract: LOREM,
  },
];

export type Issue = {
  id: string;
  series: string;
  title: string;
  cover: string;
  description?: string;
  sections: { title: string; articleIds: string[] }[];
};

export const ISSUES: Issue[] = [
  {
    id: "12",
    series: "Vol. 1 No. 1 (2016)",
    title: "Lorem ipsum dolor sit amet",
    cover: `${ASSETS}/journal/cover_issue_12.jpg`,
    description: LOREM,
    sections: [
      { title: "Original Articles", articleIds: ["47"] },
      { title: "Case Reports", articleIds: ["46"] },
    ],
  },
  {
    id: "13",
    series: "Vol. 1 No. 2 (2016)",
    title: "Lorem ipsum dolor sit amet",
    cover: `${ASSETS}/journal/cover_issue_13.jpg`,
    description: LOREM,
    sections: [
      { title: "Editorials", articleIds: ["44"] },
      { title: "Research Articles", articleIds: ["45"] },
    ],
  },
];

export const CURRENT_ISSUE_ID = "13";

export const issueFullTitle = (i: Issue) => `${i.series}: ${i.title}`;
export const getIssue = (id: string) => ISSUES.find((i) => i.id === id);
export const getArticle = (id: string) => ARTICLES.find((a) => a.id === id);
export const getAnnouncement = (id: string) => ANNOUNCEMENTS.find((a) => a.id === id);
export const pdfHref = (a: Article) => `${SOURCE_BASE}/article/view/${a.id}/${a.galleyId}`;

/**
 * Header background chosen by the source theme's main script: it starts from
 * defaultHome.jpg and the last matching pathname fragment wins.
 */
const HEADER_BACKGROUNDS: [string, string][] = [
  ["index", "defaultHome.jpg"],
  ["about", "aboutHeader.jpg"],
  ["about/editorialTeam", "editorialTeamHeader.jpg"],
  ["about/contact", "contactHeader.jpg"],
  ["information/readers", "readersHeader.jpg"],
  ["information/authors", "authorsHeader.jpg"],
  ["information/librarians", "librariansHeader.jpg"],
  ["issue/current", "viewHeader.jpg"],
  ["issue/view", "viewHeader.jpg"],
  ["issue/archive", "archiveHeader.jpg"],
];

export function headerBackground(pathname: string) {
  let bg = "defaultHome.jpg";
  for (const [fragment, file] of HEADER_BACKGROUNDS) {
    if (pathname.includes(fragment)) bg = file;
  }
  return `${ASSETS}/header/${bg}`;
}
