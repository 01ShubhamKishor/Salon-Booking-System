export default function Gallery({ galleryPhotos }) {
  return (
    <>
      <h3 className="font-heading text-[22px] md:text-[26px] font-bold mt-8 md:mt-10 mb-3">
        Our Work Gallery ✨
      </h3>
      {galleryPhotos.length === 0 ? (
        <div className="bg-white rounded-[20px] p-6 text-center text-sm text-gray-500">
          No photos in gallery yet. Please add photos from Admin.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {galleryPhotos.map((p, i) => {
            const img = p.url || p.image || p.imgUrl || p.imageUrl;
            return (
              <img
                key={p.id || i}
                src={img}
                alt={p.title || "Gallery"}
                className="w-full h-[140px] md:h-[180px] object-cover rounded-[16px] md:rounded-[20px]"
                loading="lazy"
              />
            );
          })}
        </div>
      )}
    </>
  );
}
