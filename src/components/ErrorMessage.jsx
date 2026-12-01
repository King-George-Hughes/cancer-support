import { PropTypes } from "prop-types";

const ErrorMessage = ({ children }) => {
  if (!children) return null;

  return (
    <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">
      {children}
    </p>
  );
};

ErrorMessage.propTypes = {
  children: PropTypes.any,
};

export default ErrorMessage;
