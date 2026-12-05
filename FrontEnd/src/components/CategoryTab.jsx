import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faXmark } from "@fortawesome/free-solid-svg-icons";
import { bookingApi } from "../api/bookingApi";

export default function CategoryTab() {
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({ name: "", image: "", active: true });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [deleteCat, setDeleteCat] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    try {
      const res = await bookingApi.getCategories();
      setCats(res.data || []);
    } catch (e) {
      console.log("Category load error:", e);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (showForm) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);

  const reset = () => {
    setForm({ name: "", image: "", active: true });
    setFile(null);
    setPreview("");
    setEditId(null);
  };

  const closePopup = () => {
    setShowForm(false);
    reset();
  };

  const handleImageUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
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
        setForm((prev) => ({ ...prev, image: url }));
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

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error("Naam to likho");
    if (uploading) return toast.error("Photo upload ho rahi hai, thoda ruko");
    setSaving(true);
    try {
      let finalImage = form.image;
      if (file && !finalImage.startsWith("http")) {
        try {
          const res = await bookingApi.uploadImage(file);
          finalImage =
            res.data?.url ||
            res.data?.secure_url ||
            res.data?.imgUrl ||
            res.data?.image ||
            finalImage;
        } catch {}
      }

      const payload = {
        name: form.name.trim(),
        image: finalImage,
        active: form.active,
      };

      if (editId) {
        try {
          await bookingApi.updateCategory(editId, payload);
        } catch (err) {
          if (err.response?.status === 405 || err.response?.status === 404) {
            await bookingApi.deleteCategory(editId);
            await bookingApi.createCategory(payload);
          } else {
            throw err;
          }
        }
        toast.success("Category update ho gayi ✨");
      } else {
        await bookingApi.createCategory(payload);
        toast.success("Category add ho gayi ✨");
      }
      closePopup();
      load();
    } catch (err) {
      console.log("SAVE ERROR:", err.response?.data || err);
      if (err.response?.status === 409) {
        toast.error(`"${form.name}" category pehle se hai!`);
      } else {
        toast.error(err.response?.data?.message || "Save nahi hui");
      }
    } finally {
      setSaving(false);
    }
  };

  const onToggle = async (c) => {
    try {
      await bookingApi.toggleCategory(c.id);
      setCats((prev) =>
        prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)),
      );
    } catch (e) {
      console.log("Toggle Error:", e);
    }
  };

  const onConfirmDelete = async () => {
    if (!deleteCat) return;
    setDeleting(true);
    try {
      await bookingApi.deleteCategory(deleteCat.id);
      setDeleteCat(null);
      await load();
      toast.success("Category delete ho gayi");
    } catch {
      toast.error("Delete failed!");
    }
    setDeleting(false);
  };

  const activeCount = cats.filter((c) => c.active).length;
  const inactiveCount = cats.length - activeCount;

  const filtered = cats.filter((c) => {
    if (filter === "ACTIVE" && !c.active) return false;
    if (filter === "INACTIVE" && c.active) return false;
    if (search && !c.name?.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="mt-2 space-y-4">
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <div className="bg-white p-3 md:p-4 rounded-2xl shadow-sm text-center">
          <p className="text-[11px] text-gray-400 font-bold">TOTAL</p>
          <p className="text-xl md:text-2xl font-bold">{cats.length}</p>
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
                ? `All (${cats.length})`
                : f === "ACTIVE"
                  ? `Active (${activeCount})`
                  : `Hidden (${inactiveCount})`}
            </button>
          ))}
        </div>
        <div className="flex-1 bg-[#FAF6F0] flex items-center gap-2 px-4 rounded-full">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 text-sm" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category..."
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
          + Add Category
        </button>
      </div>

      <h3 className="font-bold">All Categories ({filtered.length})</h3>
      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl py-10 text-center text-gray-400 text-sm">
          {cats.length === 0
            ? "No categories yet."
            : "No categories in this filter."}
        </div>
      )}

      {/* ===== CARDS ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {filtered.map((c) => (
          <div
            key={c.id}
            className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 ${
              c.active ? "border-green-200" : "border-gray-200 opacity-70"
            }`}
          >
            <div className="relative">
              <img
                src={
                  c.image ||
                  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80"
                }
                alt={c.name}
                className="w-full h-[140px] md:h-[190px] object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80";
                }}
              />
              <span
                className={`absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full font-bold ${c.active ? "bg-green-500 text-white" : "bg-black/70 text-white"}`}
              >
                {c.active ? "● ACTIVE" : "○ HIDDEN"}
              </span>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6">
                <b className="text-white text-[14px] leading-tight block truncate">
                  {c.name}
                </b>
              </div>
            </div>

            <div className="p-2 space-y-1.5">
              <button
                onClick={() => onToggle(c)}
                className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${c.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
              >
                <span
                  className={`w-8 h-4 rounded-full relative ${c.active ? "bg-green-500" : "bg-gray-300"}`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow ${c.active ? "right-0.5" : "left-0.5"}`}
                  />
                </span>
                {c.active ? "ACTIVE" : "HIDDEN"}
              </button>

              <div className="flex gap-1.5">
                <button
                  onClick={() => {
                    setEditId(c.id);
                    setForm({
                      name: c.name || "",
                      image: c.image || "",
                      active: c.active ?? true,
                    });
                    setPreview(c.image || "");
                    setFile(null);
                    setShowForm(true);
                  }}
                  className="flex-1 bg-yellow-100 text-yellow-800 py-2 rounded-lg text-xs font-bold"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteCat(c)}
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
                  {editId ? "Edit Category" : "Add New Category"}
                </h3>
                <p className="text-[11px] text-gray-400 mt-1">
                  {editId
                    ? "Category update karo"
                    : "New category will be ACTIVE by default."}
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
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Category Name - e.g. Threading"
                className="w-full p-3 bg-[#FAF6F0] rounded-xl outline-none"
                required
              />

              <label className="flex items-center gap-2 text-sm font-bold bg-[#FAF6F0] p-3 rounded-xl">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) =>
                    setForm({ ...form, active: e.target.checked })
                  }
                  className="w-4 h-4 accent-black"
                />{" "}
                Active? {form.active ? "Visible" : "Hidden"}
              </label>

              {/* ✅ Image Upload Box - Loader ke saath, URL input HATA DIYA */}
              <label className="relative block w-full p-3 bg-[#FAF6F0] rounded-2xl text-center cursor-pointer border-2 border-dashed border-[#E8DDD0] overflow-hidden">
                {preview || form.image ? (
                  <>
                    <img
                      src={preview || form.image}
                      className="w-1/2 h-auto mx-auto rounded-xl object-cover max-h-[180px]"
                    />
                    <p className="font-bold text-sm mt-2">
                      {uploading ? "Uploading..." : "Change Image"}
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

              {/* ❌ Image URL wala input HATA DIYA */}

              <div className="flex gap-2 pt-1 sticky bottom-0 bg-white pb-1">
                <button
                  type="button"
                  onClick={closePopup}
                  className="flex-1 bg-gray-100 py-3 rounded-xl font-bold text-sm"
                >
                  Cancel
                </button>
                <button
                  disabled={saving || uploading}
                  className="flex-[2] bg-black text-[#F5D67B] py-3 rounded-xl font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#F5D67B]/30 border-t-[#F5D67B] rounded-full animate-spin" />
                      Uploading...
                    </>
                  ) : saving ? (
                    "Saving..."
                  ) : editId ? (
                    "Update Category"
                  ) : (
                    "Add Category"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteCat && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={() => !deleting && setDeleteCat(null)}
        >
          <div
            className="bg-white w-full md:max-w-100 rounded-t-[24px] md:rounded-3xl p-5 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto text-2xl">
              🗑️
            </div>
            <h3 className="font-bold text-lg mt-3">Delete {deleteCat.name}?</h3>
            <p className="text-[13px] text-gray-400 mt-1">
              Is category ki saari services bhi hide ho sakti hai.
            </p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setDeleteCat(null)}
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
