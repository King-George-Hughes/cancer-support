import PropTypes from "prop-types";
import Reveal from "./Reveal";

const BoardMember = ({ image, name, position, index = 0 }) => {
  return (
    <Reveal delay={(index % 4) * 0.08} className="h-full">
      <div className="card card-hover group h-full overflow-hidden">
        <div className="aspect-[4/5] overflow-hidden bg-sand-100">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-6 text-center">
          <h3 className="font-display text-xl font-semibold leading-snug">
            {name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-brand-700">{position}</p>
        </div>
      </div>
    </Reveal>
  );
};

BoardMember.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string,
  position: PropTypes.string,
  index: PropTypes.number,
};

export default BoardMember;
