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
  faXmark,
  faTriangleExclamation,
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
  const [confirmBox, setConfirmBox] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const getKey = (b, idx) => `${b.id}-${b.phone}-${b.date}-${b.time}-${idx}`;
  const firstKey = filtered.length > 0 ? getKey(filtered[0], 0) : null;
  const activeId = selectedId ?? firstKey;

  const handleStatus = async (id, status) => {
    if (changingId) return;
    setChangingId(id);
    await onChangeStatus(id, status);
    setChangingId(null);
  };

  const handleConfirmYes = async () => {
    if (!confirmBox) return;
    const { type, id } = confirmBox;
    setConfirmBox(null);
    if (type === "cancel") await handleStatus(id, "CANCELLED");
    else if (type === "delete") onDelete(id);
  };

  const isBridalBooking = (b) => {
    if (b.isBridalPackage) return true;
    if (
      b.packageCategory &&
      String(b.packageCategory).toLowerCase().includes("bridal")
    )
      return true;
    if (b.service && String(b.service).toLowerCase().includes("bridal"))
      return true;
    if (b.services && Array.isArray(b.services)) {
      if (
        b.services.some((x) =>
          String(x.name || x || "")
            .toLowerCase()
            .includes("bridal"),
        )
      )
        return true;
    }
    return false;
  };

  return (
    <>
      <div className="flex gap-2 mt-2 flex-wrap">
        <div className="flex-1 min-w-50 bg-white flex items-center gap-2 px-3 rounded-xl shadow-sm">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
          <input
            className="w-full py-3 outline-none bg-transparent text-sm"
            placeholder="Search by Name / Phone / Service..."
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
          type="button"
          onClick={onLoad}
          className="bg-black text-white px-5 rounded-xl text-sm cursor-pointer"
        >
          ↻ Refresh
        </button>
      </div>

      <div className="space-y-3 mt-4 relative z-0">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl py-12 text-center">
            <p className="text-3xl">😔</p>
            <p className="text-gray-400 text-sm mt-2">No bookings found.</p>
          </div>
        )}
        {filtered.map((b, idx) => {
          const s = STATUS[b.status] || STATUS.PENDING;
          const isChanging = changingId === b.id;
          const isBridal = isBridalBooking(b);
          const isNightBridal =
            isBridal && b.time && b.time > "17:00" && b.time <= "23:00";
          const cardKey = getKey(b, idx);
          const isSelected = activeId === cardKey;

          return (
            <div
              key={cardKey}
              onClick={() => setSelectedId(cardKey)}
              className={`relative z-1 pointer-events-auto select-none cursor-pointer p-4 rounded-2xl transition-all duration-200 bg-white! opacity-100! shadow-md border ${
                isSelected
                  ? "border-[#C9A24B]! border-2 shadow-lg scale-[1.01]"
                  : "border-gray-300"
              }`}
            >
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
              {isBridal && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="bg-[#FFF8E6] border border-[#C9A24B] text-[#8a6d1a] text-[11px] px-2.5 py-1 rounded-full font-bold">
                    👰 {b.packageCategory || "Bridal"}{" "}
                    {b.isBridalPackage ? "Package - 25% OFF" : "Service"}
                  </span>
                  {isNightBridal && (
                    <span className="bg-purple-100 text-purple-700 text-[11px] px-2.5 py-1 rounded-full font-bold">
                      🌙 Night Bridal - 5 PM - 11 PM
                    </span>
                  )}
                </div>
              )}

              <div className="text-[13px] text-gray-500 mt-1.5">
                <p className="flex flex-wrap gap-x-2">
                  <span>
                    <FontAwesomeIcon icon={faPhone} /> {b.phone}
                  </span>
                  <span>• {b.service}</span>
                  <span>• ₹{b.price}</span>
                </p>
                <p className="mt-1">
                  <span className="text-gray-700 font-bold">Date:</span>{" "}
                  {b.date} {isNightBridal ? "(Bridal Night)" : ""}
                </p>
                <p className="mt-0.5">
                  <span className="text-gray-700 font-bold">Time:</span>{" "}
                  {b.time}
                </p>
              </div>

              <div className="flex gap-1.5 mt-3 flex-wrap items-center relative z-10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(cardKey);
                    // ✅ Yahi line View kholegi - pura object bhej raha hai
                    if (onView) onView(b);
                  }}
                  className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto"
                >
                  <FontAwesomeIcon icon={faEye} /> View
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(cardKey);
                    onEdit(b);
                  }}
                  style={{ backgroundColor: "oklch(40.1% 0.17 325.612)" }}
                  className="text-white px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto"
                >
                  <FontAwesomeIcon icon={faPen} /> Edit
                </button>
                {b.status === "PENDING" && (
                  <>
                    <button
                      type="button"
                      disabled={isChanging}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(cardKey);
                        handleStatus(b.id, "CONFIRMED");
                      }}
                      className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faCheck} /> Confirm
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(cardKey);
                        setConfirmBox({
                          type: "cancel",
                          id: b.id,
                          name: b.customerName,
                        });
                      }}
                      className="bg-red-100 text-red-700 px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto"
                    >
                      <FontAwesomeIcon icon={faBan} /> Cancel
                    </button>
                  </>
                )}
                {b.status === "CONFIRMED" && (
                  <>
                    <button
                      type="button"
                      disabled={isChanging}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(cardKey);
                        handleStatus(b.id, "COMPLETED");
                      }}
                      className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faCircleCheck} /> Mark Completed
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(cardKey);
                        setConfirmBox({
                          type: "cancel",
                          id: b.id,
                          name: b.customerName,
                        });
                      }}
                      className="bg-red-100 text-red-700 px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto"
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
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(cardKey);
                      handleStatus(b.id, "PENDING");
                    }}
                    className="bg-amber-100 text-amber-700 px-3 py-2 rounded-full text-xs font-bold cursor-pointer pointer-events-auto"
                  >
                    <FontAwesomeIcon icon={faRotateRight} /> Re-Open
                  </button>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(cardKey);
                    setConfirmBox({
                      type: "delete",
                      id: b.id,
                      name: b.customerName,
                    });
                  }}
                  className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold ml-auto cursor-pointer pointer-events-auto"
                >
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {confirmBox && (
        <div
          className="fixed inset-0 z-9999 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setConfirmBox(null)}
        >
          <div
            className="bg-white w-full max-w-90 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141010] px-5 py-4 flex items-center justify-between">
              <p className="text-white font-bold text-[15px]">
                {confirmBox.type === "cancel"
                  ? "Cancel Booking?"
                  : "Delete Booking?"}
              </p>
              <button
                type="button"
                onClick={() => setConfirmBox(null)}
                className="w-7 h-7 bg-white/15 rounded-full text-white flex items-center justify-center cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} size="xs" />
              </button>
            </div>
            <div className="p-5 text-center">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <FontAwesomeIcon
                  icon={faTriangleExclamation}
                  className="text-red-600 text-xl"
                />
              </div>
              <p className="font-bold mt-3 text-[15px]">
                {confirmBox.type === "cancel" ? "Cancel" : "Delete"} booking of{" "}
                {confirmBox.name}?
              </p>
              <p className="text-[12px] text-gray-500 mt-1 leading-relaxed">
                {confirmBox.type === "cancel"
                  ? "This booking will be marked as Cancelled. You can Re-Open it later."
                  : "This booking will be permanently deleted. This cannot be undone."}
              </p>
              <div className="flex gap-2 mt-5">
                <button
                  type="button"
                  onClick={() => setConfirmBox(null)}
                  className="flex-1 bg-gray-100 py-3 rounded-full font-bold text-sm cursor-pointer"
                >
                  No, Go Back
                </button>
                <button
                  type="button"
                  onClick={handleConfirmYes}
                  className="flex-1 bg-red-600 text-white py-3 rounded-full font-bold text-sm cursor-pointer"
                >
                  Yes, {confirmBox.type === "cancel" ? "Cancel" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
