import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { INTERIOR_PARTNERS, SHOP_CATEGORIES, getShopCategoryHref } from "../../../config/easyTime";

function EasyTimeFamilySection({ availableCategories = [] }) {
    return (
        <section className="easytime-family easytime-section" aria-labelledby="easytime-family-title">
            <div className="easytime-family-intro">
                <span className="easytime-eyebrow">INTERIOR SOLUTIONS, TOGETHER</span>
                <h2 id="easytime-family-title">Complete the picture.</h2>
                <p>A growing family of interior brands working together for homes, offices and commercial spaces across the UAE.</p>
            </div>
            <div className="easytime-family-grid">
                {INTERIOR_PARTNERS.map((partner, index) => {
                    const category = SHOP_CATEGORIES.find((item) => item.slug === partner.category);
                    return (
                        <Link to={getShopCategoryHref(category, availableCategories)} className="easytime-family-card" key={partner.name}>
                            <span className="easytime-family-mark" aria-hidden="true">✦</span>
                            <span className="easytime-family-number">0{index + 1}</span>
                            <strong>{partner.name}</strong>
                            <span className="easytime-family-link">Explore <FiArrowUpRight aria-hidden="true" /></span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default EasyTimeFamilySection;
