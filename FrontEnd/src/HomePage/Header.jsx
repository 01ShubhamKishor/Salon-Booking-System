import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGem,
  faLock,
  faRightFromBracket,
  faXmark,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { CALL_LINK, WHATSAPP_LINK } from "./constants";

export default function Header({
  tab,
  goHome,
  goBook,
  openAdmin,
  isAdmin,
  bookings,
  logout,
  mobileMenu,
  setMobileMenu,
}) {
  return (
    <>
      <div className="bg-[#141010] text-[#F5D67B] text-center text-[11px] md:text-xs py-2 tracking-[1.5px] font-medium px-2">
        🔥 FLAT 20% OFF • CODE: GLOW20 • HAZARIBAG, JHARKHAND
      </div>
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur border-b border-[#E8DDC8] px-3 md:px-4 py-3 max-w-6xl mx-auto">
        <div className="flex justify-between items-center">
          <button
            onClick={goHome}
            className="flex items-center gap-2 text-left"
          >
            <div className="w-10 h-10 bg-[#141010] rounded-full flex items-center justify-center text-[#F5D67B] text-lg shrink-0">
              <FontAwesomeIcon icon={faGem} />
            </div>
            <div>
              <h1 className="font-heading text-[18px] md:text-[22px] leading-none font-bold">
                DIVYA MAKEOVER
              </h1>
              <p className="text-[8px] md:text-[9px] tracking-[3px] text-[#C9A24B] font-bold">
                LUXURY SALON • HAZARIBAG
              </p>
            </div>
          </button>
          <div className="hidden md:flex gap-1.5 md:gap-2">
            <button
              onClick={goHome}
              className={`px-3 md:px-4 py-2 rounded-full text-[12px] md:text-[13px] font-semibold ${tab === "home" ? "bg-[#141010] text-[#F5D67B]" : "bg-white border"}`}
            >
              Home
            </button>
            <button
              onClick={goBook}
              className="px-3 md:px-4 py-2 rounded-full text-[12px] md:text-[13px] font-semibold bg-[#C9A24B] text-white"
            >
              Book
            </button>
            <button
              onClick={openAdmin}
              className={`px-3 md:px-4 py-2 rounded-full text-[12px] md:text-[13px] font-semibold flex items-center gap-1 ${tab === "admin" ? "bg-black text-white" : "bg-white border"}`}
            >
              <FontAwesomeIcon icon={faLock} size="xs" /> <span>Admin</span>{" "}
              {isAdmin && `(${bookings.length})`}
            </button>
            {isAdmin && (
              <button
                onClick={logout}
                className="px-3 md:px-4 py-2 rounded-full text-[12px] md:text-[13px] font-semibold bg-red-100 text-red-700 flex items-center gap-1"
              >
                <FontAwesomeIcon icon={faRightFromBracket} size="xs" />{" "}
                <span>Logout</span>
              </button>
            )}
          </div>
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden w-10 h-10 bg-[#141010] text-[#F5D67B] rounded-full flex items-center justify-center"
          >
            <FontAwesomeIcon icon={mobileMenu ? faXmark : faBars} />
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden mt-3 bg-white rounded-2xl shadow-xl border p-2 space-y-1">
            <button
              onClick={goHome}
              className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm bg-gray-50"
            >
              🏠 Home
            </button>
            <button
              onClick={goBook}
              className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm bg-[#C9A24B] text-white"
            >
              📅 Book Now
            </button>
            <button
              onClick={openAdmin}
              className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm bg-gray-50 flex justify-between"
            >
              <span>🔒 Admin</span>
              {isAdmin && <span>({bookings.length})</span>}
            </button>
            <a
              href={CALL_LINK}
              className="block px-4 py-3 rounded-xl font-bold text-sm bg-gray-50"
            >
              📞 Call Us
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="block px-4 py-3 rounded-xl font-bold text-sm bg-green-50 text-green-700"
            >
              💬 WhatsApp
            </a>
            {isAdmin && (
              <button
                onClick={logout}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm bg-red-50 text-red-700"
              >
                🚪 Logout
              </button>
            )}
          </div>
        )}
      </header>
    </>
  );
}
