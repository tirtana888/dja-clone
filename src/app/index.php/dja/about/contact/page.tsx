import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/sites/dja/Breadcrumbs";
import { DjaShell } from "@/components/sites/dja/DjaShell";
import { BASE } from "@/components/sites/dja/data";

export const metadata: Metadata = {
  title: "Contact | OpenJournalSystems.com Theme & Template Design",
};

export default function ContactPage() {
  return (
    <DjaShell
      heroTitle="Contact"
      pathname={`${BASE}/about/contact`}
      bodyClass="pkp_page_about pkp_op_contact has_site_logo"
    >
      <div id="main-content" className="page page_contact">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="row">
          <div className="col-md-12">
            <div className="contact_section">
              <div className="contact primary">
                <div className="page-header">
                  <h1>Principal Contact</h1>
                </div>
                <ul>
                  <li className="name">
                    <i className="fa fa-user-o" /> <strong>Name: </strong>David Green
                  </li>
                  <li className="address">
                    <i className="fa fa-map-marker" /> <strong>Address: </strong>13835 N. Tatum Blvd #9-319
                    <br />
                    Phoenix, AZ, 85032
                  </li>
                  <li className="affiliation">
                    <i className="fa fa-envelope-o" /> <strong>Affiliation: </strong>OpenJournalSystems.com
                  </li>
                  <li className="phone">
                    <i className="fa fa-phone" /> <strong>Phone </strong>602-527-7080
                  </li>
                  <li className="email">
                    <i className="fa fa-envelope-o" /> <strong>Email: </strong>
                    <a href="mailto:info@openjournalsystems.com">info@openjournalsystems.com</a>
                  </li>
                </ul>
              </div>

              <div className="contact support">
                <div className="page-header">
                  <h1>Support Contact</h1>
                </div>
                <ul>
                  <li className="name">
                    <i className="fa fa-user-o" /> <strong>Name: </strong>David Green
                  </li>
                  <li className="phone">
                    <i className="fa fa-phone" /> <strong>Phone </strong>602-527-7080
                  </li>
                  <li className="email">
                    <i className="fa fa-envelope-o" /> <strong>Email: </strong>
                    <a href="mailto:info@openjournalsystems.com">info@openjournalsystems.com</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DjaShell>
  );
}
