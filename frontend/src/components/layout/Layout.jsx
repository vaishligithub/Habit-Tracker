import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout() {
  const { user, token } = useSelector((state) => state.auth);
  useEffect(() => {
    if (!user?.id || !token) return undefined;
    const socket = io((import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, ""), { auth: { token } });
    socket.on("notification", (notification) => window.dispatchEvent(new CustomEvent("habitsync:notification", { detail: notification })));
    return () => socket.disconnect();
  }, [user?.id, token]);
  return <div className="app-shell"><Sidebar /><main className="main-content"><Navbar /><Outlet /></main></div>;
}
