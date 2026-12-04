import { Col, Container, Row } from "react-bootstrap";
import "../../../styles/core-services.css";

const services = [
  {
    title: "Sustainability",
    image: "/images/services/sustainability.jpg",
    alt: "Digital technology supporting sustainability",
    href: "/solutions/sustainability",
  },
  {
    title: "Software",
    image: "/images/services/software.jpg",
    alt: "Industrial software and connected systems",
    href: "/solutions/software",
  },
  {
    title: "Industrial Automation",
    image: "/images/services/industrial-automation.jpg",
    alt: "Engineers working with industrial automation",
    href: "/solutions/industrial-automation",
  },
];

export default function CoreServices() {
  return (
    <section className="core-services">
      <Container>
        <div className="core-services__intro">
          <span className="core-services__eyebrow">OUR EXPERTISE</span>
          <h2>Technology for a smarter industry</h2>
          <p>
            Explore the technologies helping businesses operate efficiently
            and build for the future.
          </p>
        </div>

        <Row className="g-4">
          {services.map((service) => (
            <Col key={service.title} xs={12} md={6} lg={4}>
              <a className="core-services__card" href={service.href}>
                <img
                  className="core-services__image"
                  src={service.image}
                  alt={service.alt}
                />

                <span className="core-services__shade" aria-hidden="true" />

                <span className="core-services__card-footer">
                  <span className="core-services__title">{service.title}</span>
                  <span className="core-services__arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}