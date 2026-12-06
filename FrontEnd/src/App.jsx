import { useEffect, useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { bookingApi, categoryApi } from "./api/bookingApi";
import { authApi } from "./api/authApi";
import LoginPage from "./components/LoginPage";
import EditBookingPage from "./components/EditBookingPage";
import AdminDashboard from "./components/AdminDashboard";
import ViewBookingPage from "./components/ViewBookingPage";
import Header from "./HomePage/Header";
import Hero from "./HomePage/Hero";
import Services from "./HomePage/Services";
import Gallery from "./HomePage/Gallery";
import BookingForm from "./HomePage/BookingForm";
import Reviews from "./HomePage/Reviews";
import Footer from "./HomePage/Footer";
import DeleteModal from "./HomePage/DeleteModal";
import { REVIEWS } from "./HomePage/constants";

export default function App() {
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("home");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem("token"));
  const [userName, setUserName] = useState();
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [viewBooking, setViewBooking] = useState(null);
  const [editBooking, setEditBooking] = useState(null);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [liveServices, setLiveServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [feedbackPage, setFeedbackPage] = useState(0);
  // ✅ NEW - Success popup ke liye
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    service: "",
    services: [],
    price: 0,
    date: "",
    time: "",
    status: "PENDING",
    isBridalPackage: false,
    packageCategory: "",
  });

  const load = async () => {
    if (!localStorage.getItem("token")) return;
    try {
      const r = await bookingApi.getAll();
      setBookings(r.data || []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        toast.error("Session expired! Please login again");
        logout();
      } else toast.error("Backend is off! Start Port 8050");
    }
  };

  const loadHomeData = async () => {
    try {
      const g = await bookingApi.getGallery();
      setGalleryPhotos(g.data || []);
    } catch (e) {
      console.log("Gallery load error:", e);
    }
    try {
      const s = await bookingApi.getActiveServices();
      const list = s.data || [];
      setLiveServices(list);
    } catch (e) {
      console.log("Services load error:", e);
    }
    try {
      const c = await categoryApi.getActive();
      console.log("Category Active Response:", c.data);
      let cats = [];
      if (c.data && c.data.length > 0) {
        cats = c.data;
      } else {
        const all = await categoryApi.getAll();
        cats = (all.data || []).filter((x) => x.active !== false);
      }
      setCategories(cats);
      if (cats.length > 0) {
        setSelectedCategory(String(cats[0].id));
      }
    } catch (e) {
      console.log("Category load error:", e);
      try {
        const all = await categoryApi.getAll();
        const cats = all.data || [];
        setCategories(cats);
        if (cats.length > 0) setSelectedCategory(String(cats[0].id));
      } catch {}
    }
  };

  useEffect(() => {
    loadHomeData();
    if (isAdmin) load();
  }, []);

  const getFriendlyError = (msg) => {
    const m = (msg || "").toLowerCase();
    if (m.includes("already exist") || m.includes("pehle se"))
      return {
        title: "Booking Already Exists!",
        desc: `A booking for ${form.service} on ${form.date} with this number (${form.phone}) already exists. Same service cannot be booked twice on same day.`,
        tips: ["Choose another date", "Or choose another service"],
      };
    if (m.includes("slot full") || m.includes("confirm"))
      return {
        title: "This Slot Is Full!",
        desc: msg,
        tips: ["Choose a time 30-60 min later", "Or choose another date"],
      };
    if (m.includes("11") && m.includes("5"))
      return {
        title: "Parlour Is Closed!",
        desc: "Bookings are only between 11 AM - 5 PM.",
        tips: ["Choose a time between 11 AM - 5 PM"],
      };
    return {
      title: "Booking Failed!",
      desc: msg || "Something went wrong, please try again.",
      tips: [],
    };
  };

  const submit = async (e) => {
    e.preventDefault();
    setBookingError("");
    if (form.phone.length < 10)
      return toast.error("Enter a valid 10 digit number");
    if (!form.service) return toast.error("Please select a service");
    if (form.time < "11:00" || form.time > "17:00")
      return toast.error(
        "Parlour Time is 11 AM - 5 PM, please choose time in between",
      );
    setLoading(true);
    try {
      await bookingApi.create({ ...form, id: null });
      // ✅ POPUP KE LIYE DATA SAVE KARO - form clear karne se PEHLE
      setBookingSuccess({
        name: form.customerName,
        phone: form.phone,
        service: form.service,
        date: form.date,
        time: form.time,
        price: form.price,
        services: form.services,
      });

      setBookingError("");
      setForm({
        ...form,
        customerName: "",
        phone: "",
        date: "",
        time: "",
        services: [],
        service: "",
        price: 0,
        isBridalPackage: false,
        packageCategory: "",
      });
      if (isAdmin) load();
    } catch (err) {
      const backendMsg =
        err.response?.data?.message ||
        err.response?.data ||
        err.response?.data?.error ||
        "Server Error!";
      const friendly = getFriendlyError(
        typeof backendMsg === "string" ? backendMsg : "Server Error!",
      );
      setBookingError(friendly);
      toast.error(friendly.title, { duration: 4000 });
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await bookingApi.updateStatus(id, status);
      toast.success("Status: " + status);
      load();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        "Status update failed";
      toast.error(typeof msg === "string" ? msg : "Status update failed");
    }
  };

  const del = (id) => setDeleteId(id);
  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    try {
      await bookingApi.delete(deleteId);
      toast.success("Deleted");
      setDeleteId(null);
      load();
    } catch {
      toast.error("Delete failed");
    }
    setDeleteLoading(false);
  };

  const view = async (bookingOrId) => {
    if (bookingOrId && typeof bookingOrId === "object") {
      setViewBooking(bookingOrId);
      setTab("view");
      return;
    }
    const local = bookings.find((b) => String(b.id) === String(bookingOrId));
    if (local) {
      setViewBooking(local);
      setTab("view");
      return;
    }
    try {
      const r = await bookingApi.getById(bookingOrId);
      if (r.data) {
        setViewBooking(r.data);
        setTab("view");
      } else {
        toast.error("Booking not found");
      }
    } catch {
      toast.error("Booking not found");
    }
  };

  const openEdit = (b) => {
    setEditBooking({ ...b });
    setTab("edit");
  };
  const saveEdit = async () => {
    try {
      await bookingApi.update(editBooking.id, editBooking);
      toast.success("Booking Updated!");
      setEditBooking(null);
      setTab("admin");
      load();
    } catch (err) {
      const msg =
        err.response?.data?.message || err.response?.data || "Update failed";
      toast.error(typeof msg === "string" ? msg : "Update failed");
    }
  };

  const openAdmin = () => {
    setMobileMenu(false);
    if (isAdmin) {
      setTab("admin");
      load();
    } else setTab("login");
  };
  const goHome = () => {
    setMobileMenu(false);
    setTab("home");
  };
  const goBook = () => {
    setMobileMenu(false);
    setTab("home");
    setTimeout(
      () =>
        document
          .getElementById("booking")
          ?.scrollIntoView({ behavior: "smooth" }),
      100,
    );
  };

  const login = async () => {
    if (!userName || !pass) return toast.error("Enter username + password");
    setLoginLoading(true);
    try {
      const res = await authApi.login(userName, pass);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username || userName);
      setIsAdmin(true);
      setPass("");
      setTab("admin");
      toast.success("Welcome Divya! ✨");
      load();
    } catch (err) {
      if (err.response?.status === 401)
        toast.error("Wrong Username / Password!");
      else toast.error("Login failed! Is backend running?");
    } finally {
      setLoginLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsAdmin(false);
    setBookings([]);
    setTab("home");
    setMobileMenu(false);
    toast.success("Logged out!");
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayBookings = bookings.filter((b) => b.date === todayStr);
  const earning = useMemo(
    () =>
      todayBookings
        .filter((b) => b.status !== "CANCELLED")
        .reduce((s, b) => s + (Number(b.price) || 0), 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, todayStr],
  );
  const filtered = bookings.filter(
    (b) =>
      (filter === "ALL" || b.status === filter) &&
      (b.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        b.phone?.includes(search) ||
        b.service?.toLowerCase().includes(search.toLowerCase())),
  );
  const visibleReviews = REVIEWS.slice(feedbackPage * 2, feedbackPage * 2 + 2);
  const totalFeedbackPages = Math.ceil(REVIEWS.length / 2);

  return (
    <div className="min-h-screen pb-10">
      {/* ✅ Toast ke liye - agar main.jsx me nahi hai toh yaha chahiye */}
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <Header
        tab={tab}
        goHome={goHome}
        goBook={goBook}
        openAdmin={openAdmin}
        isAdmin={isAdmin}
        bookings={bookings}
        logout={logout}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />
      <div className="max-w-6xl mx-auto px-3">
        {tab === "login" && (
          <LoginPage
            userName={userName}
            setUserName={setUserName}
            pass={pass}
            setPass={setPass}
            login={login}
            loginLoading={loginLoading}
            onBack={() => setTab("home")}
          />
        )}
        {tab === "view" && (
          <ViewBookingPage
            booking={viewBooking}
            onBack={() => setTab("admin")}
          />
        )}
        {tab === "edit" && (
          <EditBookingPage
            editBooking={editBooking}
            setEditBooking={setEditBooking}
            onSave={saveEdit}
            onBack={() => setTab("admin")}
            SERVICES={liveServices}
          />
        )}
        {tab === "home" && (
          <>
            <Hero liveServices={liveServices} categories={categories} />
            <Services
              liveServices={liveServices}
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              form={form}
              setForm={setForm}
              setBookingError={setBookingError}
            />
            <Gallery galleryPhotos={galleryPhotos} />
            <BookingForm
              form={form}
              setForm={setForm}
              submit={submit}
              loading={loading}
              bookingError={bookingError}
              setBookingError={setBookingError}
              todayStr={todayStr}
              liveServices={liveServices}
              categories={categories}
              bookingSuccess={bookingSuccess}
              setBookingSuccess={setBookingSuccess}
            />
            <Reviews
              visibleReviews={visibleReviews}
              feedbackPage={feedbackPage}
              setFeedbackPage={setFeedbackPage}
              totalFeedbackPages={totalFeedbackPages}
            />
          </>
        )}
        {tab === "admin" && (
          <AdminDashboard
            bookings={bookings}
            todayBookings={todayBookings}
            earning={earning}
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            filtered={filtered}
            onLoad={load}
            onView={view}
            onEdit={openEdit}
            onChangeStatus={changeStatus}
            onDelete={del}
          />
        )}
      </div>
      <Footer />
      <DeleteModal
        deleteId={deleteId}
        setDeleteId={setDeleteId}
        deleteLoading={deleteLoading}
        confirmDelete={confirmDelete}
      />
    </div>
  );
}
