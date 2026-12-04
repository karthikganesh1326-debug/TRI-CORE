import { Col, Container, Row } from "react-bootstrap";
import featuredCards from "../../../data/featuredCards.js";
import "../../../styles/featured-cards.css";

export default function FeaturedCards() {
  return (
    <section className="featured-cards" aria-labelledby="featured-cards-title">
      <Container fluid className="featured-cards__container">
        <header className="featured-cards__heading">
          <h2 id="featured-cards-title">
            Ideas for more reliable operations
          </h2>
          <p>
            Explore practical approaches to connected equipment, efficient
            operations, and asset visibility.
          </p>
        </header>

        <Row className="g-4">
          {featuredCards.map((card) => (
            <Col xs={12} md={6} lg={4} key={card.title}>
              <article className="featured-card">
                <a className="featured-card__image-link" href={card.link}>
                  <img
                    className="featured-card__image"
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                  />
                </a>

                <div className="featured-card__content">
                  <h3>
                    <a href={card.link}>{card.title}</a>
                  </h3>

                  <p>{card.description}</p>

                  <a className="featured-card__link" href={card.link}>
                    {card.linkText}
                    <span aria-hidden="true">›</span>
                  </a>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}