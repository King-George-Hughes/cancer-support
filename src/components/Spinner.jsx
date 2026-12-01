import { PropTypes } from "prop-types";

const Spinner = ({ size = "lg", color }) => {
  const isSmall = size === "sm";

  return (
    <div
      className={
        size === "lg" ? "flex h-[70vh] w-full items-center justify-center" : "inline-flex"
      }
    >
      <div
        className={`inline-block animate-spin rounded-full border-solid border-current border-e-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite] ${
          isSmall ? "h-4 w-4 border-2" : "h-12 w-12 border-4"
        } ${color ? color : "text-brand-600"}`}
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </div>
  );
};

Spinner.propTypes = {
  size: PropTypes.string,
  color: PropTypes.string,
};

export default Spinner;
