import { Col, Container, Row } from "react-bootstrap";
import "../../../styles/company-footer.css";

const features = [
  {
    label: "ABOUT US",
    title: "The people and purpose behind our work.",
    link: "Get to know us",
    href: "/about",
    image: "/images/services/sustainability.jpg",
    className: "company-explore__feature--about",
  },
  {
    label: "OUR SERVICES",
    title: "Technology for real-world industry.",
    link: "View our services",
    href: "/services",
    image: "/images/services/industrial-automation.jpg",
    className: "company-explore__feature--services",
  },
];

export default function CompanyExplore() {
  return (
    <section className="company-explore">
      <Container>
        <div className="company-explore__intro">
          <div>
            <span className="company-explore__eyebrow">EXPLORE TRI-CORE</span>
            <h2>Engineering progress, together.</h2>
          </div>

          <p>
            Industrial technology and expertise for a more connected future.
          </p>
        </div>

        <Row className="g-3 company-explore__grid">
          {features.map((feature) => (
            <Col key={feature.label} md={4}>
              <a
                className={`company-explore__feature ${feature.className}`}
                href={feature.href}
                style={{ backgroundImage: `url("${feature.image}")` }}
              >
                <span className="company-explore__feature-copy">
                  <span className="company-explore__feature-label">
                    {feature.label}
                  </span>
                  <span className="company-explore__feature-title">
                    {feature.title}
                  </span>
                  <span className="company-explore__feature-link">
                    {feature.link}
                  </span>
                </span>
              </a>
            </Col>
          ))}

          <Col md={4}>
            <a className="company-explore__contact" href="/contact">
              <span className="company-explore__contact-label">
                CONTACT &amp; SUPPORT
              </span>
              <span className="company-explore__contact-title">
                Need a hand with your next project?
              </span>
              <span className="company-explore__contact-link">
                Talk to our team
              </span>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}