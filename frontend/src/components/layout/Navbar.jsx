import { Bell, LogOut, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "../../features/auth/authSlice";
import api from "../../api";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    api.get("/notifications").then((data) => setNotifications(data.notifications || [])).catch(() => {});
    const onNotification = (event) => setNotifications((current) => [event.detail, ...current]);
    window.addEventListener("habitsync:notification", onNotification);
    return () => window.removeEventListener("habitsync:notification", onNotification);
  }, []);
  const unread = notifications.filter((notification) => !notification.read).length;
  async function markRead(notification) {
    if (!notification.read) {
      try {
        await api.patch(`/notifications/${notification._id}/read`);
        setNotifications((current) => current.map((item) => item._id === notification._id ? { ...item, read: true } : item));
      } catch { /* Notification may have been removed. */ }
    }
  }
  return <header className="topbar app-topbar">
    <div className="breadcrumbs"><Sparkles size={15} /> <strong>Your space</strong></div>
    <div className="topbar-actions"><span className="topbar-date">{new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })}</span><div className="notification-wrap"><button className="icon-button notification-button" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`} onClick={() => setOpen(!open)}><Bell size={17} />{unread > 0 && <i />}</button>{open && <section className="notification-popover"><div className="notification-title"><strong>Notifications</strong><span>{unread} unread</span></div>{notifications.length ? notifications.slice(0, 8).map((notification) => <button key={notification._id || `${notification.title}-${notification.createdAt}`} className={`notification-item ${notification.read ? "" : "unread"}`} onClick={() => markRead(notification)}><strong>{notification.title}</strong><span>{notification.message}</span></button>) : <p className="notification-empty">You're all caught up.</p>}</section>}</div><button className="icon-button" aria-label="Sign out" onClick={() => dispatch(signOut())}><LogOut size={17} /></button>{user?.name && <span className="nav-user">{user.name.split(" ")[0]}</span>}</div>
  </header>;
}
