import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faStar,
  faPlus,
  faCheck,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";

export default function Services({
  liveServices = [],
  categories = [],
  selectedCategory,
  setSelectedCategory,
  form,
  setForm,
  setBookingError,
}) {
  const getCatId = (s) => s.categoryId ?? s.category_id ?? s.category?.id;
  const getCatName = (s) =>
    s.categoryName ??
    s.category?.name ??
    (typeof s.category === "string" ? s.category : null);

  // ===== FIX - selectedCategory ab hamesha ID hoga, "" matlab kuch select nahi =====
  const hasSelected =
    selectedCategory && selectedCategory !== "ALL" && selectedCategory !== "";

  const getCount = (c) =>
    liveServices.filter(
      (s) =>
        String(getCatId(s)) === String(c.id) ||
        String(getCatName(s)) === String(c.name),
    ).length;

  const filteredServices = !hasSelected
    ? liveServices
    : liveServices.filter((s) => {
        return (
          String(getCatId(s)) === String(selectedCategory) ||
          String(getCatName(s)) === String(selectedCategory)
        );
      });

  const selectedCatName = !hasSelected
    ? ""
    : categories.find((c) => String(c.id) === String(selectedCategory))?.name ||
      selectedCategory ||
      "";

  const grouped =
    hasSelected && filteredServices.length === 0
      ? []
      : hasSelected
        ? [{ name: selectedCatName, list: filteredServices }]
        : categories
            .map((c) => ({
              name: c.name,
              list: liveServices.filter(
                (s) =>
                  String(getCatId(s)) === String(c.id) ||
                  String(getCatName(s)) === String(c.name),
              ),
            }))
            .filter((g) => g.list.length > 0);

  const selectedServices = form.services || [];
  const isServiceSelected = (name) =>
    selectedServices.some((x) => x.name === name);

  const toggleService = (s) => {
    const exists = isServiceSelected(s.name);
    let newServices;
    if (exists) {
      newServices = selectedServices.filter((x) => x.name !== s.name);
    } else {
      newServices = [...selectedServices, { name: s.name, price: s.price }];
    }
    const total = newServices.reduce((sum, x) => sum + Number(x.price || 0), 0);
    setForm({
      ...form,
      services: newServices,
      service: newServices.map((x) => x.name).join(", "),
      price: total,
      // Agar pehle package laga tha toh usko hata do
      isBridalPackage: false,
      packageCategory: "",
    });
    setBookingError("");
    if (!exists) {
      document
        .getElementById("booking")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full px-3 md:px-6 lg:px-10">
        <div className="flex justify-between items-center mt-4 md:mt-8 mb-3 md:px-2">
          <h3 className="text-[17px] md:text-[26px] font-bold text-black">
            Category
          </h3>
          {categories.length > 0 && (
            <span className="text-[11px] text-gray-500">
              {categories.length} categories
            </span>
          )}
        </div>

        {categories.length > 0 && (
          <div
            // ✅ STARTING ME MARGIN - pl-2 de diya, pehla circle chipkega nahi
            className="flex flex-nowrap overflow-x-auto py-2 mb-2 snap-x snap-mandatory pl-2 pr-1 gap-2 md:gap-5 md:px-2 md:py-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((c) => {
              const count = getCount(c);
              const isActive = String(selectedCategory) === String(c.id);
              return (
                <button
                  key={c.id}
                  // ===== FIX - Dobara click pe "" nahi hoga, wahi category rahegi =====
                  // Dusri pe click karoge toh purani hat ke nayi aa jayegi
                  onClick={() => setSelectedCategory(String(c.id))}
                  className="shrink-0 w-[20%] md:w-[120px] snap-start flex flex-col items-center px-[2px] md:px-2"
                >
                  <img
                    src={
                      c.image ||
                      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200&q=80"
                    }
                    // ✅ MOBILE 5% BADA - 54px se 57px, DESKTOP same 110px
                    className={`w-[57px] h-[57px] md:w-[110px] md:h-[110px] rounded-full object-cover object-top shadow-sm transition ${
                      isActive
                        ? "ring-2 ring-[#C9A24B] ring-offset-2 scale-[1.05]"
                        : "border border-gray-200"
                    }`}
                    alt={c.name}
                    loading="lazy"
                  />
                  <span
                    className={`text-[10px] md:text-[14px] text-center leading-tight mt-1.5 md:mt-2 line-clamp-2 min-h-[26px] md:min-h-[34px] ${
                      isActive ? "font-bold text-black" : "font-medium"
                    }`}
                  >
                    {c.name}
                  </span>
                  {count > 0 && (
                    <span className="text-[9px] md:text-[11px] text-gray-400">
                      {isActive ? "✓ Selected" : `${count} services`}
                    </span>
                  )}
                  {count === 0 && (
                    <span className="text-[9px] md:text-[11px] font-bold text-[#C9A24B]">
                      Coming Soon
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {selectedServices.length > 0 && (
          <div className="sticky top-2 z-10 bg-[#141010] text-white rounded-xl px-3 py-2.5 flex items-center justify-between mb-3 shadow-lg md:mx-2">
            <span className="text-[12px] font-bold">
              {selectedServices.length} Services Selected • ₹
              {selectedServices.reduce(
                (sum, x) => sum + Number(x.price || 0),
                0,
              )}
            </span>
            <button
              onClick={() =>
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-[#F5D67B] text-black text-[11px] font-bold px-3 py-1.5 rounded-full"
            >
              Book Now →
            </button>
          </div>
        )}

        <div className="flex justify-between items-center mt-2 mb-2 md:px-2">
          <h3 className="text-[16px] md:text-[22px] font-bold text-black">
            Salon at Home Services
          </h3>
          {liveServices.length > 0 && (
            <span className="text-[11px] text-gray-500">
              {hasSelected
                ? `${filteredServices.length} services`
                : `${liveServices.length} services`}
            </span>
          )}
        </div>

        {hasSelected && filteredServices.length === 0 && (
          <div className="rounded-2xl p-6 md:p-8 text-center border border-dashed border-[#C9A24B] bg-[#FFF8F0] mb-4 md:mx-2">
            <div className="w-[52px] h-[52px] mx-auto rounded-full bg-[#C9A24B]/15 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faWandMagicSparkles}
                className="text-[22px] text-[#C9A24B]"
              />
            </div>
            <h4 className="text-[16px] md:text-[18px] font-bold mt-3">
              {selectedCatName} - Service Coming Soon
            </h4>
            <p className="text-[12px] md:text-[13px] text-gray-500 mt-1 max-w-[320px] mx-auto">
              Hum is category ki services jald hi lekar aa rahe hai. Tab tak
              dusri category dekh lo.
            </p>
            <button
              onClick={() =>
                setSelectedCategory(String(categories[0]?.id || ""))
              }
              className="mt-4 bg-black text-white text-[12px] font-bold px-5 py-2.5 rounded-full"
            >
              ← First Category Dekho
            </button>
          </div>
        )}

        {grouped.map((group) => (
          <div key={group.name} className="mb-5 md:px-2">
            <div className="flex items-center justify-between py-2 border-b border-black/10 mb-2">
              <h4 className="text-[15px] md:text-[18px] font-bold">
                {group.name}
              </h4>
              <span className="text-[11px] text-gray-400">
                {group.list.length} items
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6">
              {group.list.map((s) => {
                const name = s.name;
                const price = s.price;
                const oldPrice =
                  s.oldPrice || s.old || s.originalPrice || price + 200;
                const discount =
                  oldPrice > price
                    ? Math.round(((oldPrice - price) / oldPrice) * 100)
                    : 0;
                const img =
                  s.image ||
                  s.img ||
                  s.imageUrl ||
                  s.url ||
                  s.photo ||
                  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200&q=80";
                const mins =
                  s.time || s.duration || s.durationInMinutes || "45";
                const time = /min|hour|hr/i.test(String(mins))
                  ? String(mins)
                  : `${mins} min`;
                const categoryName = getCatName(s) || group.name;
                const isSelected = isServiceSelected(name);

                return (
                  <div
                    key={s.id || s.name}
                    className="flex gap-3 py-3 border-b border-black/10 last:border-0 bg-transparent lg:bg-white lg:rounded-xl lg:px-3 lg:border lg:border-gray-100 lg:mb-3 lg:shadow-sm"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h5 className="text-[14px] font-semibold leading-tight truncate">
                          {name}
                        </h5>
                        {s.tag && (
                          <span className="shrink-0 bg-green-50 text-green-700 text-[9px] px-1.5 py-0.5 rounded font-bold">
                            {s.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="flex items-center gap-0.5 text-[11px] font-semibold">
                          <FontAwesomeIcon
                            icon={faStar}
                            className="text-[10px] text-yellow-500"
                          />
                          4.85
                        </span>
                        <span className="text-gray-300 text-[11px]">•</span>
                        <span className="text-[11px] text-gray-500 flex items-center gap-1">
                          <FontAwesomeIcon
                            icon={faClock}
                            className="text-[10px]"
                          />{" "}
                          {time}
                        </span>
                        <span className="text-gray-300 text-[11px]">•</span>
                        <span className="text-[11px] text-gray-500">
                          {categoryName}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="text-[14px] font-bold">₹{price}</span>
                        <s className="text-[12px] text-gray-400">₹{oldPrice}</s>
                        {discount > 0 && (
                          <span className="text-[11px] font-bold text-green-600">
                            {discount}% OFF
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">
                        At home • Professional • Safety kit included
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-center w-[78px] md:w-[96px]">
                      <img
                        src={img}
                        alt={name}
                        loading="lazy"
                        className="w-[78px] h-[78px] md:w-[96px] md:h-[96px] rounded-lg object-cover object-top"
                      />
                      <button
                        onClick={() => toggleService(s)}
                        className={`-mt-3 w-[68px] md:w-[80px] py-1.5 rounded-md text-[12px] font-bold border shadow-sm bg-white ${
                          isSelected
                            ? "text-green-600 border-green-500"
                            : "text-[#E23744] border-gray-200"
                        }`}
                      >
                        {isSelected ? (
                          <span className="flex items-center justify-center gap-1">
                            <FontAwesomeIcon
                              icon={faCheck}
                              className="text-[10px]"
                            />{" "}
                            ADDED
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-1">
                            <FontAwesomeIcon
                              icon={faPlus}
                              className="text-[10px]"
                            />{" "}
                            ADD
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
