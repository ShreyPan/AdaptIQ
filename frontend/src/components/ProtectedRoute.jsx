import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const expiresAt = useAuthStore((s) => s.expiresAt);
  const logout = useAuthStore((s) => s.logout);
  const touchSession = useAuthStore((s) => s.touchSession);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const checkExpired = () => {
      if (!expiresAt) {
        return false;
      }

      return Date.now() >= expiresAt;
    };

    if (checkExpired()) {
      logout();
      return;
    }

    let lastTouchedAt = 0;
    const touch = () => {
      const now = Date.now();
      if (now - lastTouchedAt < 60000) {
        return;
      }

      lastTouchedAt = now;
      touchSession();
    };

    const intervalId = window.setInterval(() => {
      if (checkExpired()) {
        logout();
      }
    }, 30000);

    const eventOptions = { passive: true };
    window.addEventListener('click', touch, eventOptions);
    window.addEventListener('keydown', touch);
    window.addEventListener('scroll', touch, eventOptions);
    window.addEventListener('mousemove', touch, eventOptions);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('click', touch, eventOptions);
      window.removeEventListener('keydown', touch);
      window.removeEventListener('scroll', touch, eventOptions);
      window.removeEventListener('mousemove', touch, eventOptions);
    };
  }, [expiresAt, isAuthenticated, logout, touchSession]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
