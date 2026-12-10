import { TRUSTED_CLIENTS } from "../../../config/easyTime";

function EasyTimeTrustSection() {
    return (
        <section className="easytime-trust easytime-section" aria-labelledby="easytime-trust-title">
            <div className="easytime-trust-copy">
                <span className="easytime-eyebrow">A RECORD BUILT ON CARE</span>
                <h2 id="easytime-trust-title">Trusted by <em>1,000+</em> clients</h2>
                <p>Successfully delivered projects for leading hospitality and property names across the UAE and beyond.</p>
            </div>
            <div className="easytime-client-list" aria-label="Selected clients named in the Easy Time company profile">
                {TRUSTED_CLIENTS.map((client) => <span className="easytime-client-name" key={client}>{client}</span>)}
            </div>
        </section>
    );
}

export default EasyTimeTrustSection;
