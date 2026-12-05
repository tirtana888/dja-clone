import Link from "next/link";
import { BASE, type Announcement } from "./data";

export function AnnouncementSummary({ announcement }: { announcement: Announcement }) {
  return (
    <article className="announcement-summary media">
      <div className="media-body">
        <h2 className="media-heading">
          <span className="fa fa-pencil themeEditIcon" />
          <div className="titleWithThemeEditIcon">
            <Link href={`${BASE}/announcement/view/${announcement.id}`}>{announcement.title}</Link>
            <small className="date">
              <span className="glyphicon glyphicon-calendar" /> {announcement.date}
            </small>
          </div>
        </h2>
        <div className="announcementContent">
          <p>{announcement.body}</p>
          <br />
          <Link
            className="galley-link btn btn-default"
            href={`${BASE}/announcement/view/${announcement.id}`}
          >
            Read more <i className="fa fa-angle-right" />
          </Link>
        </div>
      </div>
      <br />
      <br />
    </article>
  );
}
