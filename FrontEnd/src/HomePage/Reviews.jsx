import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Reviews({
  visibleReviews,
  feedbackPage,
  setFeedbackPage,
  totalFeedbackPages,
}) {
  return (
    <>
      <div className="flex justify-between items-center mt-9 md:mt-10 mb-3">
        <h3 className="font-heading text-[22px] md:text-[26px] font-bold">
          What Our Clients Say{" "}
          <FontAwesomeIcon icon={faHeart} className="text-red-500 text-base" />
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() =>
              setFeedbackPage(
                (feedbackPage - 1 + totalFeedbackPages) % totalFeedbackPages,
              )
            }
            className="w-9 h-9 bg-white rounded-full shadow flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faChevronLeft} size="xs" />
          </button>
          <button
            onClick={() =>
              setFeedbackPage((feedbackPage + 1) % totalFeedbackPages)
            }
            className="w-9 h-9 bg-black text-white rounded-full shadow flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faChevronRight} size="xs" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {visibleReviews.map((r) => (
          <div
            key={r.name}
            className="bg-white p-4 md:p-5 rounded-[20px] shadow-sm"
          >
            <div className="text-yellow-400 text-xs">
              {"★".repeat(r.star)}
              {"☆".repeat(5 - r.star)}
            </div>
            <p className="text-[13px] md:text-sm text-gray-600 mt-2 leading-relaxed">
              &quot;{r.text}&quot;
            </p>
            <b className="text-[13px] md:text-sm mt-3 block">- {r.name}</b>
          </div>
        ))}
      </div>
    </>
  );
}
