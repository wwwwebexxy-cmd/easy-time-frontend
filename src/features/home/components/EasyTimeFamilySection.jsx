import groupOfBrands from "../../../assets/easytime/group-of-brands.png";

function EasyTimeFamilySection() {
    return (
        <section className="easytime-family easytime-section" aria-labelledby="easytime-family-title">
            <div className="easytime-family-intro">
                <h2 id="easytime-family-title">Our Group of Brands</h2>
                <p>A growing family of brands that work together to deliver complete interior solutions for homes, offices and commercial spaces across the UAE.</p>
            </div>
            <div className="easytime-family-grid">
                <img
                    className="easytime-family-logos"
                    src={groupOfBrands}
                    alt="SOOFA, Dubai Shades Blinds, Wall 90's, and Easy Time Curtains & Blinds logos"
                    loading="lazy"
                />
            </div>
        </section>
    );
}

export default EasyTimeFamilySection;
