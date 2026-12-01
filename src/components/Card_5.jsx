import PropTypes from "prop-types";
import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

/** Gallery album card. */
const Card_5 = ({ id, title, image, index = 0 }) => {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        to={`/gallery/${id}/${title}`}
        className="card card-hover group block h-full overflow-hidden"
      >
        <div className="aspect-[4/3] overflow-hidden bg-sand-100">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex items-center justify-between gap-4 p-6">
          <h3 className="font-display text-lg font-semibold leading-snug">
            {title}
          </h3>
          <HiArrowRight className="shrink-0 text-brand-700 transition group-hover:translate-x-1" />
        </div>
      </Link>
    </Reveal>
  );
};

Card_5.propTypes = {
  id: PropTypes.number,
  image: PropTypes.string.isRequired,
  title: PropTypes.string,
  position: PropTypes.string,
  index: PropTypes.number,
};

export default Card_5;
