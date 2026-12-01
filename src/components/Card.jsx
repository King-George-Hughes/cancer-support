import PropTypes from "prop-types";
import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const accents = [
  "bg-brand-50 text-brand-700",
  "bg-ocean-50 text-ocean-700",
  "bg-sand-100 text-ink",
  "bg-brand-50 text-brand-700",
];

/** Mission pillar card used on the home page. */
const Card = ({ title, subtitle, image, index = 0 }) => {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="card card-hover group flex h-full flex-col p-7">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
            accents[index % accents.length]
          }`}
        >
          <img src={image} alt="" className="h-8 w-8 object-contain" />
        </div>
        <h3 className="mt-6 font-display text-xl font-semibold capitalize">
          {title.toLowerCase()}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{subtitle}</p>
        <Link
          to="/about"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
        >
          Learn more
          <HiArrowRight className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
};

Card.propTypes = {
  id: PropTypes.number,
  image: PropTypes.string.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  color: PropTypes.string,
  index: PropTypes.number,
};

export default Card;
