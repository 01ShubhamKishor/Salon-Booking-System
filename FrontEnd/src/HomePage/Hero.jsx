import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faArrowRight,
  faPhone,
  faLocationDot,
  faClock,
  faCrown,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { CALL_LINK, INSTA_URL, WHATSAPP_LINK } from "./constants";

export default function Hero() {
  return (
    <>
      <div className="mt-3 md:mt-4 grid md:grid-cols-2 overflow-hidden rounded-[24px] md:rounded-[28px] bg-[#141010] text-white shadow-2xl">
        <div className="p-5 md:p-10 flex flex-col justify-center order-2 md:order-1">
          <p className="font-script text-[28px] md:text-3xl text-[#F5D67B]">
            Welcome to luxury,
          </p>
          <h2 className="font-heading text-[34px] md:text-[56px] leading-[1.05] font-bold mt-1">
            Where Beauty
            <br />
            <span className="gold-text italic">Meets Elegance.</span>
          </h2>
          <p className="mt-3 text-white/70 text-[13px] md:text-sm leading-relaxed">
            Hazaribag&apos;s most premium salon. Expert team for Bridal, Hair
            &amp; Skin. No need to wait in line, book your slot in advance.
          </p>
          <div className="flex items-center gap-2 mt-4">
            <div className="flex -space-x-2">
              <img
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                src="https://i.pravatar.cc/100?img=47"
              />
              <img
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                src="https://i.pravatar.cc/100?img=32"
              />
              <img
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                src="https://i.pravatar.cc/100?img=12"
              />
            </div>
            <span className="text-xs">
              <b className="text-[#F5D67B]">5000+ Happy Clients</b> • 4.9{" "}
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            </span>
          </div>
          <div className="flex gap-2 mt-5 md:mt-6">
            <a
              href="#booking"
              className="bg-[#C9A24B] text-black px-5 md:px-6 py-3 md:py-3.5 rounded-full font-bold text-[13px] md:text-sm flex-1 md:flex-none text-center"
            >
              Book Slot <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a
              href={CALL_LINK}
              className="border border-white/30 px-5 py-3 md:py-3.5 rounded-full font-bold text-[13px] md:text-sm flex items-center justify-center gap-2 flex-1 md:flex-none"
            >
              <FontAwesomeIcon icon={faPhone} /> Call
            </a>
          </div>
          <div className="flex gap-4 mt-5 text-[11px] text-white/60">
            <span>
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-[#F5D67B]"
              />{" "}
              Hazaribag, Jharkhand
            </span>
            <span>
              <FontAwesomeIcon icon={faClock} className="text-[#F5D67B]" /> 11
              AM - 5 PM
            </span>
          </div>
          <a
            href={INSTA_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[12px] text-white/80 hover:text-[#F5D67B] w-fit"
          >
            <FontAwesomeIcon icon={faInstagram} className="text-[#F5D67B]" />{" "}
            Instagram
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-[12px] text-white/80 hover:text-green-400 w-fit"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="text-green-400" />{" "}
            WhatsApp
          </a>
        </div>
        <div className="relative h-[240px] md:h-auto order-1 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 md:right-auto bg-white/95 text-black rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
            <div className="w-10 h-10 bg-[#FAF6F0] rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faCrown} className="text-[#C9A24B]" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 leading-none">
                BRIDAL PACKAGE
              </p>
              <p className="font-bold text-sm">
                ₹9,999 <s className="text-gray-400 font-normal">₹14,999</s>{" "}
                <span className="text-green-600 text-[11px]">33% OFF</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 md:mt-4 bg-[#C9A24B] text-black py-2.5 rounded-full overflow-hidden whitespace-nowrap text-[12px] md:text-[13px] font-bold tracking-wider">
        <marquee>
          ✦ BRIDAL MAKEUP &nbsp; ✦ HAIR SPA &nbsp; ✦ FACIAL &nbsp; ✦ NAIL ART
          &nbsp; ✦ WAXING &nbsp; ✦ KERATIN &nbsp; ✦ MANICURE &nbsp; ✦ PEDICURE
          &nbsp; ✦
        </marquee>
      </div>
    </>
  );
}
