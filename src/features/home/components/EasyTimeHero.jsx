import { Link } from "react-router-dom";
import livingRoomImage from "../../../assets/easytime/living-room.webp";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "../../../config/contact";

function EasyTimeHero() {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I would like to book a free home visit.")}`;

    return (
        <section className="easytime-hero" aria-labelledby="easytime-hero-title">
            <div className="easytime-hero-copy">
                <span className="easytime-eyebrow"><i aria-hidden="true">✦</i> CURTAINS, BLINDS &amp; MORE</span>
                <h1 id="easytime-hero-title">A softer light.<br /><em>A warmer home.</em></h1>
                <p>Made-to-measure curtains and blinds, thoughtfully selected fabrics, and careful installation for homes and spaces across the UAE.</p>
                <div className="easytime-hero-actions">
                    <Link className="easytime-button easytime-button--primary" to="/#easytime-categories">Explore collections <FaArrowRight aria-hidden="true" /></Link>
                    <a className="easytime-button easytime-button--quiet" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Book a free visit</a>
                </div>
                <div className="easytime-hero-proof" aria-label="More than 15 years of experience">
                    <strong>15<span>+</span></strong>
                    <span>years of experience<br />in window solutions</span>
                </div>
            </div>
            <div className="easytime-hero-art">
                <div className="easytime-hero-arch">
                    <img src={livingRoomImage} alt="Sunlit living room with carefully layered curtains" />
                </div>
                <span className="easytime-hero-seal" aria-hidden="true">MADE<br />TO MEASURE</span>
                <span className="easytime-hero-star" aria-hidden="true">✦</span>
            </div>
        </section>
    );
}

export default EasyTimeHero;
