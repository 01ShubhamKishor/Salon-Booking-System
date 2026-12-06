import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faTriangleExclamation,
  faXmark,
  faBolt,
  faArrowRight,
  faLocationDot,
  faCircleCheck,
  faPhone,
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
  categories = [],
  todayStr,
  bookingSuccess,
  setBookingSuccess,
}) {
  const selectedServices = form.services || [];
  const isPackage = form.isBridalPackage || false;
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Booking success aate hi sirf beech wala popup dikhao
  useEffect(() => {
    if (bookingSuccess) {
      setShowPopup(true);
    }
  }, [bookingSuccess]);

  const successData =
    bookingSuccess && typeof bookingSuccess === "object"
      ? bookingSuccess
      : {
          name: form.customerName,
          phone: form.phone,
          service: form.service,
          date: form.date,
          time: form.time,
          price: form.price,
        };

  const hasBridalService = selectedServices.some((x) =>
    String(x.name || "")
      .toLowerCase()
      .includes("bridal"),
  );
  const isBridal = isPackage || hasBridalService;

  const normalTotal =
    selectedServices.length > 0
      ? selectedServices.reduce((sum, x) => sum + Number(x.price || 0), 0)
      : Number(form.price || 0);
  const totalPrice = isPackage ? Math.round(normalTotal * 0.75) : normalTotal;

  const serviceNames =
    selectedServices.length > 0
      ? selectedServices.map((x) => x.name).join(", ")
      : form.service || "";

  useEffect(() => {
    const applyBridal = (payload) => {
      if (!payload) return;
      setForm((prev) => ({
        ...prev,
        services: payload.services,
        service: payload.service,
        price: payload.price,
        isBridalPackage: true,
        packageCategory: payload.packageCategory,
      }));
      setBookingError("");
    };
    const saved = localStorage.getItem("bridal_package");
    if (saved) {
      try {
        applyBridal(JSON.parse(saved));
        localStorage.removeItem("bridal_package");
      } catch {}
    }
    const handler = (e) => applyBridal(e.detail);
    window.addEventListener("book-bridal", handler);
    return () => window.removeEventListener("book-bridal", handler);
  }, []);

  useEffect(() => {
    if (isBridal && form.time && form.time >= "10:00" && form.time <= "23:00") {
      setBookingError("");
    }
  }, [isBridal]);

  const removeService = (name) => {
    const newServices = selectedServices.filter((x) => x.name !== name);
    const total = newServices.reduce((sum, x) => sum + Number(x.price || 0), 0);
    setForm({
      ...form,
      services: newServices,
      service: newServices.map((x) => x.name).join(", "),
      price: total,
      isBridalPackage: false,
      packageCategory: "",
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
      isBridalPackage: false,
      packageCategory: "",
    });
    setBookingError("");
  };

  const removePackage = () => {
    setForm({
      ...form,
      services: [],
      service: "",
      price: 0,
      isBridalPackage: false,
      packageCategory: "",
    });
  };

  const handleTimeChange = (value) => {
    if (!value) {
      setForm({ ...form, time: "" });
      setBookingError("");
      return;
    }
    setForm({ ...form, time: value });
    if (isBridal) {
      if (value < "10:00" || value > "23:00") {
        setBookingError({
          title: "Bridal Time 10 AM - 11 PM Hai",
          desc: `Aapne ${value} select kiya hai. Bridal booking 10 AM se 11 PM tak hoti hai.`,
          tips: ["10 AM - 11 PM", "Bridal Booking"],
        });
      } else setBookingError("");
      return;
    }
    if (value < "10:00" || value > "17:00") {
      setBookingError({
        title: "Parlour Time 10 AM - 5 PM Hai",
        desc: `Aapne ${value} select kiya hai, jo parlour time se bahar hai. Is time pe sirf Bridal Booking hoti hai. Agar aapki Bridal Booking hai tabhi book kare, warna 10 AM - 5 PM ke beech ka time select kare.`,
        tips: ["10 AM - 5 PM", "Bridal Booking Only"],
      });
    } else setBookingError("");
  };

  const closeSuccess = () => {
    setShowPopup(false);
    if (setBookingSuccess) setBookingSuccess(null);
  };

  return (
    <>
      {/* ✅ SIRF BEECH WALA POPUP - Upar wala toast hata diya */}
      {showPopup && (
        <div className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] w-full max-w-[380px] p-6 text-center shadow-2xl relative">
            <button
              onClick={closeSuccess}
              className="absolute top-3 right-3 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <FontAwesomeIcon icon={faXmark} className="text-gray-500" />
            </button>
            <div className="w-[72px] h-[72px] mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-[38px] text-green-600"
              />
            </div>
            <h3 className="text-[22px] font-bold mt-4">
              Booking Confirmed! 🎉
            </h3>
            <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">
              Hi <b className="text-black">{successData.name}</b>, your booking
              has been received.
              <br />
              We will call you on{" "}
              <b className="text-black">{successData.phone}</b> to confirm your
              slot.
            </p>
            <div className="bg-[#FAF6F0] rounded-xl p-3 mt-4 text-left space-y-1.5">
              <p className="text-[12px]">
                <span className="text-gray-500">Services:</span>{" "}
                <b>{successData.service}</b>
              </p>
              <p className="text-[12px]">
                <span className="text-gray-500">Date:</span>{" "}
                <b>{successData.date}</b> • <b>{successData.time}</b>
              </p>
              <p className="text-[12px]">
                <span className="text-gray-500">Total:</span>{" "}
                <b className="text-green-600">
                  ₹{successData.price} - Pay at Parlour
                </b>
              </p>
            </div>
            <div className="flex gap-2 mt-4">
              <a
                href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi, my booking is confirmed. Name: ${successData.name}, Service: ${successData.service}, Date: ${successData.date}, Time: ${successData.time}`)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-green-500 text-white py-3 rounded-full text-[13px] font-bold flex items-center justify-center gap-1.5"
              >
                <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp Us
              </a>
              <button
                onClick={closeSuccess}
                className="flex-1 bg-black text-white py-3 rounded-full text-[13px] font-bold"
              >
                Done
              </button>
            </div>
            <p className="text-[11px] text-gray-400 mt-3 flex items-center justify-center gap-1">
              <FontAwesomeIcon icon={faPhone} /> Call us if you need any help
            </p>
          </div>
        </div>
      )}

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
            <li>✓ Parlour Time: 10 AM - 5 PM</li>
            <li>👰 Bridal Time: 10 AM - 11 PM</li>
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
            <FontAwesomeIcon icon={faLocationDot} /> Hazaribag, Jharkhand - 10
            AM - 5 PM
          </p>
        </div>
        <div className="p-4 md:p-7 space-y-3">
          <h3 className="font-bold flex items-center gap-2">
            <FontAwesomeIcon
              icon={faCalendarCheck}
              className="text-[#C9A24B]"
            />{" "}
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
                  {bookingError.tips && bookingError.tips.length > 0 && (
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
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi, I want Bridal Booking. Number: ${form.phone}, Service: ${serviceNames}, Date: ${form.date}, Time: ${form.time}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-500 text-white text-[11px] px-3 py-2 rounded-full font-bold flex items-center gap-1"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} /> Bridal Hai -
                      WhatsApp Kare
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingError("");
                        setForm({ ...form, time: "" });
                      }}
                      className="bg-black text-white text-[11px] px-3 py-2 rounded-full font-bold"
                    >
                      10 AM - 5 PM Select Kare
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
          {isPackage && (
            <div className="bg-[#FFF8E6] border border-[#C9A24B] rounded-xl p-3 flex items-center justify-between">
              <p className="text-[13px] font-bold text-[#8a6d1a]">
                {form.packageCategory === "Bridal Premium" ? "👑" : "👰"}{" "}
                {form.packageCategory} Package Applied - 25% OFF
              </p>
              <button
                type="button"
                onClick={removePackage}
                className="text-[11px] bg-black text-white px-3 py-1.5 rounded-full font-bold"
              >
                Remove
              </button>
            </div>
          )}
          {hasBridalService && !isPackage && (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-3">
              <p className="text-[13px] font-bold text-purple-800">
                👰 Bridal Service Selected - Raat 11 PM tak book kar sakte hai,
                popup nahi aayega
              </p>
            </div>
          )}
          <div>
            <label className="text-[11px] font-bold text-gray-400">
              SELECTED SERVICES ({selectedServices.length})
            </label>
            <div className="w-full p-3 bg-[#FAF6F0] border border-[#E8DDC8] rounded-xl min-h-[52px]">
              {selectedServices.length === 0 ? (
                <p className="text-[13px] text-gray-400">
                  Press ADD above to select a service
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
              <option value="">+ Add Service From Here</option>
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
                TOTAL PAY{" "}
                {isPackage && (
                  <span className="text-green-600">(25% OFF APPLIED)</span>
                )}
              </label>
              <input
                className="w-full p-3.5 bg-[#141010] text-[#F5D67B] rounded-xl font-bold"
                value={
                  isPackage
                    ? `₹ ${totalPrice}  (₹${normalTotal} - 25%)`
                    : "₹ " + totalPrice
                }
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
                TIME *{" "}
                {isBridal ? "(10 AM - 11 PM - Bridal)" : "(10 AM - 5 PM)"}
              </label>
              <input
                type="time"
                step="1800"
                min="10:00"
                max={isBridal ? "23:00" : "17:00"}
                className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl text-sm"
                value={form.time}
                onChange={(e) => handleTimeChange(e.target.value)}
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
                ? "Select a Service First"
                : `Confirm Booking - ${selectedServices.length} Services - ₹${totalPrice}`}{" "}
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
          <p className="text-center text-[11px] text-gray-400">
            Pay at Parlour • Parlour Time 10 AM - 5 PM • Bridal Time 10 AM - 11
            PM • We will call you to confirm
          </p>
        </div>
      </form>
    </>
  );
}
