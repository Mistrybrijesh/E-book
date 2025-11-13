import React, { Children } from 'react'
import { Navigate,useLocation } from 'react-router-dom';

const protectedRoute = (Children) => {
  const isauthenticated = true; // Replace with actual authentication logic
  const loading = false; // Replace with actual loading state
  const location = useLocation(); // Replace with actual location from react-router

    if (loading) {
      return <div>Loading...</div>;
    }

    if (!isauthenticated) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return Children;
}
export default protectedRoute
