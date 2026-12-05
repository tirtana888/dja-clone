import Link from "next/link";
import { ASSETS, BASE, LOREM, SOURCE_ORIGIN } from "./data";

export function Footer() {
  return (
    <footer id="footer" className="footer" role="contentinfo">
      <div className="container">
        <div className="row footer-widgets">
          <div className="col-md-4 col-xs-12">
            <div className="footer-widget contact-widget">
              <h4>
                <Link href={BASE} aria-label="Footer Logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${ASSETS}/journal/logo.png`}
                    alt="OpenJournalSystems.com"
                    className="img-responsive"
                  />
                </Link>
              </h4>
              <p>{LOREM}</p>
              <ul>
                <li>
                  <span className="fa fa-">ISSN</span> 2466-3352 (Online)
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-widget col-md-3 col-xs-12 social-widget">
            <h4>
              Contact<span className="head-line" />
            </h4>
            <p />
            <ul>
              <li>
                <span className="fa fa-envelope"> </span> Email: info@openjournalsystems.com
              </li>
              <li>
                <span className="fa fa-phone"> </span> Phone: 602-527-7080
              </li>
              <li>
                <span className="fa fa-globe"> </span> Website: www.openjournalsystems.com
              </li>
              <li>
                <span className="fa fa-map-marker"> </span> Address: 13835 N. Tatum Blvd #9-319, Phoenix, AZ, USA
              </li>
            </ul>
            <ul className="social-icons">
              <li>
                <a
                  className="facebook"
                  href="https://www.facebook.com/OpenJournalSystems"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <span className="fa fa-facebook" />
                </a>
              </li>
              <li>
                <a
                  className="twitter"
                  href="https://twitter.com/@openjournalsys"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter"
                >
                  <span className="fa fa-twitter" />
                </a>
              </li>
              <li>
                <a
                  className="google"
                  href="https://plus.google.com/+Openjournalsystems"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Google Plus"
                >
                  <span className="fa fa-google-plus" />
                </a>
              </li>
              <li>
                <a
                  className="linkdin"
                  href="https://www.linkedin.com/company/openjournalsystems-com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <span className="fa fa-linkedin" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-widget col-md-2 col-xs-12 social-widget">
            <h4>
              Journals<span className="head-line" />
            </h4>
            <ul>
              <li>
                <span className="fa fa-dot-circle-o"> </span>{" "}
                <Link title="Demo Journal A" href={BASE}>
                  Demo Journal A
                </Link>
              </li>
              <li>
                <span className="fa fa-dot-circle-o"> </span>{" "}
                <a title="Demo Journal B" href={`${SOURCE_ORIGIN}/index.php/djb`} target="_blank" rel="noreferrer">
                  Demo Journal B
                </a>
              </li>
              <li>
                <span className="fa fa-dot-circle-o"> </span>{" "}
                <a title="Demo Journal C" href={`${SOURCE_ORIGIN}/index.php/djc`} target="_blank" rel="noreferrer">
                  Demo Journal C
                </a>
              </li>
              <li>
                <span className="fa fa-dot-circle-o"> </span>{" "}
                <a title="Demo Journal D" href={`${SOURCE_ORIGIN}/index.php/djd`} target="_blank" rel="noreferrer">
                  Demo Journal D
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-3 col-xs-12">
            <div className="footer-widget twitter-widget">
              <h4>
                Twitter Feed<span className="head-line" />
              </h4>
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

        <div className="copyright-section">
          <div className="row">
            <div className="bottom-bar">
              <div className="container text-center">
                <div className="row">
                  <Link href={BASE}>Home</Link> |{" "}
                  <Link href={`${BASE}/about`}>FAQs</Link> |{" "}
                  <Link href={`${BASE}/about/submissions`}>Policies</Link> |{" "}
                  <Link href={`${BASE}/about/contact`}>Contact Us</Link> |{" "}
                  <Link href={`${BASE}/about`}>Sponsors</Link> |{" "}
                  <Link href={`${BASE}/issue/archive`}>Sitemap</Link>
                  <div>
                    Use of this website constitutes acceptance of our{" "}
                    <Link href={`${BASE}/about/submissions`}>Terms of Use</Link> and{" "}
                    <Link href={`${BASE}/about/submissions`}>Privacy Policy</Link>
                  </div>
                </div>
                <div className="row">
                  <div className="small">
                    OJS Hosting, Support, and Customization by:{" "}
                    <a href="http://OpenJournalSystems.com" target="_blank" rel="noreferrer">
                      OpenJournalSystems.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
