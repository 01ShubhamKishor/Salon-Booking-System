import { useEffect, useState } from "react";
import { bookingApi } from "../api/bookingApi";

export default function GallaryTab() {
  const [photos, setPhotos] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [deletePhoto, setDeletePhoto] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadPhotos = async () => {
    try {
      const res = await bookingApi.getGallery();
      setPhotos(res.data || []);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  // Popup open ho toh background scroll band
  useEffect(() => {
    if (showAddPopup) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showAddPopup]);

  const onSelect = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const closePopup = () => {
    setShowAddPopup(false);
    setFile(null);
    setPreview("");
    const input = document.getElementById("gallery-file-input");
    if (input) input.value = "";
  };

  const onUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const upRes = await bookingApi.uploadImage(file);
      const url =
        upRes.data.imgUrl ||
        upRes.data.image ||
        upRes.data.imageUrl ||
        upRes.data.url ||
        upRes.data.secure_url ||
        upRes.data?.data?.url;
      if (!url) {
        setLoading(false);
        return;
      }
      await bookingApi.createGallery({ url: url, active: true });
      closePopup();
      await loadPhotos();
    } catch (err) {
      console.log("Upload Error:", err);
    }
    setLoading(false);
  };

  const onToggle = async (p) => {
    try {
      await bookingApi.toggleGallery(p.id);
      setPhotos((prev) =>
        prev.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)),
      );
    } catch (e) {
      console.log("Toggle Error:", e.response?.status, e.response?.data);
    }
  };

  const onDeleteClick = (p) => {
    setDeletePhoto(p);
  };

  const onConfirmDelete = async () => {
    if (!deletePhoto) return;
    setDeleting(true);
    try {
      await bookingApi.deleteGallery(deletePhoto.id);
      setDeletePhoto(null);
      await loadPhotos();
    } catch {
      console.log("Delete Failed!");
    }
    setDeleting(false);
  };

  const activeCount = photos.filter((p) => p.active).length;
  const inactiveCount = photos.length - activeCount;

  const filtered = photos.filter((p) => {
    if (filter === "ACTIVE" && !p.active) return false;
    if (filter === "INACTIVE" && p.active) return false;
    return true;
  });

  return (
    <div className="mt-2 space-y-4">
      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <div className="bg-white p-3 md:p-4 rounded-2xl shadow-sm text-center">
          <p className="text-[11px] text-gray-400 font-bold">TOTAL</p>
          <p className="text-xl md:text-2xl font-bold">{photos.length}</p>
        </div>
        <div className="bg-green-50 p-3 md:p-4 rounded-2xl shadow-sm text-center border border-green-100">
          <p className="text-[11px] text-green-600 font-bold">ACTIVE</p>
          <p className="text-xl md:text-2xl font-bold text-green-700">
            {activeCount}
          </p>
        </div>
        <div className="bg-gray-100 p-3 md:p-4 rounded-2xl shadow-sm text-center">
          <p className="text-[11px] text-gray-500 font-bold">HIDDEN</p>
          <p className="text-xl md:text-2xl font-bold text-gray-600">
            {inactiveCount}
          </p>
        </div>
      </div>

      {/* Filter + Add Photo - ❌ Search by URL HATA DIYA */}
      <div className="bg-white p-3 rounded-2xl shadow-sm flex flex-col md:flex-row gap-2">
        <div className="flex gap-1.5 flex-1">
          {["ALL", "ACTIVE", "INACTIVE"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 rounded-full text-[12px] font-bold ${
                filter === f
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {f === "ALL"
                ? `All (${photos.length})`
                : f === "ACTIVE"
                  ? `Active (${activeCount})`
                  : `Hidden (${inactiveCount})`}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAddPopup(true)}
          className="bg-black text-[#F5D67B] px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap active:scale-95 transition"
        >
          + Add Photo
        </button>
      </div>

      <h3 className="font-bold">All Photos ({filtered.length})</h3>
      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl py-10 text-center text-gray-400 text-sm">
          {photos.length === 0 ? "No photos yet." : "No photos in this filter."}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 ${
              p.active ? "border-green-200" : "border-gray-200 opacity-70"
            }`}
          >
            <div className="relative">
              <img
                src={p.url}
                className="w-full h-[140px] md:h-[180px] object-cover"
                loading="lazy"
              />
              <span
                className={`absolute top-2 left-2 text-[10px] px-2 py-1 rounded-full font-bold ${
                  p.active
                    ? "bg-green-500 text-white"
                    : "bg-black/70 text-white"
                }`}
              >
                {p.active ? "● ACTIVE" : "○ HIDDEN"}
              </span>
            </div>

            <div className="p-2 space-y-1.5">
              <button
                onClick={() => onToggle(p)}
                className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                  p.active
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <span
                  className={`w-8 h-4 rounded-full relative ${
                    p.active ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow ${
                      p.active ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </span>
                {p.active ? "ACTIVE" : "HIDDEN"}
              </button>

              <div className="flex gap-1.5">
                <button
                  onClick={() => window.open(p.url, "_blank")}
                  className="flex-1 bg-blue-50 text-blue-700 py-2 rounded-lg text-xs font-bold"
                >
                  View Full Photo
                </button>
                <button
                  onClick={() => onDeleteClick(p)}
                  className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-xs font-bold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD PHOTO POPUP */}
      {showAddPopup && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={closePopup}
        >
          <div
            className="bg-white w-full md:max-w-[480px] rounded-t-[24px] md:rounded-[24px] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-lg leading-none">
                  Add New Photo
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">
                  New photo will be ACTIVE by default.
                </p>
              </div>
              <button
                onClick={closePopup}
                className="bg-gray-100 w-8 h-8 rounded-full font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <label
              htmlFor="gallery-file-input"
              className="block w-full p-4 bg-[#FAF6F0] rounded-2xl text-center cursor-pointer border-2 border-dashed border-[#E8DDD0]"
            >
              <p className="text-3xl">📸</p>
              <p className="font-bold text-sm mt-1">
                {file ? file.name : "Select Photo"}
              </p>
              <p className="text-[11px] text-gray-400">
                Click to choose a photo from gallery
              </p>
            </label>
            <input
              id="gallery-file-input"
              type="file"
              accept="image/*"
              onChange={onSelect}
              className="hidden"
            />

            {/* ✅ Preview + Loader */}
            <div className="relative mt-3">
              {preview ? (
                <img
                  src={preview}
                  className="w-full h-[240px] object-cover rounded-2xl"
                />
              ) : (
                <div className="w-full h-[140px] bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 text-sm">
                  Preview will appear here
                </div>
              )}

              {/* ✅ LOADER - Jab tak photo upload ho rahi hai */}
              {loading && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] rounded-2xl flex flex-col items-center justify-center gap-2 z-10">
                  <div className="w-10 h-10 border-[3px] border-gray-200 border-t-black rounded-full animate-spin" />
                  <p className="text-sm font-bold">Uploading...</p>
                  <p className="text-[11px] text-gray-400">Please wait</p>
                </div>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={closePopup}
                className="flex-1 bg-gray-100 py-3 rounded-xl font-bold text-sm"
              >
                Cancel
              </button>
              <button
                onClick={onUpload}
                disabled={loading || !file}
                className="flex-[2] bg-black text-[#F5D67B] py-3 rounded-xl font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#F5D67B]/30 border-t-[#F5D67B] rounded-full animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "+ Add to Gallery"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM POPUP */}
      {deletePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={() => !deleting && setDeletePhoto(null)}
        >
          <div
            className="bg-white w-full md:max-w-100 rounded-t-3xl md:rounded-3xl p-5 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto text-2xl">
              🗑️
            </div>

            <h3 className="font-bold text-lg mt-3">Delete this photo?</h3>
            <p className="text-[13px] text-gray-400 mt-1">
              This photo will be permanently removed from gallery.
            </p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setDeletePhoto(null)}
                disabled={deleting}
                className="flex-1 bg-gray-100 py-3 rounded-xl font-bold text-sm disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={onConfirmDelete}
                disabled={deleting}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold text-sm disabled:opacity-50 active:scale-95 transition"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
