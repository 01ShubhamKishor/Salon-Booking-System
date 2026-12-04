import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faTriangleExclamation,
  faXmark,
  faBolt,
  faArrowRight,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { INSTA_URL, WHATSAPP_LINK } from "./constants";

export default function BookingForm({
  form,
  setForm,
  submit,
  loading,
  bookingError,
  setBookingError,
  liveServices,
  todayStr,
}) {
  // ===== MULTI SELECT =====
  const selectedServices = form.services || [];
  const totalPrice =
    selectedServices.length > 0
      ? selectedServices.reduce((sum, x) => sum + Number(x.price || 0), 0)
      : Number(form.price || 0);

  const serviceNames =
    selectedServices.length > 0
      ? selectedServices.map((x) => x.name).join(", ")
      : form.service || "";

  const removeService = (name) => {
    const newServices = selectedServices.filter((x) => x.name !== name);
    const total = newServices.reduce((sum, x) => sum + Number(x.price || 0), 0);
    setForm({
      ...form,
      services: newServices,
      service: newServices.map((x) => x.name).join(", "),
      price: total,
    });
  };

  const addServiceFromDropdown = (serviceName) => {
    if (!serviceName) return;
    if (selectedServices.some((x) => x.name === serviceName)) return;
    const sel = liveServices.find((x) => x.name === serviceName);
    if (!sel) return;
    const newServices = [
      ...selectedServices,
      { name: sel.name, price: sel.price },
    ];
    const total = newServices.reduce((sum, x) => sum + Number(x.price || 0), 0);
    setForm({
      ...form,
      services: newServices,
      service: newServices.map((x) => x.name).join(", "),
      price: total,
    });
    setBookingError("");
  };

  return (
    <form
      id="booking"
      onSubmit={submit}
      className="bg-white mt-8 rounded-3xl md:rounded-[28px] shadow-2xl overflow-hidden grid md:grid-cols-[1fr_1.2fr] scroll-mt-24"
    >
      <div className="bg-[#141010] text-white p-5 md:p-8 flex flex-col justify-center">
        <p className="font-script text-[28px] md:text-3xl text-[#F5D67B]">
          Book your glow,
        </p>
        <h3 className="font-heading text-[26px] md:text-3xl font-bold leading-tight">
          Reserve Your
          <br />
          Luxury Slot.
        </h3>
        <ul className="mt-4 md:mt-5 space-y-2.5 text-[13px] md:text-sm text-white/70">
          <li>✓ No Waiting - Fixed Time Slot</li>
          <li>✓ Expert Beautician</li>
          <li>✓ Pay After Service</li>
          <li>✓ Free Cancellation</li>
          <li>✓ Parlour Time: 11 AM - 5 PM</li>
        </ul>
        <div className="mt-5 flex gap-2 flex-wrap">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5"
          >
            <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
          </a>
          <a
            href={INSTA_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-white/10 px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5"
          >
            <FontAwesomeIcon icon={faInstagram} /> Instagram
          </a>
        </div>
        <p className="mt-5 text-xs text-white/50 flex items-center gap-1.5">
          <FontAwesomeIcon icon={faLocationDot} /> Hazaribag, Jharkhand - 11 AM
          - 5 PM
        </p>
      </div>
      <div className="p-4 md:p-7 space-y-3">
        <h3 className="font-bold flex items-center gap-2">
          <FontAwesomeIcon icon={faCalendarCheck} className="text-[#C9A24B]" />{" "}
          Booking Details
        </h3>
        {bookingError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 relative">
            <button
              type="button"
              onClick={() => setBookingError("")}
              className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-gray-500 shadow-sm"
            >
              <FontAwesomeIcon icon={faXmark} size="xs" />
            </button>
            <div className="flex gap-2.5">
              <div className="w-9 h-9 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                <FontAwesomeIcon
                  icon={faTriangleExclamation}
                  className="text-red-600"
                />
              </div>
              <div className="flex-1">
                <p className="font-bold text-[14px] text-red-800">
                  {bookingError.title}
                </p>
                <p className="text-[12px] text-red-700 leading-relaxed mt-0.5">
                  {bookingError.desc}
                </p>
                {bookingError.tips.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {bookingError.tips.map((t) => (
                      <span
                        key={t}
                        className="bg-white border border-red-200 text-red-700 text-[11px] px-2.5 py-1 rounded-full font-semibold"
                      >
                        💡 {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-2 mt-3">
                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi, I am facing issue with my booking. Number: ${form.phone}, Service: ${serviceNames}, Date: ${form.date}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-green-500 text-white text-[11px] px-3 py-2 rounded-full font-bold flex items-center gap-1"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} /> Chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingError("");
                      setForm({ ...form, date: "", time: "" });
                    }}
                    className="bg-black text-white text-[11px] px-3 py-2 rounded-full font-bold"
                  >
                    Try Another Date
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <input
          className="w-full p-3.5 bg-[#FAF6F0] border border-[#E8DDC8] rounded-xl outline-none focus:border-[#C9A24B] text-sm"
          placeholder="Your Name *"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          required
        />
        <input
          className="w-full p-3.5 bg-[#FAF6F0] border border-[#E8DDC8] rounded-xl outline-none focus:border-[#C9A24B] text-sm"
          placeholder="Phone Number *"
          type="tel"
          maxLength={10}
          value={form.phone}
          onChange={(e) => {
            setForm({ ...form, phone: e.target.value.replace(/\D/g, "") });
            setBookingError("");
          }}
          required
        />

        {/* ===== SELECTED SERVICES - MULTI ===== */}
        <div>
          <label className="text-[11px] font-bold text-gray-400">
            SELECTED SERVICES ({selectedServices.length})
          </label>
          <div className="w-full p-3 bg-[#FAF6F0] border border-[#E8DDC8] rounded-xl min-h-[52px]">
            {selectedServices.length === 0 ? (
              <p className="text-[13px] text-gray-400">
                Upar se ADD dabake service select karo
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedServices.map((s) => (
                  <span
                    key={s.name}
                    className="bg-black text-white text-[12px] px-3 py-1.5 rounded-full font-semibold flex items-center gap-2"
                  >
                    {s.name} - ₹{s.price}
                    <button
                      type="button"
                      onClick={() => removeService(s.name)}
                      className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-[10px]"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <select
            className="w-full mt-2 p-3.5 bg-white border rounded-xl font-semibold text-[13px] md:text-sm"
            value=""
            onChange={(e) => addServiceFromDropdown(e.target.value)}
          >
            <option value="">+ Yaha se bhi Service Add karo</option>
            {liveServices.map((s) => (
              <option
                key={s.id || s.name}
                value={s.name}
                disabled={selectedServices.some((x) => x.name === s.name)}
              >
                {s.name} - ₹{s.price}{" "}
                {selectedServices.some((x) => x.name === s.name)
                  ? "(Added ✓)"
                  : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-bold text-gray-400">
              TOTAL PAY
            </label>
            <input
              className="w-full p-3.5 bg-[#141010] text-[#F5D67B] rounded-xl font-bold"
              value={"₹ " + totalPrice}
              readOnly
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-gray-400">
              DATE *
            </label>
            <input
              type="date"
              min={todayStr}
              className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl text-sm"
              value={form.date}
              onChange={(e) => {
                setForm({ ...form, date: e.target.value });
                setBookingError("");
              }}
              required
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-gray-400">
              TIME * (11 AM - 5 PM)
            </label>
            <input
              type="time"
              min="11:00"
              max="17:00"
              className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl text-sm"
              value={form.time}
              onChange={(e) => {
                setForm({ ...form, time: e.target.value });
                setBookingError("");
              }}
              required
            />
          </div>
        </div>
        <button
          disabled={loading || selectedServices.length === 0}
          className="w-full bg-[#141010] text-[#F5D67B] py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faBolt} />{" "}
          {loading
            ? "Booking in progress..."
            : selectedServices.length === 0
              ? "Pehle Service Select Karo"
              : `Confirm Booking - ${selectedServices.length} Services - ₹${totalPrice}`}{" "}
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
        <p className="text-center text-[11px] text-gray-400">
          Pay at Parlour • Parlour Time 11 AM - 5 PM • We will call you to
          confirm
        </p>
      </div>
    </form>
  );
}
