import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

export default function DeleteModal({
  deleteId,
  setDeleteId,
  deleteLoading,
  confirmDelete,
}) {
  if (!deleteId) return null;
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={() => !deleteLoading && setDeleteId(null)}
    >
      <div
        className="bg-white w-full md:max-w-[400px] rounded-t-[24px] md:rounded-[24px] p-5 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto text-2xl">
          <FontAwesomeIcon icon={faTrash} className="text-red-500" />
        </div>
        <h3 className="font-bold text-lg mt-3">Delete this booking?</h3>
        <p className="text-[13px] text-gray-400 mt-1">
          This booking will be permanently removed. This action cannot be
          undone.
        </p>
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setDeleteId(null)}
            disabled={deleteLoading}
            className="flex-1 bg-gray-100 py-3 rounded-xl font-bold text-sm disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={confirmDelete}
            disabled={deleteLoading}
            className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold text-sm disabled:opacity-50 active:scale-95 transition"
          >
            {deleteLoading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
