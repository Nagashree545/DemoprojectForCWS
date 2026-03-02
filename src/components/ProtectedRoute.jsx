import React from 'react';
import { Navigate } from 'react-router-dom';
import { useCms } from '../context/CmsContext.jsx';

function ProtectedRoute({ children }) {
  const { auth } = useCms();
  if (!auth.isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

export default ProtectedRoute;
