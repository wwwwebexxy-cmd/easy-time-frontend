import { FaPhoneAlt } from "react-icons/fa";
import { CONTACT_PHONE_NUMBER } from "../config/contact";
import "./FloatingCallButton.css";

function FloatingCallButton() {
    return (
        <a
            className="floating-call-button"
            href={`tel:+${CONTACT_PHONE_NUMBER}`}
            aria-label="Call Easy Time Curtains & Blinds"
        >
            <FaPhoneAlt aria-hidden="true" />
            <span aria-hidden="true">Call us</span>
        </a>
    );
}

export default FloatingCallButton;
