import { Button, Col, Container, Row } from "react-bootstrap";
import "../../../styles/featured-campaign.css";

export default function FeaturedCampaign() {
  return (
    <section className="featured-campaign">
      <Container fluid className="featured-campaign__container">
        <Row className="align-items-center g-5">
          <Col lg={5} className="featured-campaign__content">
            <span className="featured-campaign__eyebrow">
              SUSTAINABILITY
            </span>

            <h2>Smarter energy for a more sustainable future</h2>

            <p>
              Discover practical ways to improve energy efficiency, make
              better use of resources, and build more resilient operations.
            </p>

            <div className="featured-campaign__actions">
              <Button
                className="featured-campaign__primary-button"
                href="/solutions"
              >
                Explore solutions
              </Button>

              <a
                className="featured-campaign__secondary-link"
                href="/about"
              >
                Learn about our approach <span aria-hidden="true">›</span>
              </a>
            </div>
          </Col>

          <Col lg={7}>
            <img
              className="featured-campaign__image"
              src="/images/featured-campaign.jpg"
              alt="People discussing energy efficiency in a modern building"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}