import PropTypes from "prop-types";
import { FaCalendarAlt } from "react-icons/fa";
import Reveal from "./Reveal";

const Card_3 = ({ title, image, date, message, index = 0 }) => {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <div className="card card-hover group flex h-full flex-col overflow-hidden">
        <div className="aspect-[4/3] overflow-hidden bg-sand-100">
          <img
            src={image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold leading-snug">
            {title}
          </h3>
          <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{message}</p>
          <div className="mt-5 flex items-center gap-3 border-t border-ink/5 pt-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <FaCalendarAlt size={14} />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-ink">Date:</p>
              <p className="text-ink-soft">{date}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

Card_3.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string,
  date: PropTypes.string,
  message: PropTypes.string,
  index: PropTypes.number,
};

export default Card_3;
