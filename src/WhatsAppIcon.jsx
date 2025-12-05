import React from "react";
import "./WhatsAppIcon.css";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function WhatsAppIcon() {
  const phoneNumber = "917765954194";
  const email = "bcastudent04@gmail.com"; // ← yahan apna email daal

  const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  const openEmail = () => {
    window.open(`mailto:${email}`, "_blank");
  };

  return (
    <div className="contact-container">
      <div className="contact-box" onClick={openWhatsApp}>
        <FaWhatsapp className="contact-icon" />
      </div>
      <div className="contact-box" onClick={openEmail}>
        <MdEmail className="contact-icon" />
      </div>
    </div>
  );
}

export default WhatsAppIcon;
