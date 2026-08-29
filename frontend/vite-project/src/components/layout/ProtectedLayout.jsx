import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import Loader from "../common/Loader";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Loader text="Checking authentication..." />
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;