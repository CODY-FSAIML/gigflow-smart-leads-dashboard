import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/login.page";
import DashboardPage from "./pages/dashboard.page";
import WelcomePage from "./pages/welcome.page";

import ProtectedRoute from "./routes/protected.routes";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<WelcomePage />}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/register"
        element={<LoginPage initialMode="register-sales" />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
