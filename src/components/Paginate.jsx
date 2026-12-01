import { PropTypes } from "prop-types";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { useSearchParams } from "react-router-dom";

const Paginate = ({ count, perPage }) => {
  const PAGE_SIZE = perPage || 4;
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = !searchParams.get("page")
    ? 1
    : Number(searchParams.get("page"));

  const pageCount = Math.ceil(count / PAGE_SIZE);

  // Next
  function nextPage() {
    window.scrollTo(0, 0);

    const next = currentPage === pageCount ? currentPage : currentPage + 1;

    searchParams.set("page", next);
    setSearchParams(searchParams);
  }

  // Previous
  function prevPage() {
    window.scrollTo(0, 0);

    const prev = currentPage === 1 ? currentPage : currentPage - 1;

    searchParams.set("page", prev);
    setSearchParams(searchParams);
  }

  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex w-full items-center justify-between gap-4 border-t border-ink/5 pt-8"
    >
      <p className="hidden text-sm text-ink-soft md:block">
        Showing{" "}
        <strong className="text-ink">{(currentPage - 1) * PAGE_SIZE + 1}</strong>{" "}
        to{" "}
        <strong className="text-ink">
          {currentPage === pageCount ? count : currentPage * PAGE_SIZE}
        </strong>{" "}
        out of <strong className="text-ink">{count}</strong> results
      </p>

      <div className="flex w-full items-center justify-between gap-3 md:w-fit md:justify-normal">
        <button
          className="btn-outline px-5 py-2.5"
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          <HiArrowLeft /> Prev
        </button>
        <span className="text-sm font-medium text-ink-soft md:hidden">
          {currentPage} / {pageCount}
        </span>
        <button
          className="btn-primary px-5 py-2.5"
          onClick={nextPage}
          disabled={currentPage === pageCount}
        >
          Next <HiArrowRight />
        </button>
      </div>
    </nav>
  );
};

Paginate.propTypes = {
  count: PropTypes.number,
  perPage: PropTypes.number,
};

export default Paginate;
