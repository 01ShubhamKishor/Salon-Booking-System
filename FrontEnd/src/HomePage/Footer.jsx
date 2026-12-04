import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { INSTA_URL, WHATSAPP_LINK } from "./constants";

export default function Footer() {
  return (
    <footer className="text-center mt-10 text-gray-400 text-xs pb-2 leading-relaxed">
      <div className="md:inline">
        <FontAwesomeIcon icon={faLocationDot} /> Hazaribag, Jharkhand • 11 AM -
        5 PM
      </div>
      <span className="hidden md:inline"> • </span>
      <div className="md:inline mt-1 md:mt-0">
        <a
          href={INSTA_URL}
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#C9A24B]"
        >
          <FontAwesomeIcon icon={faInstagram} /> Instagram
        </a>{" "}
        {" - "}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="hover:text-green-500"
        >
          <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
        </a>
      </div>
      <div className="mt-1">Made with ❤️</div>
    </footer>
  );
}
