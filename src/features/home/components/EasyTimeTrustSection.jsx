import clientLogos from "../../../assets/easytime/client-logos.png";

function EasyTimeTrustSection() {
    return (
        <section className="easytime-trust easytime-section" aria-labelledby="easytime-trust-title">
            <div className="easytime-trust-copy">
                <h2 id="easytime-trust-title">Our Clients</h2>
            </div>
            <div className="easytime-client-list">
                <img
                    src={clientLogos}
                    alt="Client logos featured in the Easy Time company profile"
                    loading="lazy"
                />
            </div>
        </section>
    );
}

export default EasyTimeTrustSection;
