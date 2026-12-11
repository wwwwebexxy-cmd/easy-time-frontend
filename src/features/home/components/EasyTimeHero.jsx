import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import fallbackHeroImage from "../../../assets/easytime/hero-banner-01.png";
import { WHATSAPP_NUMBER } from "../../../config/contact";
import { getImageUrl } from "../../../utils/imageUrl";

const DEFAULT_SLIDE = {
    id: "easy-time-fallback",
    subtitle: "CURTAINS, BLINDS & MORE",
    title: "A softer light. A warmer home.",
    description: "Made-to-measure curtains and blinds, thoughtfully selected fabrics, and careful installation for homes and spaces across the UAE.",
    button_text: "Explore collections",
};

function EasyTimeHero({ banners = [] }) {
    const slides = useMemo(() => {
        const activeBanners = Array.isArray(banners)
            ? banners.filter((banner) => banner?.image && banner.is_active !== false)
            : [];
        return activeBanners.length ? activeBanners.slice(0, 3) : [DEFAULT_SLIDE];
    }, [banners]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        setCurrentIndex(0);
    }, [slides.length]);

    useEffect(() => {
        if (slides.length < 2 || isPaused) return undefined;
        const timer = window.setInterval(() => {
            setCurrentIndex((index) => (index + 1) % slides.length);
        }, 6500);
        return () => window.clearInterval(timer);
    }, [isPaused, slides.length]);

    const activeSlide = slides[currentIndex] || slides[0];
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to book a free home visit.")}`;
    return (
        <section
            className="easytime-hero"
            aria-label="Featured Easy Time collections"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
        >
            <div className="easytime-hero-media" aria-hidden="true">
                {slides.map((slide, index) => {
                    const image = slide.image ? getImageUrl(slide.image) : fallbackHeroImage;
                    return (
                        <div className={`easytime-hero-slide ${index === currentIndex ? "is-active" : ""}`} key={slide.id ?? index}>
                            <img src={image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                        </div>
                    );
                })}
            </div>

            <div className="easytime-hero-copy" key={activeSlide.id ?? currentIndex}>
                <span className="easytime-eyebrow"><i aria-hidden="true">✦</i> {activeSlide.subtitle || DEFAULT_SLIDE.subtitle}</span>
                <h1 id="easytime-hero-title">{activeSlide.title || DEFAULT_SLIDE.title}</h1>
                <p>{activeSlide.description || DEFAULT_SLIDE.description}</p>
                <div className="easytime-hero-actions">
                    <Link className="easytime-button easytime-button--primary" to="/#easytime-categories">
                        {activeSlide.button_text || DEFAULT_SLIDE.button_text} <FaArrowRight aria-hidden="true" />
                    </Link>
                    <a className="easytime-button easytime-button--quiet" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp aria-hidden="true" /> Book a free visit
                    </a>
                </div>
                <div className="easytime-hero-proof" aria-label="More than 15 years of experience">
                    <strong>15<span>+</span></strong>
                    <span>years of experience<br />in window solutions</span>
                </div>
            </div>

            {slides.length > 1 && (
                <nav className="easytime-hero-controls" aria-label="Hero banners">
                    <div className="easytime-hero-dots">
                        {slides.map((slide, index) => (
                            <button
                                type="button"
                                className={`easytime-hero-dot ${index === currentIndex ? "is-active" : ""}`}
                                key={slide.id ?? index}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Show hero banner ${index + 1}`}
                                aria-pressed={index === currentIndex}
                            />
                        ))}
                    </div>
                </nav>
            )}
        </section>
    );
}

export default EasyTimeHero;
