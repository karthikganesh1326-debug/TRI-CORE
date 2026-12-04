import { Col, Container, Row } from "react-bootstrap";
import "../../../styles/company-footer.css";

export default function CompanyFooter() {
  return (
    <footer className="company-footer">
      <Container>
        <Row className="gy-4 company-footer__main">
          <Col lg={4}>
            <a className="company-footer__brand" href="/" aria-label="TRI-CORE home">
              TRI-CORE<span>.</span>
            </a>

            <p className="company-footer__tagline">
              Industrial technology for a more connected future.
            </p>

            <a className="company-footer__email" href="mailto:hello@tricore.com">
              hello@tricore.com
            </a>

            <div className="company-footer__socials" aria-label="Social links">
              <a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a>
              <a href="https://www.instagram.com/" aria-label="Instagram">ig</a>
            </div>
          </Col>

          <Col xs={6} md={4} lg={2}>
            <h3 className="company-footer__column-title">Company</h3>
            <ul className="company-footer__links">
              <li><a href="/about">About us</a></li>
              <li><a href="/news">News &amp; insights</a></li>
            </ul>
          </Col>

          <Col xs={6} md={4} lg={2}>
            <h3 className="company-footer__column-title">Services</h3>
            <ul className="company-footer__links">
              <li><a href="/services/automation">Automation</a></li>
              <li><a href="/services/software">Industrial software</a></li>
            </ul>
          </Col>

          <Col xs={6} md={4} lg={2}>
            <h3 className="company-footer__column-title">Support</h3>
            <ul className="company-footer__links">
              <li><a href="/contact">Contact us</a></li>
              <li><a href="/support/faq">FAQs</a></li>
              <li><a href="/support/locations">Find an office</a></li>
            </ul>
          </Col>

          <Col xs={6} md={4} lg={2}>
            <h3 className="company-footer__column-title">Quick links</h3>
            <ul className="company-footer__links">
              <li><a href="/solutions">Solutions</a></li>
              <li><a href="/industries">Industries</a></li>
              <li><a href="/contact">Get in touch</a></li>
            </ul>
          </Col>
        </Row>

        <div className="company-footer__bottom">
          <span>© {new Date().getFullYear()} TRI-CORE. All rights reserved.</span>
          <nav aria-label="Legal links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}