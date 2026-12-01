import { useEffect, useState } from "react";
import { ArrowLeft, Copy, Flame, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api";
import CalendarGrid from "../components/calendar/CalendarGrid";
import { fetchLogs } from "../features/logs/logSlice";
import { fetchHabits } from "../features/habits/habitSlice";
import { toggleLog } from "../features/logs/logSlice";

export default function HabitDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const habit = useSelector((state) => state.habits.items.find((item) => item.id === id));
  const logs = useSelector((state) => state.logs.byHabit[id] || []);
  const [invite, setInvite] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => { dispatch(fetchHabits()); dispatch(fetchLogs(id)); }, [dispatch, id]);
  async function share() {
    try { const result = await api.post(`/habits/${id}/invite`); setInvite(result.inviteUrl); }
    catch (error) { setMessage(error.message); }
  }
  async function toggle(date) { await dispatch(toggleLog({ habitId: id, date })); dispatch(fetchLogs(id)); dispatch(fetchHabits()); }
  async function copyInvite() { await navigator.clipboard.writeText(invite); setMessage("Invite link copied!"); }
  if (!habit) return <div className="page-content"><Link className="back-link" to="/habits"><ArrowLeft size={16} /> Back to habits</Link><p className="muted">Loading habit details...</p></div>;
  return <div className="page-content"><Link className="back-link" to="/habits"><ArrowLeft size={16} /> All habits</Link>
    <section className="detail-hero"><span className="habit-color" style={{ backgroundColor: habit.color }} /><div><p className="eyebrow">{habit.frequency.toUpperCase()} PRACTICE</p><h1>{habit.title}</h1><p className="muted">{habit.description || "A little progress adds up."}</p></div><button className="secondary-button" onClick={share}><Users size={16} /> Invite someone</button></section>
    {message && <div className="notice">{message}</div>}{invite && <div className="invite-box"><span>{invite}</span><button className="icon-button" onClick={copyInvite} aria-label="Copy invite"><Copy size={16} /></button></div>}
    <div className="detail-stats"><div className="summary-card"><span className="summary-icon orange"><Flame size={18} /></span><strong>{logs.length}</strong><small>check-ins logged</small></div><div className="summary-card"><span className="summary-icon purple"><Users size={18} /></span><strong>{habit.frequency}</strong><small>your rhythm</small></div></div>
    <section className="habits-section"><div className="section-heading"><div><p className="eyebrow">SHOWING UP</p><h2>Check-in calendar</h2></div></div><CalendarGrid logs={logs} onToggle={toggle} /></section>
  </div>;
}
