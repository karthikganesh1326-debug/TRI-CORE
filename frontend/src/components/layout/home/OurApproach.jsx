import { useState } from "react";
import "../../../styles/OurApproach.css";

const stories = {
  main: {
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1500&q=85",
    alt: "Engineer reviewing industrial equipment on a factory floor",
    eyebrow: "BUILT AROUND YOUR OPERATION",
    title: "Automation that works in the real world.",
    description:
      "Every operation has its own demands. We bring controls, equipment, and engineering together around the way your teams work.",
    href: "/solutions",
    link: "Explore our approach",
  },
  team: {
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
    alt: "Engineering professional working with digital tools",
  },
  engineering: {
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",
    alt: "Engineer checking industrial equipment",
  },
};

function EditorialImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`approach-image ${className}${failed ? " is-fallback" : ""}`}
      role={failed ? "img" : undefined}
      aria-label={failed ? alt : undefined}
    >
      {failed ? (
        <span className="approach-image__fallback-mark" aria-hidden="true">
          TRI-CORE
          <small>INDUSTRIAL AUTOMATION</small>
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function OurApproach() {
  return (
    <section
      className="our-approach"
      id="our-approach"
      aria-labelledby="approach-title"
    >
      <div className="container-fluid container-xxl our-approach__container">
        <div className="row align-items-end g-4 our-approach__intro">
          <div className="col-lg-7">
            <p className="approach-eyebrow">OUR APPROACH</p>
            <h1 id="approach-title">Built on Trust. Driven by Progress.</h1>
          </div>

          <div className="col-lg-5">
            <p className="our-approach__summary">
              We build dependable automation through thoughtful engineering,
              transparent partnerships, and a commitment to customer
              satisfaction that lasts beyond installation.
            </p>
          </div>
        </div>

        <div className="row our-approach__stories">
          <div className="col-lg-7">
            <article className="approach-story">
              <a
                className="approach-story__image-link"
                href={stories.main.href}
                aria-label={stories.main.link}
              >
                <EditorialImage
                  src={stories.main.image}
                  alt={stories.main.alt}
                />
              </a>

              <div className="approach-story__copy">
                <p className="approach-eyebrow">{stories.main.eyebrow}</p>
                <h2>{stories.main.title}</h2>
                <p>{stories.main.description}</p>

                <a className="approach-text-link" href={stories.main.href}>
                  {stories.main.link}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </div>

          <div className="col-lg-5">
            <article className="approach-principle">
              <p className="approach-eyebrow">ENGINEERING WITH PURPOSE</p>
              <h2>Reliable by design. Responsive by nature.</h2>

              <p className="approach-principle__description">
                Good engineering starts with understanding the people,
                processes, and constraints behind every requirement. We work
                with customers openly to shape solutions they can rely on over
                time.
              </p>

              <div className="approach-principle__media-row">
                <EditorialImage
                  className="approach-principle__image"
                  src={stories.engineering.image}
                  alt={stories.engineering.alt}
                />
              </div>

              <a className="approach-text-link" href="/about">
                How we work
                <span aria-hidden="true">→</span>
              </a>

              <div
                className="approach-principle__rule"
                aria-hidden="true"
              />

              <p className="approach-principle__note">
                Clear communication <span aria-hidden="true">·</span> Practical
                engineering <span aria-hidden="true">·</span> Lasting support
              </p>
            </article>
          </div>
        </div>

        <div className="row our-approach__team-row">
          <div className="col-12">
            <a
              className="approach-team"
              href="/team"
              aria-label="Meet the People Behind the Progress — Meet Our Team"
            >
              <div className="approach-team__copy">
                <p className="approach-eyebrow">THE PEOPLE BEHIND THE WORK</p>
                <h2>Meet the People Behind the Progress</h2>
                <p>
                  Discover the engineers, innovators, and problem-solvers
                  behind our automation solutions, along with the projects they
                  have delivered.
                </p>

                <span className="approach-team__cta">
                  Meet Our Team
                  <span
                    className="approach-team__arrow"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </div>

              <EditorialImage
                className="approach-team__image"
                src={stories.team.image}
                alt={stories.team.alt}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}