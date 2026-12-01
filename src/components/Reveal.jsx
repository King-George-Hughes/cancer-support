import { motion } from "framer-motion";
import PropTypes from "prop-types";

/** Fades and lifts its children into view once, when scrolled to. */
const Reveal = ({ children, delay = 0, className = "", as = "div" }) => {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
};

Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  className: PropTypes.string,
  as: PropTypes.string,
};

export default Reveal;
