import { Navigate, Outlet } from "react-router-dom";

interface ProtectedProps {
  isLoggedIn: boolean;
}

const Protectedroute = ({ isLoggedIn }: ProtectedProps) => {
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default Protectedroute;
