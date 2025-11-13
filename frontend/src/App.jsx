import React from "react";
import {Routes, Route} from  "react-router-dom";
import protectedRoutes from "./components/auth/protectedRoute";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import EditorPage from "./pages/EditorPage";
import ViewbookPage from "./pages/ViewBookPage";
import ProfilePage from "./pages/ProfilePage";

const App = () => {
  return (
    <div>
      <Routes>
        {/* public Routes */}
        {protectedRoutes}
        <Route path="/" element={<LandingPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="signup" element={<SignupPage/>} />

        {/* protected Routes */}
        <Route
          path="/dashboard"
          element={<protectedRoute><DashboardPage></DashboardPage></protectedRoute>}
        />
        <Route
          path="/editor/:bookId"
          element={<protectedRoute><EditorPage/></protectedRoute>}
        />
        <Route
          path="/view=book/:bookId"
          element={<protectedRoute><viewbookId/></protectedRoute>}
        />
        <Route
          path="/profile"
          element={<protectedRoute><ProfilePage/></protectedRoute>}
        />
      </Routes>
    </div>
  )
}

export default App
