import PropTypes from "prop-types";
import { AiFillClockCircle } from "react-icons/ai";
import { FaCalendarAlt } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const Card_4 = ({ id, title, image, date, time }) => {
  return (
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
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-ink/5 pt-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <FaCalendarAlt size={14} />
            </span>
            <div>
              <p className="font-semibold text-ink">Date:</p>
              <p className="text-ink-soft">{date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ocean-50 text-ocean-700">
              <AiFillClockCircle size={14} />
            </span>
            <div>
              <p className="font-semibold text-ink">Time:</p>
              <p className="text-ink-soft">{time}</p>
            </div>
          </div>
        </div>
        <Link to={`/event/${id}/${title}`} className="btn-primary mt-6 w-full">
          Event Details <HiArrowRight />
        </Link>
      </div>
    </div>
  );
};

Card_4.propTypes = {
  id: PropTypes.number,
  image: PropTypes.string.isRequired,
  title: PropTypes.string,
  date: PropTypes.string,
  time: PropTypes.string,
  index: PropTypes.number,
};

export default Card_4;
