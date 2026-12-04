import { useEffect, useRef, useState } from "react";
import { Carousel } from "react-bootstrap";
import heroSlides from "../../../data/heroSlides.js";
import "../../../styles/hero-carousel.css";

const SLIDE_DURATION_MS = 7000;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (paused || heroSlides.length < 2) return undefined;

    let previousTime = performance.now();

    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsedRef.current += now - previousTime;
      previousTime = now;

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setActiveIndex((current) => (current + 1) % heroSlides.length);
      }

      setProgress(
        Math.min(100, (elapsedRef.current / SLIDE_DURATION_MS) * 100)
      );
    }, 50);

    return () => window.clearInterval(timer);
  }, [paused]);

  function selectSlide(index) {
    elapsedRef.current = 0;
    setProgress(0);
    setActiveIndex(index);
  }

  function goToPrevious() {
    const previousIndex =
      activeIndex === 0 ? heroSlides.length - 1 : activeIndex - 1;

    selectSlide(previousIndex);
  }

  function goToNext() {
    selectSlide((activeIndex + 1) % heroSlides.length);
  }

  return (
    <section className="hero-carousel-section" aria-label="Featured content">
      <Carousel
        className="hero-carousel"
        activeIndex={activeIndex}
        onSelect={selectSlide}
        interval={null}
        controls={false}
        indicators={false}
        pause={false}
        wrap
        touch
        keyboard
      >
        {heroSlides.map((slide, index) => (
          <Carousel.Item key={slide.title}>
            <article className="hero-slide">
              <img
                className="hero-slide__image"
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
              />

              <div className="hero-slide__shade" />

              <div className="hero-slide__content">
                {slide.eyebrow && (
                  <p className="hero-slide__eyebrow">{slide.eyebrow}</p>
                )}

                <h1>{slide.title}</h1>

                <p className="hero-slide__description">
                  {slide.description}
                </p>

                <div className="hero-slide__actions">
                  <a
                    className="hero-slide__button hero-slide__button--primary"
                    href={slide.buttonLink}
                  >
                    {slide.buttonText}
                  </a>

                  {slide.secondaryText && (
                    <a
                      className="hero-slide__button hero-slide__button--secondary"
                      href={slide.secondaryLink}
                    >
                      {slide.secondaryText}
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Carousel.Item>
        ))}
      </Carousel>

      {heroSlides.length > 1 && (
        <div className="hero-carousel__controls">
          <button
            className="hero-carousel__arrow"
            type="button"
            aria-label="Previous slide"
            onClick={goToPrevious}
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className="hero-carousel__pager">
            <button
              className="hero-carousel__play"
              type="button"
              aria-label={paused ? "Play slides" : "Pause slides"}
              onClick={() => setPaused((current) => !current)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {paused ? (
                  <path d="M8 5v14l11-7z" />
                ) : (
                  <>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </>
                )}
              </svg>
            </button>

            <div className="hero-carousel__indicators" aria-label="Choose a slide">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  className={`hero-carousel__indicator${
                    activeIndex === index ? " is-active" : ""
                  }`}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  onClick={() => selectSlide(index)}
                >
                  {activeIndex === index && (
                    <span style={{ width: `${progress}%` }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <button
            className="hero-carousel__arrow"
            type="button"
            aria-label="Next slide"
            onClick={goToNext}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </section>
  );
}