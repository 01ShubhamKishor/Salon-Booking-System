import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function EditBookingPage({
  editBooking,
  setEditBooking,
  onSave,
  onBack,
  SERVICES,
}) {
  if (!editBooking) return null;
  return (
    <div className="max-w-md mx-auto mt-6 bg-white rounded-3xl p-6 shadow-xl space-y-3">
      {/* ✅ Profile div jaisa header - Left me Title, Right me X */}
      <div className="flex justify-between gap-2 items-center">
        <h3 className="font-heading text-2xl font-bold">Edit Booking</h3>

        {/* ✅ Back ki jagah X - wahi kaam karega */}
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center shrink-0 cursor-pointer hover:bg-gray-200 active:scale-95 transition"
        >
          <FontAwesomeIcon icon={faXmark} className="text-gray-700 text-sm" />
        </button>
      </div>

      {/* ❌ Upar wala "Back to Dashboard" wala button HATA DIYA */}

      <input
        className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
        value={editBooking.customerName}
        onChange={(e) =>
          setEditBooking({ ...editBooking, customerName: e.target.value })
        }
        placeholder="Naam"
      />
      <input
        className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
        value={editBooking.phone}
        onChange={(e) =>
          setEditBooking({ ...editBooking, phone: e.target.value })
        }
        placeholder="Phone"
      />
      <select
        className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
        value={editBooking.service}
        onChange={(e) => {
          const s = SERVICES.find((x) => x.name === e.target.value);
          setEditBooking({
            ...editBooking,
            service: e.target.value,
            price: s ? s.price : editBooking.price,
          });
        }}
      >
        {SERVICES.map((s) => (
          <option key={s.name}>{s.name}</option>
        ))}
      </select>
      <div className="grid grid-cols-2 gap-3">
        <input
          type="date"
          className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
          value={editBooking.date}
          onChange={(e) =>
            setEditBooking({ ...editBooking, date: e.target.value })
          }
        />
        <input
          type="time"
          className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
          value={editBooking.time}
          onChange={(e) =>
            setEditBooking({ ...editBooking, time: e.target.value })
          }
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
          value={editBooking.price}
          onChange={(e) =>
            setEditBooking({ ...editBooking, price: e.target.value })
          }
        />
        <select
          className="w-full p-3.5 bg-[#FAF6F0] border rounded-xl"
          value={editBooking.status}
          onChange={(e) =>
            setEditBooking({ ...editBooking, status: e.target.value })
          }
        >
          <option>CONFIRMED</option>
          <option>COMPLETED</option>
          <option>CANCELLED</option>
        </select>
      </div>
      <button
        onClick={onSave}
        className="w-full bg-[#141010] text-[#F5D67B] py-3.5 rounded-xl font-bold"
      >
        Save Changes
      </button>
    </div>
  );
}
