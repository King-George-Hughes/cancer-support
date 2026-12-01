import { Suspense } from "react";
import { Navigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import Spinner from "../components/Spinner";
import { useUser } from "../hooks/auth-hook";
import { useStateContext } from "../providers/ContextProvider";

const AdminLayout = ({ children }) => {
  const { token, setToken } = useStateContext();
  const { user, isLoading } = useUser();
  const location = useLocation();

  if (!isLoading && !user) {
    <Navigate to="/login" state={{ from: location }} replace />;
    setToken(null);
  }

  if (!token)
    return <Navigate to="/login" state={{ from: location }} replace />;

  if (isLoading) return <Spinner />;

  return (
    <div className="min-h-screen bg-sand-50 px-4 py-12 sm:px-6 md:py-16">
      <Suspense fallback={<Spinner />}>{children}</Suspense>
    </div>
  );
};

AdminLayout.propTypes = {
  children: PropTypes.node,
};

export default AdminLayout;
