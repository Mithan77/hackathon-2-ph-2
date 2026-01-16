'use client';

import { useEffect, useState } from 'react';
import { isAuthenticated } from '../services/authService';
import { useRouter } from 'next/navigation';
import { isTokenExpired } from '../utils/jwtUtils';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null); // null = loading
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      // Check if user is authenticated
      if (isAuthenticated()) {
        // Verify token hasn't expired
        const token = localStorage.getItem('token');
        if (token && isTokenExpired(token)) {
          // Token is expired, logout the user
          localStorage.removeItem('token');
          setIsAuthorized(false);
        } else {
          setIsAuthorized(true);
        }
      } else {
        setIsAuthorized(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthorized === false) {
      // Redirect to login if not authenticated
      router.push('/login');
    }
  }, [isAuthorized, router]);

  if (isAuthorized === null) {
    // Loading state while checking authentication
    return <div>Loading...</div>;
  }

  if (isAuthorized === false) {
    // Don't render children if not authorized
    return null;
  }

  // Render children if authorized
  return <>{children}</>;
};

export default ProtectedRoute;