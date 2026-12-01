import { Activity, CalendarDays, Flower2, LayoutDashboard, Target, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const links = [
  ["/", LayoutDashboard, "Overview"],
  ["/habits", Target, "My habits"],
  ["/calendar", CalendarDays, "Calendar"],
  ["/profile", UserRound, "Profile"]
];

export default function Sidebar() {
  const user = useSelector((state) => state.auth.user);
  return <aside className="sidebar">
    <NavLink className="brand" to="/"><span className="brand-mark"><Flower2 size={21} /></span><span>habit<span className="brand-light">sync</span></span></NavLink>
    <div className="side-label">YOUR SPACE</div>
    {links.map(([to, Icon, label]) => <NavLink key={to} end={to === "/"} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`} to={to}><Icon size={18} />{label}</NavLink>)}
    <div className="side-bottom"><div className="tip-card"><div className="tip-icon"><Activity size={17} /></div><p className="tip-title">Little by little</p><p className="tip-copy">Consistency is built one small win at a time.</p></div><div className="profile"><div className="avatar">{(user?.name || "HS").split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</div><div className="profile-info"><strong>{user?.name || "Your account"}</strong><span>Growing every day</span></div></div></div>
  </aside>;
}
