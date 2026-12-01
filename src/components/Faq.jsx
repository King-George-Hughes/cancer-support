import PropTypes from "prop-types";
import { HiChevronDown } from "react-icons/hi";

const Faq = ({ id, title, show, message, showFaq }) => {
  const panelId = `faq-panel-${id}`;

  return (
    <div
      className={`rounded-2xl border transition-colors ${
        show ? "border-brand-200 bg-brand-50/60" : "border-ink/10 bg-white"
      }`}
    >
      <button
        type="button"
        onClick={() => showFaq(id)}
        aria-expanded={!!show}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
      >
        <span
          className={`font-semibold ${show ? "text-brand-800" : "text-ink"}`}
        >
          {title}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
            show ? "rotate-180 bg-brand-600 text-white" : "bg-sand-100 text-ink"
          }`}
        >
          <HiChevronDown size={18} />
        </span>
      </button>

      <div
        id={panelId}
        className={`grid transition-all duration-300 ease-out ${
          show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 leading-relaxed text-ink-soft md:px-6 md:pb-6">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};

Faq.propTypes = {
  id: PropTypes.number,
  show: PropTypes.bool,
  title: PropTypes.string,
  message: PropTypes.string,
  showFaq: PropTypes.any,
};

export default Faq;
