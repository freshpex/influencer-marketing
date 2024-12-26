import { Route, Routes } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./components/Login";
import ErrorPage from "./pages/ErrorPage";
import ChangePassword from "./components/ChangePassword";
import UpdateProfile from "./pages/UpdateProfile";
import Unauthorized from "./pages/Unauthorized";
import Dashboard from "./pages/Dashboard";
import RequireAuth from "./components/RequireAuth";
import TestForm from "./components/TestForm";
import TestLogin from "./components/TestLogin";
import LandingPage from "LandingPage";

const ROLES = {
  Admin: 1000,
  Influencer: 2000,
  Brand: 3000,
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="testform" element={<TestForm />} />
      <Route path="testlogin" element={<TestLogin />} />
      <Route path="login" element={<Login />} />
      <Route path="changepassword" element={<ChangePassword />} />
      <Route path="unauthorized" element={<Unauthorized />} />

      {/* Private Routes (role based) */}
      <Route
        element={
          <RequireAuth
            allowedRoles={[ROLES.Admin, ROLES.Influencer, ROLES.Brand]}
          />
        }
      >
        <Route path="updateprofile" element={<UpdateProfile />} />
      </Route>

      <Route
        element={
          <RequireAuth
            allowedRoles={[ROLES.Admin, ROLES.Influencer, ROLES.Brand]}
          />
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
};

export default App;
