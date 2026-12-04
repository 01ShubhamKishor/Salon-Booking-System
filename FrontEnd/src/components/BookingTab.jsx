import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faSearch,
  faTrash,
  faCheck,
  faEye,
  faPen,
  faCircleCheck,
  faBan,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

const STATUS = {
  PENDING: {
    label: "Pending",
    cls: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
  },
  CONFIRMED: {
    label: "Confirmed",
    cls: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
  },
  COMPLETED: {
    label: "Completed",
    cls: "bg-green-100 text-green-700",
    dot: "bg-green-500",
  },
  DONE: {
    label: "Completed",
    cls: "bg-green-100 text-green-700",
    dot: "bg-green-500",
  },
  CANCELLED: {
    label: "Cancelled",
    cls: "bg-red-100 text-red-700",
    dot: "bg-red-500",
  },
};

export default function BookingTab({
  search,
  setSearch,
  filter,
  setFilter,
  onLoad,
  onView,
  onEdit,
  onChangeStatus,
  onDelete,
  filtered,
}) {
  const [changingId, setChangingId] = useState(null);
  const handleStatus = async (id, status) => {
    if (changingId) return;
    setChangingId(id);
    await onChangeStatus(id, status);
    setChangingId(null);
  };
  return (
    <>
      <div className="flex gap-2 mt-2 flex-wrap">
        <div className="flex-1 min-w-[200px] bg-white flex items-center gap-2 px-3 rounded-xl shadow-sm">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
          <input
            className="w-full py-3 outline-none bg-transparent text-sm"
            placeholder="Name / Phone / Service se dhoondo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="bg-white px-3 rounded-xl shadow-sm outline-none text-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option>PENDING</option>
          <option>CONFIRMED</option>
          <option>COMPLETED</option>
          <option>CANCELLED</option>
        </select>
        <button
          onClick={onLoad}
          className="bg-black text-white px-5 rounded-xl text-sm"
        >
          ↻ Refresh
        </button>
      </div>
      <div className="space-y-3 mt-4">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl py-12 text-center">
            <p className="text-3xl">😔</p>
            <p className="text-gray-400 text-sm mt-2">Koi booking nahi mili.</p>
          </div>
        )}
        {filtered.map((b) => {
          const s = STATUS[b.status] || STATUS.PENDING;
          const isChanging = changingId === b.id;
          return (
            <div key={b.id} className="bg-white p-4 rounded-2xl shadow-sm">
              <div className="flex justify-between gap-2">
                <b className="text-sm md:text-base truncate">
                  {b.customerName}
                </b>
                <span
                  className={`text-[10px] px-3 py-1 rounded-full font-bold flex items-center gap-1.5 ${s.cls}`}
                >
                  <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                  {s.label}
                </span>
              </div>
              <p className="text-[13px] text-gray-500 mt-1.5 flex flex-wrap gap-x-2">
                <span>
                  <FontAwesomeIcon icon={faPhone} /> {b.phone}
                </span>
                <span>• {b.service}</span>
                <span>• ₹{b.price}</span>
                <span>
                  • {b.date} {b.time}
                </span>
              </p>
              <div className="flex gap-1.5 mt-3 flex-wrap items-center">
                <button
                  onClick={() => onView(b.id)}
                  className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold"
                >
                  <FontAwesomeIcon icon={faEye} /> View
                </button>
                <button
                  onClick={() => onEdit(b)}
                  className="bg-purple-100 text-purple-700 px-3 py-2 rounded-full text-xs font-bold"
                >
                  <FontAwesomeIcon icon={faPen} /> Edit
                </button>
                {b.status === "PENDING" && (
                  <>
                    <button
                      disabled={isChanging}
                      onClick={() => handleStatus(b.id, "CONFIRMED")}
                      className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold"
                    >
                      <FontAwesomeIcon icon={faCheck} /> Confirm
                    </button>
                    <button
                      onClick={() => {
                        if (confirm("Cancel kar du?"))
                          handleStatus(b.id, "CANCELLED");
                      }}
                      className="bg-red-100 text-red-700 px-3 py-2 rounded-full text-xs font-bold"
                    >
                      <FontAwesomeIcon icon={faBan} /> Cancel
                    </button>
                  </>
                )}
                {b.status === "CONFIRMED" && (
                  <>
                    <button
                      disabled={isChanging}
                      onClick={() => handleStatus(b.id, "COMPLETED")}
                      className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold"
                    >
                      <FontAwesomeIcon icon={faCircleCheck} /> Mark Completed
                    </button>
                    <button
                      onClick={() => {
                        if (confirm("Cancel kar du?"))
                          handleStatus(b.id, "CANCELLED");
                      }}
                      className="bg-red-100 text-red-700 px-3 py-2 rounded-full text-xs font-bold"
                    >
                      <FontAwesomeIcon icon={faBan} /> Cancel
                    </button>
                  </>
                )}
                {(b.status === "COMPLETED" || b.status === "DONE") && (
                  <span className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-xs font-bold">
                    ✅ Service Complete
                  </span>
                )}
                {b.status === "CANCELLED" && (
                  <button
                    onClick={() => handleStatus(b.id, "PENDING")}
                    className="bg-amber-100 text-amber-700 px-3 py-2 rounded-full text-xs font-bold"
                  >
                    <FontAwesomeIcon icon={faRotateRight} /> Re-Open
                  </button>
                )}
                <button
                  onClick={() => onDelete(b.id)}
                  className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold ml-auto"
                >
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
