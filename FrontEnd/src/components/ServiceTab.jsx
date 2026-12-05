import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faXmark,
  faClock,
  faFire,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { bookingApi } from "../api/bookingApi";

export default function ServicesTab() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sForm, setSForm] = useState({
    name: "",
    price: "",
    oldPrice: "",
    time: "",
    tag: "",
    image: "",
    active: true,
    categoryId: "",
    categoryName: "",
  });
  const [sFile, setSFile] = useState(null);
  const [sPreview, setSPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [sSearch, setSSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [deleteService, setDeleteService] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    try {
      const r = await bookingApi.getAllServicesAdmin();
      console.log("LOADED SERVICES:", r.data);
      setServices(r.data || []);
    } catch (e) {
      console.log("Service load error:", e);
    }
  };

  const loadCategories = async () => {
    try {
      const r = await bookingApi.getCategories();
      setCategories(r.data || []);
    } catch (e) {
      console.log("Category load error:", e);
    }
  };

  useEffect(() => {
    load();
    loadCategories();
  }, []);

  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);

  const reset = () => {
    setSForm({
      name: "",
      price: "",
      oldPrice: "",
      time: "",
      tag: "",
      image: "",
      active: true,
      categoryId: "",
      categoryName: "",
    });
    setSFile(null);
    setSPreview("");
    setEditId(null);
  };

  const closePopup = () => {
    setShowForm(false);
    reset();
  };

  // ✅ Image select karte hi upload + loader - CategoryTab jaisa
  const handleImageUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setSFile(f);
    setSPreview(URL.createObjectURL(f));
    setUploading(true);
    try {
      const res = await bookingApi.uploadImage(f);
      const findUrl = (obj) => {
        if (!obj) return null;
        if (typeof obj === "string" && obj.startsWith("http")) return obj;
        if (typeof obj === "object") {
          if (obj.url) return obj.url;
          if (obj.secure_url) return obj.secure_url;
          if (obj.imageUrl) return obj.imageUrl;
          if (obj.imgUrl) return obj.imgUrl;
          if (obj.image && typeof obj.image === "string") return obj.image;
          if (obj.data) {
            const fromData = findUrl(obj.data);
            if (fromData) return fromData;
          }
          for (const key of Object.keys(obj)) {
            const val = obj[key];
            if (typeof val === "string" && val.startsWith("http")) return val;
            if (typeof val === "object") {
              const found = findUrl(val);
              if (found) return found;
            }
          }
        }
        return null;
      };
      const url = findUrl(res.data);
      if (url) {
        setSForm((prev) => ({ ...prev, image: url }));
        toast.success("Photo upload ho gayi ✨");
      }
    } catch (err) {
      console.log("UPLOAD ERROR:", err.response?.data || err);
      toast.error(
        "Photo upload nahi hui, phir bhi preview se kaam chal jayega",
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // ===== SAVE - PURA FIX =====
  const save = async (e) => {
    e.preventDefault();
    if (!sForm.name.trim()) return toast.error("Naam to likho");
    if (!sForm.price) return toast.error("Price to daalo");
    if (!sForm.categoryId) return toast.error("Category select karo!");
    if (uploading) return toast.error("Photo upload ho rahi hai, thoda ruko");
    setLoading(true);
    try {
      let finalImage = sForm.image;
      // Agar file hai aur abhi tak URL nahi aaya, toh dobara upload
      if (sFile && !finalImage.startsWith("http")) {
        const res = await bookingApi.uploadImage(sFile);
        finalImage =
          res.data?.imgUrl ||
          res.data?.image ||
          res.data?.url ||
          res.data?.secure_url ||
          res.data?.data?.url ||
          finalImage;
      }

      const payload = {
        name: sForm.name.trim(),
        price: Number(sForm.price),
        oldPrice: sForm.oldPrice ? Number(sForm.oldPrice) : null,
        time: sForm.time,
        tag: sForm.tag,
        image: finalImage,
        active: sForm.active,
        category: { id: Number(sForm.categoryId) },
      };

      console.log("SENDING PAYLOAD:", payload);

      let res;
      if (editId) {
        res = await bookingApi.updateService(editId, payload);
        toast.success("Service update ho gayi ✨");
      } else {
        res = await bookingApi.createService(payload);
        toast.success("Service add ho gayi ✨");
      }
      console.log("SAVED SERVICE:", res.data);

      closePopup();
      await load();
    } catch (err) {
      console.log("SAVE ERROR FULL:", err.response?.data || err);
      toast.error(
        err.response?.data?.message || err.message || "Save nahi hui",
      );
    }
    setLoading(false);
  };

  const onToggle = async (s) => {
    try {
      await bookingApi.toggleService(s.id);
      setServices((prev) =>
        prev.map((x) => (x.id === s.id ? { ...x, active: !x.active } : x)),
      );
    } catch (e) {
      console.log("Toggle Error:", e);
    }
  };

  const onConfirmDelete = async () => {
    if (!deleteService) return;
    setDeleting(true);
    try {
      await bookingApi.deleteService(deleteService.id);
      setDeleteService(null);
      await load();
      toast.success("Service delete ho gayi");
    } catch {
      toast.error("Delete failed!");
    }
    setDeleting(false);
  };

  const activeCount = services.filter((p) => p.active).length;
  const inactiveCount = services.length - activeCount;

  const filtered = services.filter((s) => {
    if (filter === "ACTIVE" && !s.active) return false;
    if (filter === "INACTIVE" && s.active) return false;
    if (sSearch && !s.name?.toLowerCase().includes(sSearch.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="mt-2 space-y-4">
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <div className="bg-white p-3 md:p-4 rounded-2xl shadow-sm text-center">
          <p className="text-[11px] text-gray-400 font-bold">TOTAL</p>
          <p className="text-xl md:text-2xl font-bold">{services.length}</p>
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
                ? `All (${services.length})`
                : f === "ACTIVE"
                  ? `Active (${activeCount})`
                  : `Hidden (${inactiveCount})`}
            </button>
          ))}
        </div>
        <div className="flex-1 bg-[#FAF6F0] flex items-center gap-2 px-4 rounded-full">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 text-sm" />
          <input
            value={sSearch}
            onChange={(e) => setSSearch(e.target.value)}
            placeholder="Search service..."
            className="w-full py-2.5 outline-none bg-transparent text-sm"
          />
        </div>
        <button
          onClick={() => {
            reset();
            setShowForm(true);
          }}
          className="bg-black text-[#F5D67B] px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap active:scale-95 transition"
        >
          + Add Service
        </button>
      </div>

      <h3 className="font-bold">All Services ({filtered.length})</h3>
      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl py-10 text-center text-gray-400 text-sm">
          {services.length === 0
            ? "No services yet."
            : "No services in this filter."}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((s) => (
          <div
            key={s.id}
            className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 ${
              s.active ? "border-green-200" : "border-gray-200 opacity-70"
            }`}
          >
            <div className="relative">
              <img
                src={
                  s.image ||
                  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80"
                }
                className="w-full h-[140px] md:h-[170px] object-cover"
                loading="lazy"
                alt={s.name}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80";
                }}
              />
              {s.tag && (
                <span className="absolute top-2 left-2 bg-[#F5D67B] px-2 py-1 rounded-full text-[10px] font-bold">
                  <FontAwesomeIcon icon={faFire} /> {s.tag}
                </span>
              )}
              <span
                className={`absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full font-bold ${
                  s.active
                    ? "bg-green-500 text-white"
                    : "bg-black/70 text-white"
                }`}
              >
                {s.active ? "● ACTIVE" : "○ HIDDEN"}
              </span>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6">
                <b className="text-white text-[14px] leading-tight block truncate">
                  {s.name}
                </b>
                <p className="text-white/70 text-[10px] truncate">
                  {typeof s.category === "string"
                    ? s.category
                    : s.category?.name || s.categoryName || "No Category"}{" "}
                  • ₹{s.price}
                </p>
              </div>
            </div>

            <div className="p-2 space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <span className="text-sm font-bold">
                  ₹{s.price}{" "}
                  {s.oldPrice && (
                    <span className="text-gray-400 line-through text-xs font-normal">
                      ₹{s.oldPrice}
                    </span>
                  )}
                </span>
                <span className="text-[11px] text-gray-500 flex items-center gap-1">
                  <FontAwesomeIcon icon={faClock} /> {s.time || "No time set"}
                </span>
              </div>

              <button
                onClick={() => onToggle(s)}
                className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                  s.active
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <span
                  className={`w-8 h-4 rounded-full relative ${s.active ? "bg-green-500" : "bg-gray-300"}`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow ${s.active ? "right-0.5" : "left-0.5"}`}
                  />
                </span>
                {s.active ? "ACTIVE" : "HIDDEN"}
              </button>

              <div className="flex gap-1.5">
                <button
                  onClick={() => {
                    setEditId(s.id);
                    setSForm({
                      name: s.name || "",
                      price: s.price ?? "",
                      oldPrice: s.oldPrice || "",
                      time: s.time || "",
                      tag: s.tag || "",
                      image: s.image || "",
                      active: s.active ?? true,
                      categoryId: s.category?.id
                        ? String(s.category.id)
                        : s.categoryId
                          ? String(s.categoryId)
                          : "",
                      categoryName:
                        typeof s.category === "string"
                          ? s.category
                          : s.category?.name || s.categoryName || "",
                    });
                    setSPreview(s.image || "");
                    setSFile(null);
                    setShowForm(true);
                  }}
                  className="flex-1 bg-yellow-100 text-yellow-800 py-2 rounded-lg text-xs font-bold"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteService(s)}
                  className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-xs font-bold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={closePopup}
        >
          <div
            className="bg-white w-full max-w-[480px] max-h-[90vh] flex flex-col rounded-t-[24px] md:rounded-[24px] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 pb-0 shrink-0">
              <div>
                <h3 className="font-bold text-lg leading-none">
                  {editId ? "Edit Service" : "Add New Service"}
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">
                  {editId
                    ? "Service update karo"
                    : "New service will be ACTIVE by default."}
                </p>
              </div>
              <button
                onClick={closePopup}
                className="bg-gray-100 w-8 h-8 rounded-full font-bold text-sm shrink-0"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <form
              onSubmit={save}
              className="flex-1 overflow-y-auto p-5 space-y-3"
              style={{ scrollbarWidth: "none" }}
            >
              <input
                value={sForm.name}
                onChange={(e) => setSForm({ ...sForm, name: e.target.value })}
                placeholder="Service Name"
                className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                required
              />

              <select
                value={sForm.categoryId}
                onChange={(e) => {
                  const id = e.target.value;
                  const cat = categories.find(
                    (c) => String(c.id) === String(id),
                  );
                  setSForm({
                    ...sForm,
                    categoryId: id,
                    categoryName: cat?.name || "",
                  });
                }}
                className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none text-sm font-bold"
              >
                <option value="">Select Category - e.g. Threading</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <p className="text-[11px] text-red-500 font-bold">
                  Pehle Category Tab se category add karo, tabhi Home pe filter
                  chalega.
                </p>
              )}

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={sForm.price}
                  onChange={(e) =>
                    setSForm({ ...sForm, price: e.target.value })
                  }
                  placeholder="Price"
                  className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                  required
                />
                <input
                  type="number"
                  value={sForm.oldPrice}
                  onChange={(e) =>
                    setSForm({ ...sForm, oldPrice: e.target.value })
                  }
                  placeholder="Old Price (Optional)"
                  className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={sForm.time}
                  onChange={(e) => setSForm({ ...sForm, time: e.target.value })}
                  placeholder="Time - e.g. 45 Min"
                  className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                />
                <select
                  value={sForm.tag}
                  onChange={(e) => setSForm({ ...sForm, tag: e.target.value })}
                  className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                >
                  <option value="">Tag - None</option>
                  <option>Best Seller</option>
                  <option>Trending</option>
                  <option>New</option>
                  <option>Offer</option>
                  <option>Popular</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm font-bold bg-[#FAF6F0] p-3 rounded-xl">
                <input
                  type="checkbox"
                  checked={sForm.active}
                  onChange={(e) =>
                    setSForm({ ...sForm, active: e.target.checked })
                  }
                  className="w-4 h-4 accent-black"
                />{" "}
                Active? {sForm.active ? "Visible" : "Hidden"}
              </label>

              {/* ✅ Image Upload Box - Loader ke saath */}
              <label className="relative block w-full p-3 bg-[#FAF6F0] rounded-2xl text-center cursor-pointer border-2 border-dashed border-[#E8DDD0] overflow-hidden">
                {sPreview ? (
                  <>
                    <img
                      src={sPreview}
                      className="w-1/2 h-auto mx-auto rounded-xl object-cover max-h-[180px]"
                    />
                    <p className="font-bold text-sm mt-2">
                      {uploading
                        ? "Uploading..."
                        : sFile
                          ? sFile.name
                          : "Change Image"}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Click to change image
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-3xl">📸</p>
                    <p className="font-bold text-sm mt-1">Select Image</p>
                    <p className="text-[11px] text-gray-400">
                      Click to choose an image
                    </p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {/* ✅ LOADER - Jab tak image upload ho rahi hai */}
                {uploading && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] flex flex-col items-center justify-center gap-2 z-10">
                    <div className="w-10 h-10 border-[3px] border-gray-200 border-t-black rounded-full animate-spin" />
                    <p className="text-sm font-bold">Uploading...</p>
                    <p className="text-[11px] text-gray-400">Please wait</p>
                  </div>
                )}
              </label>

              <div className="flex gap-2 pt-1 sticky bottom-0 bg-white pb-1">
                <button
                  type="button"
                  onClick={closePopup}
                  className="flex-1 bg-gray-100 py-3 rounded-xl font-bold text-sm"
                >
                  Cancel
                </button>
                <button
                  disabled={loading || uploading}
                  className="flex-[2] bg-black text-[#F5D67B] py-3 rounded-xl font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#F5D67B]/30 border-t-[#F5D67B] rounded-full animate-spin" />
                      Uploading...
                    </>
                  ) : loading ? (
                    "Saving..."
                  ) : editId ? (
                    "Update Service"
                  ) : (
                    "Add Service"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteService && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={() => !deleting && setDeleteService(null)}
        >
          <div
            className="bg-white w-full md:max-w-[400px] rounded-t-[24px] md:rounded-[24px] p-5 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto text-2xl">
              🗑️
            </div>
            <h3 className="font-bold text-lg mt-3">
              Delete {deleteService.name}?
            </h3>
            <p className="text-[13px] text-gray-400 mt-1">
              This service will be permanently removed.
            </p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setDeleteService(null)}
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
