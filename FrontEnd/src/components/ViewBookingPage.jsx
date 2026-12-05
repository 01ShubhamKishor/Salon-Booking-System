import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faXmark,
  faClock,
  faCheckCircle,
  faCircleCheck,
  faCircleXmark,
  faCalendarDay,
  faIndianRupeeSign,
  faUser,
  faCrown,
  faMoon,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    cls: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
    icon: faClock,
    msg: "Waiting for customer confirmation",
  },
  CONFIRMED: {
    label: "Confirmed",
    cls: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
    icon: faCheckCircle,
    msg: "Slot is confirmed, call the customer",
  },
  COMPLETED: {
    label: "Completed",
    cls: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    icon: faCircleCheck,
    msg: "Service completed, payment received?",
  },
  CANCELLED: {
    label: "Cancelled",
    cls: "bg-red-100 text-red-700",
    dot: "bg-red-500",
    icon: faCircleXmark,
    msg: "This booking has been cancelled",
  },
  DONE: {
    label: "Completed",
    cls: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    icon: faCircleCheck,
    msg: "Service completed",
  },
};

export default function ViewBookingPage({ booking, onBack }) {
  if (!booking) return null;

  const s = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;

  const isBridal =
    booking.isBridalPackage ||
    String(booking.packageCategory || "")
      .toLowerCase()
      .includes("bridal") ||
    String(booking.service || "")
      .toLowerCase()
      .includes("bridal");

  const isNightBridal =
    isBridal &&
    booking.time &&
    booking.time > "17:00" &&
    booking.time <= "23:00";

  const serviceList =
    booking.services &&
    Array.isArray(booking.services) &&
    booking.services.length > 0
      ? booking.services
      : booking.service
        ? String(booking.service)
            .split(",")
            .map((n) => ({ name: n.trim(), price: null }))
        : [];

  const formatTime = (t) => {
    if (!t) return "-";
    const [h, m] = t.split(":");
    let hr = Number(h);
    const ampm = hr >= 12 ? "PM" : "AM";
    hr = hr % 12 || 12;
    return `${hr}:${m} ${ampm}`;
  };

  return (
    <div className="max-w-md mx-auto mt-6">
      {/* ❌ Upar wala alag Back button HATA DIYA */}

      {/* Card - bg-white = andar ka background, border-2 border-[#C9A24B] = bahar ki golden line */}
      <div className="relative select-none bg-white p-4 rounded-2xl shadow-md border-2 border-[#C9A24B]">
        {/* ✅ Profile wala div - Iske andar hi sab kar diya */}
        <div className="flex justify-between gap-2 items-start">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 bg-[#FAF6F0] border border-gray-200 rounded-full flex items-center justify-center shrink-0 text-lg font-bold text-[#C9A24B]">
              {booking.customerName?.charAt(0)?.toUpperCase() || "D"}
            </span>
            <div>
              <b className="text-[16px] md:text-lg block leading-tight truncate">
                {booking.customerName}
              </b>
              {/* ✅ Completed / Pending wala badge ab naam ke NICHE */}
              <span
                className={`mt-1 inline-flex text-[10px] px-2.5 py-1 rounded-full font-bold items-center gap-1.5 ${s.cls}`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${s.dot} animate-pulse`}
                />
                {s.label}
              </span>
            </div>
          </div>

          {/* ✅ Completed ki jagah ab X button - Back ka kaam karega */}
          <button
            onClick={onBack}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center shrink-0 cursor-pointer hover:bg-gray-200 active:scale-95 transition"
          >
            <FontAwesomeIcon icon={faXmark} className="text-gray-700 text-sm" />
          </button>
        </div>

        {/* Bridal Badge */}
        {isBridal && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="bg-[#FFF8E6] border border-[#C9A24B] text-[#8a6d1a] text-[11px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
              <FontAwesomeIcon icon={faCrown} />{" "}
              {booking.packageCategory || "Bridal"}{" "}
              {booking.isBridalPackage ? "Package - 25% OFF" : "Service"}
            </span>
            {isNightBridal && (
              <span className="bg-purple-100 text-purple-700 text-[11px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                <FontAwesomeIcon icon={faMoon} /> Night Bridal - 5 PM - 11 PM
              </span>
            )}
          </div>
        )}

        {/* Details - Phone / Date / Time / Price sirf ek baar */}
        <div className="space-y-3 text-sm bg-[#FAF6F0] p-4 rounded-2xl mt-4">
          <p className="flex items-center gap-2">
            <span className="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faUser} className="text-gray-500" />
            </span>
            <span className="text-gray-500">Customer</span>
            <b className="ml-auto text-right">{booking.customerName}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faPhone} className="text-gray-500" />
            </span>
            <span className="text-gray-500">Phone</span>
            <b className="ml-auto">{booking.phone}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faCalendarDay} className="text-gray-500" />
            </span>
            <span className="text-gray-500">Date</span>
            <b className="ml-auto text-right">{booking.date}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faClock} className="text-gray-500" />
            </span>
            <span className="text-gray-500">Time</span>
            <b className="ml-auto text-right">{formatTime(booking.time)}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="w-9 h-9 bg-white rounded-full flex items-center justify-center shrink-0">
              <FontAwesomeIcon
                icon={faIndianRupeeSign}
                className="text-gray-500"
              />
            </span>
            <span className="text-gray-500">Total Price</span>
            <b className="ml-auto text-[#C9A24B]">₹{booking.price}</b>
          </p>
        </div>

        {/* Services List */}
        <p className="text-[11px] font-bold text-gray-400 mt-4 mb-2">
          SERVICES ({serviceList.length})
        </p>
        <div className="space-y-2">
          {serviceList.map((sv, i) => (
            <div
              key={`${sv.name}-${i}`}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
            >
              <span className="font-semibold">{sv.name}</span>
              {sv.price ? <span className="font-bold">₹{sv.price}</span> : null}
            </div>
          ))}
          {serviceList.length === 0 && (
            <p className="text-sm text-gray-400">No services found.</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-5">
          <a
            href={`tel:${booking.phone}`}
            className="flex-1 bg-black text-white py-3 rounded-full text-center text-sm font-bold"
          >
            <FontAwesomeIcon icon={faPhone} /> Call
          </a>
          <a
            href={`https://wa.me/91${booking.phone}?text=${encodeURIComponent(`Hi ${booking.customerName}, Divya Makeover here - your ${booking.service} booking on ${booking.date} at ${formatTime(booking.time)} is ${s.label}!`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 bg-green-500 text-white py-3 rounded-full text-center text-sm font-bold"
          >
            <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
