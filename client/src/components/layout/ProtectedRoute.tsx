import { type FC, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { type UserRoleType } from "@syncdesk/shared";
import { APP_ROUTE_NAMES } from "@/constants/appConstant";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRoleType[];
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={`/${APP_ROUTE_NAMES.LOGIN}`} state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // If authenticated but does not have permission, redirect to dashboard
    return <Navigate to={`/${APP_ROUTE_NAMES.DASHBOARD}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;