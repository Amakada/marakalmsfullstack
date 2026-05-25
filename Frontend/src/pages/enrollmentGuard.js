import React, { createContext, useContext } from 'react';
import { useAuth } from './routeGuard';

const EnrollmentGuardContext = createContext();

export const EnrollmentGuardProvider = ({ children }) => {
  const { user, loading } = useAuth();

  // Only allow authenticated users (optionally: && user.role === 'student')
  const canEnroll = !!user; // Add role check if needed: && user.role === 'student'

  return (
    <EnrollmentGuardContext.Provider value={{ canEnroll, loading, user }}>
      {children}
    </EnrollmentGuardContext.Provider>
  );
};

export const useEnrollmentGuard = () => useContext(EnrollmentGuardContext); 