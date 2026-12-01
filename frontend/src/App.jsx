import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Layout from "./components/layout/Layout";
import CalendarPage from "./pages/CalendarPage";
import Dashboard from "./pages/Dashboard";
import HabitDetail from "./pages/HabitDetail";
import Habits from "./pages/Habits";
import JoinInvite from "./pages/JoinInvite";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import { loadProfile, signOut } from "./features/auth/authSlice";

function RequireAuth({ children }) {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();
  return token ? children : <Navigate to="/login" replace state={{ from: location }} />;
}

function AuthRoute({ children }) {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get("redirect") || "/";
  return token ? <Navigate to={redirect} replace /> : children;
}

export default function App() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  useEffect(() => {
    if (token) dispatch(loadProfile()).unwrap().catch(() => dispatch(signOut()));
  }, [dispatch, token]);
  return <Routes>
    <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
    <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
    <Route path="/join/:code" element={<JoinInvite />} />
    <Route element={<RequireAuth><Layout /></RequireAuth>}>
      <Route index element={<Dashboard />} />
      <Route path="/habits" element={<Habits />} />
      <Route path="/habits/:id" element={<HabitDetail />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
