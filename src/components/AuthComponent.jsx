import PropTypes from "prop-types";
import Spinner from "../components/Spinner";
import { useUser } from "../hooks/auth-hook";
import { useStateContext } from "../providers/ContextProvider";

const AuthComponent = ({ children }) => {
  const { token, setToken } = useStateContext();
  const { user, isLoading } = useUser();

  if (!isLoading && !user) {
    setToken(null);
    return;
  }

  if (!token) return;

  // Inline spinner: this wrapper sits inside cards and toolbars
  if (isLoading) return <Spinner size="sm" color="text-brand-600" />;

  return <>{children}</>;
};

AuthComponent.propTypes = {
  children: PropTypes.node,
};

export default AuthComponent;
