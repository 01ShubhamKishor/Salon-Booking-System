import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faArrowLeft,
  faClock,
  faCheckCircle,
  faCircleCheck,
  faCircleXmark,
  faCalendarDay,
  faIndianRupeeSign,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";


const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
    icon: faClock,
    msg: "Customer ke confirmation ka wait ho raha hai",
    progress: "w-[25%]",
  },
  CONFIRMED: {
    label: "Confirmed",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
    icon: faCheckCircle,
    msg: "Slot pakka ho gaya hai, customer ko call kar do",
    progress: "w-[60%]",
  },
  COMPLETED: {
    label: "Completed",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    dot: "bg-green-500",
    icon: faCircleCheck,
    msg: "Service complete ho gayi, payment le liya?",
    progress: "w-full",
  },
  CANCELLED: {
    label: "Cancelled",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    dot: "bg-red-500",
    icon: faCircleXmark,
    msg: "Ye booking cancel ho gayi hai",
    progress: "w-[0%]",
  },
  // Purana DONE agar DB me bacha ho toh bhi COMPLETED dikhega
  DONE: {
    label: "Completed",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    dot: "bg-green-500",
    icon: faCircleCheck,
    msg: "Service complete ho gayi",
    progress: "w-full",
  },
};

export default function ViewBookingPage({ booking, onBack }) {
  if (!booking) return null;

  const s = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;

  return (
    <div className="max-w-md mx-auto mt-6 bg-white rounded-3xl p-6 shadow-xl">
      <button
        onClick={onBack}
        className="text-sm font-bold flex items-center gap-1 mb-4 hover:text-[#C9A24B]"
      >
        <FontAwesomeIcon icon={faArrowLeft} /> Back to Dashboard
      </button>

      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-400 tracking-widest font-bold">
            BOOKING #{booking.id}
          </p>
          <h3 className="font-heading text-[26px] font-bold mt-1 leading-tight">
            {booking.customerName}
          </h3>
        </div>
        {/* ✅ Naya Status Badge */}
        <span
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border ${s.bg} ${s.text} ${s.border}`}
        >
          <span className={`w-2 h-2 rounded-full ${s.dot} animate-pulse`} />
          {s.label}
        </span>
      </div>

      {/* ✅ Status Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1.5">
          <span>PENDING</span>
          <span>CONFIRMED</span>
          <span>COMPLETED</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${booking.status === "CANCELLED" ? "bg-red-500 w-full" : "bg-linear-to-r from-[#C9A24B] to-green-500 " + s.progress}`}
          />
        </div>
        <p className="text-[12px] text-gray-500 mt-2 flex items-center gap-1.5">
          <FontAwesomeIcon icon={s.icon} className={s.text} />
          {s.msg}
        </p>
      </div>

      <div className="mt-4 space-y-3 text-sm bg-[#FAF6F0] p-4 rounded-2xl">
        <p className="flex items-center gap-2">
          <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
            📞
          </span>
          <span className="text-gray-500">Phone</span>
          <b className="ml-auto">{booking.phone}</b>
        </p>
        <p className="flex items-center gap-2">
          <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
            💅
          </span>
          <span className="text-gray-500">Service</span>
          <b className="ml-auto text-right">{booking.service}</b>
        </p>
        <p className="flex items-center gap-2">
          <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
            💰
          </span>
          <span className="text-gray-500">Price</span>
          <b className="ml-auto">₹{booking.price}</b>
        </p>
        <p className="flex items-center gap-2">
          <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
            📅
          </span>
          <span className="text-gray-500">Date & Time</span>
          <b className="ml-auto">
            {booking.date} • {booking.time}
          </b>
        </p>
      </div>

      <div className="flex gap-2 mt-4">
        <a
          href={`tel:${booking.phone}`}
          className="flex-1 bg-black text-white py-3 rounded-xl text-center text-sm font-bold"
        >
          <FontAwesomeIcon icon={faPhone} /> Call
        </a>
        <a
          href={`https://wa.me/91${booking.phone}?text=Hi ${booking.customerName}, Divya Makeover se - aapki ${booking.service} booking ${booking.date} ${booking.time} ko confirm hai!`}
          className="flex-1 bg-green-500 text-white py-3 rounded-xl text-center text-sm font-bold"
        >
          <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
