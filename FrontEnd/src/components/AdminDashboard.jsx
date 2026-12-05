import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faCalendarDay,
  faHourglassHalf,
  faWallet,
  faScissors,
  faImage,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import BookingTab from "./BookingTab";
import ServicesTab from "./ServiceTab";
import GalleryTab from "./GallaryTab";
import CategoryTab from "./CategoryTab";

export default function AdminDashboard(props) {
  const { bookings, todayBookings, earning } = props;
  const [tab, setTab] = useState("bookings");

  return (
    <div className="pb-24 md:pb-8">
      {/* TOP CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <div className="bg-[#141010] text-white p-4 rounded-2xl">
          <FontAwesomeIcon icon={faUsers} className="text-[#F5D67B]" />
          <b className="text-2xl block mt-1">{bookings.length}</b>
          <span className="text-[11px] text-white/60">Total Bookings</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm">
          <FontAwesomeIcon icon={faCalendarDay} className="text-blue-500" />
          <b className="text-2xl block mt-1">{todayBookings.length}</b>
          <span className="text-[11px] text-gray-400">Aaj Ki Booking</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm">
          <FontAwesomeIcon icon={faHourglassHalf} className="text-amber-500" />
          <b className="text-2xl block mt-1">
            {bookings.filter((b) => b.status === "PENDING").length}
          </b>
          <span className="text-[11px] text-gray-400">Pending</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm col-span-2 md:col-span-1">
          <FontAwesomeIcon icon={faWallet} className="text-green-600" />
          <b className="text-2xl block mt-1">₹{earning}</b>
          {/* ✅ Total Earning -> Today Earning */}
          <span className="text-[11px] text-gray-400">Today Earning</span>
        </div>
      </div>

      {/* TABS - ✅ ORDER: Bookings -> Category -> Services -> Gallery */}
      <div className="sticky top-0 z-20 bg-[#FAF6F0] py-3 mt-4">
        <div className="flex bg-white p-1.5 rounded-full shadow-sm max-w-xl mx-auto overflow-x-auto">
          <button
            onClick={() => setTab("bookings")}
            className={`flex-1 py-2.5 px-3 rounded-full text-xs md:text-sm font-bold whitespace-nowrap ${tab === "bookings" ? "bg-black text-[#F5D67B]" : "text-gray-600"}`}
          >
            Bookings
          </button>
          <button
            onClick={() => setTab("category")}
            className={`flex-1 py-2.5 px-3 rounded-full text-xs md:text-sm font-bold whitespace-nowrap ${tab === "category" ? "bg-black text-[#F5D67B]" : "text-gray-600"}`}
          >
            Category
          </button>
          <button
            onClick={() => setTab("services")}
            className={`flex-1 py-2.5 px-3 rounded-full text-xs md:text-sm font-bold whitespace-nowrap ${tab === "services" ? "bg-black text-[#F5D67B]" : "text-gray-600"}`}
          >
            Services
          </button>
          <button
            onClick={() => setTab("gallery")}
            className={`flex-1 py-2.5 px-3 rounded-full text-xs md:text-sm font-bold whitespace-nowrap ${tab === "gallery" ? "bg-black text-[#F5D67B]" : "text-gray-600"}`}
          >
            Gallery
          </button>
        </div>
      </div>

      {tab === "bookings" && <BookingTab {...props} />}
      {tab === "category" && <CategoryTab />}
      {tab === "services" && <ServicesTab />}
      {tab === "gallery" && <GalleryTab />}

      {/* BOTTOM MOBILE NAV - ✅ ORDER: Bookings -> Category -> Services -> Gallery */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t flex z-30">
        <button
          onClick={() => setTab("bookings")}
          className={`flex-1 py-3 text-[11px] font-bold flex flex-col items-center ${tab === "bookings" ? "text-black" : "text-gray-400"}`}
        >
          <FontAwesomeIcon icon={faCalendarDay} />
          Bookings
        </button>
        <button
          onClick={() => setTab("category")}
          className={`flex-1 py-3 text-[11px] font-bold flex flex-col items-center ${tab === "category" ? "text-black" : "text-gray-400"}`}
        >
          <FontAwesomeIcon icon={faLayerGroup} />
          Category
        </button>
        <button
          onClick={() => setTab("services")}
          className={`flex-1 py-3 text-[11px] font-bold flex flex-col items-center ${tab === "services" ? "text-black" : "text-gray-400"}`}
        >
          <FontAwesomeIcon icon={faScissors} />
          Services
        </button>
        <button
          onClick={() => setTab("gallery")}
          className={`flex-1 py-3 text-[11px] font-bold flex flex-col items-center ${tab === "gallery" ? "text-black" : "text-gray-400"}`}
        >
          <FontAwesomeIcon icon={faImage} />
          Gallery
        </button>
      </div>
    </div>
  );
}
