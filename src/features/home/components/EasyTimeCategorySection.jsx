import { Link } from "react-router-dom";
import { FiBox, FiGrid, FiHome, FiPackage } from "react-icons/fi";
import { SHOP_CATEGORIES, getShopCategoryHref } from "../../../config/easyTime";

const CATEGORY_ICONS = {
    accessories: FiBox,
    "office-chair": FiGrid,
    "event-products": FiPackage,
};

function EasyTimeCategorySection({ availableCategories = [] }) {
    return (
        <section className="easytime-categories easytime-section" id="easytime-categories" aria-labelledby="easytime-categories-title">
            <header className="easytime-section-heading">
                <div>
                    <span className="easytime-eyebrow">A THOUGHTFUL START</span>
                    <h2 id="easytime-categories-title">Explore our collections</h2>
                    <p>From the first fabric choice to the finishing details, find what your space needs.</p>
                </div>
                <Link to="/shop" className="easytime-text-link">Shop all collections <span aria-hidden="true">→</span></Link>
            </header>
            <div className="easytime-category-grid">
                {SHOP_CATEGORIES.map((category, index) => {
                    const Icon = CATEGORY_ICONS[category.slug] || FiHome;
                    return (
                        <Link className={`easytime-category-card ${category.image ? "has-image" : "has-pattern"}`} to={getShopCategoryHref(category, availableCategories)} key={category.slug}>
                            <span className="easytime-category-visual">
                                {category.image ? <img src={category.image} alt={category.alt} loading={index > 2 ? "lazy" : "eager"} /> : <Icon aria-hidden="true" />}
                                <span className="easytime-category-index">0{index + 1}</span>
                            </span>
                            <span className="easytime-category-copy">
                                <strong>{category.name}</strong>
                                <span>{category.description}</span>
                                <span className="easytime-category-cta">Shop {category.name.toLowerCase()} <b aria-hidden="true">↗</b></span>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default EasyTimeCategorySection;
