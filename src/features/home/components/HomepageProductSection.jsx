import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiImage } from "react-icons/fi";
import DirhamAmount from "../../../components/DirhamAmount";
import { getImageUrl } from "../../../utils/imageUrl";
import { getProductDetailsPath } from "../../../utils/productUrl";
import { getHomepageProductPricing } from "../utils/productPricing";

const MAX_PRODUCTS_PER_SECTION = 16;

function getSectionProducts(section) {
    if (Array.isArray(section)) return section;
    if (Array.isArray(section?.results)) return section.results;
    if (Array.isArray(section?.products)) return section.products;
    return [];
}

function uniqueProducts(products) {
    const seen = new Set();
    return products.filter((product) => {
        const id = product?.id;
        if (id === null || id === undefined || product?.is_active === false || seen.has(String(id))) return false;
        seen.add(String(id));
        return true;
    });
}

function HomepageProductSection({ id, title, eyebrow, subtitle, section, viewAllTo = "/shop", showNewBadge = false, tone = "default" }) {
    const allProducts = uniqueProducts(getSectionProducts(section));
    const products = allProducts.slice(0, MAX_PRODUCTS_PER_SECTION);
    const isTrending = tone === "trending";
    const railRef = useRef(null);
    const [scrollState, setScrollState] = useState({ back: false, forward: false });

    useEffect(() => {
        if (!isTrending || !railRef.current) return undefined;
        const rail = railRef.current;
        const update = () => setScrollState({
            back: rail.scrollLeft > 2,
            forward: rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 2,
        });
        update();
        rail.addEventListener("scroll", update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(rail);
        return () => {
            rail.removeEventListener("scroll", update);
            observer.disconnect();
        };
    }, [isTrending, products.length]);

    const scrollRail = (direction) => {
        const rail = railRef.current;
        if (!rail) return;
        rail.scrollBy({ left: direction * Math.max(rail.clientWidth * .75, 260), behavior: "smooth" });
    };

    if (!products.length) return null;

    return (
        <section className={`easytime-section easytime-product-section easytime-product-section--${tone}`} id={id} aria-label={title}>
            <header className="easytime-section-heading">
                <div>
                    {eyebrow && <span className="easytime-eyebrow">{eyebrow}</span>}
                    <h2>{title}</h2>
                    {subtitle && <p>{subtitle}</p>}
                </div>
                <div className="easytime-section-actions">
                    {isTrending && <div className="easytime-rail-controls" aria-label="Scroll Trending Now products">
                        <button type="button" aria-label="Scroll Trending Now left" disabled={!scrollState.back} onClick={() => scrollRail(-1)}><FiChevronLeft aria-hidden="true" /></button>
                        <button type="button" aria-label="Scroll Trending Now right" disabled={!scrollState.forward} onClick={() => scrollRail(1)}><FiChevronRight aria-hidden="true" /></button>
                    </div>}
                    <Link to={viewAllTo} className="easytime-text-link">View all <span aria-hidden="true">→</span></Link>
                </div>
            </header>
            <div className={`easytime-category-grid ${isTrending ? "easytime-trending-rail" : ""}`} ref={railRef} role={isTrending ? "region" : undefined} aria-label={isTrending ? "Trending Now products" : undefined} tabIndex={isTrending ? 0 : undefined}>
                {products.map((product, index) => {
                    const image = product.product_image || product.image;
                    const { currentPrice, originalPrice, hasOffer } = getHomepageProductPricing(product);
                    return (
                        <Link className={`easytime-category-card easytime-product-card ${image ? "has-image" : "has-pattern"}`} to={getProductDetailsPath(product)} key={product.id}>
                            <span className="easytime-category-visual">
                                {image ? <img src={getImageUrl(image)} alt={product.name} loading={index < 5 ? "eager" : "lazy"} /> : <FiImage aria-hidden="true" />}
                                {showNewBadge && <span className="easytime-product-badge">NEW</span>}
                            </span>
                            <span className="easytime-category-copy">
                                {product.category?.name && <span className="easytime-product-category">{product.category.name}</span>}
                                <strong className="easytime-product-name">{product.name}</strong>
                                <span className="easytime-product-prices">
                                    <DirhamAmount value={currentPrice} fallback="Price on request" />
                                    {hasOffer && originalPrice !== null && <s><DirhamAmount value={originalPrice} /></s>}
                                </span>
                                <span className="easytime-category-cta">View product <b aria-hidden="true">↗</b></span>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default HomepageProductSection;
