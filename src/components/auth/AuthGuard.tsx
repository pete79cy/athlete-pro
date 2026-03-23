
import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';

interface AuthGuardProps {
  children: ReactNode;
  requiredRoles?: UserRole[];
}

const AuthGuard = ({ children, requiredRoles }: AuthGuardProps) => {
  const { isAuthenticated, isAuthorized } = useAuth();
  const location = useLocation();

  // Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect to login page with return URL
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // If roles are specified, check if user has required role
  if (requiredRoles && requiredRoles.length > 0) {
    if (!isAuthorized(requiredRoles)) {
      // Redirect to dashboard if user doesn't have required role
      return <Navigate to="/dashboard" replace />;
    }
  }

  // If all checks pass, render children
  return <>{children}</>;
};

export default AuthGuard;
