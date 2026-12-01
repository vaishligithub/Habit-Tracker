import { useEffect } from "react";
import { Activity, CheckCircle2, Flame, Plus, Target } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import StatCard from "../components/ui/StatCard";
import ProgressChart from "../components/dashboard/ProgressChart";
import HabitCard from "../components/habits/HabitCard";
import { fetchDashboard } from "../features/dashboard/dashboardSlice";
import { createHabit, fetchHabits } from "../features/habits/habitSlice";
import useHabitActions from "../hooks/useHabitActions";
import useAuth from "../hooks/useAuth";
import { useState } from "react";
import HabitForm from "../components/habits/HabitForm";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { items, status } = useSelector((state) => state.habits);
  const { stats, weekly } = useSelector((state) => state.dashboard);
  const { toggle, remove } = useHabitActions();
  const [showForm, setShowForm] = useState(false);
  useEffect(() => { dispatch(fetchHabits()); dispatch(fetchDashboard()); }, [dispatch]);
  async function save(form) {
    const result = await dispatch(createHabit(form));
    if (!result.error) { setShowForm(false); dispatch(fetchDashboard()); }
  }
  const greeting = new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening";
  return <div className="page-content">
    <section className="welcome-row"><div><p className="eyebrow">A FRESH CHANCE, EVERY DAY</p><h1>Good {greeting}, {user?.name?.split(" ")[0] || "friend"} <span className="wave">✦</span></h1><p className="muted">Show up for yourself today. The rest will follow.</p></div><button className="primary-button add-button" onClick={() => setShowForm(true)}><Plus size={18} /> Add a habit</button></section>
    <section className="summary-grid"><StatCard icon={Target} label="Today's focus" value={`${stats.completedToday || 0} / ${stats.totalHabits || 0}`} caption={`${stats.completionRate || 0}% of your habits complete`} /><StatCard icon={CheckCircle2} label="Completed this week" value={`${stats.completedThisWeek || 0} check-ins`} caption="Every check-in counts" color="green" /><StatCard icon={Flame} label="All-time check-ins" value={`${stats.totalCompletions || 0} wins`} caption="Look how far you've come" color="orange" /></section>
    <div className="dashboard-lower"><ProgressChart data={weekly} /><aside className="focus-panel"><p className="eyebrow">YOUR MOMENTUM</p><h2>One small win at a time</h2><p className="muted">Habits grow stronger when you keep showing up. Your next check-in is a chance to keep the promise you made to yourself.</p><div className="focus-panel-footer"><Activity size={17} /> {stats.totalHabits || 0} habits in your routine</div></aside></div>
    <section className="habits-section"><div className="section-heading"><div><p className="eyebrow">YOUR DAILY PRACTICE</p><h2>My habits <span className="count-pill">{items.length}</span></h2></div><a className="text-link" href="/habits">See all habits →</a></div>
      {status === "loading" && items.length === 0 ? <div className="empty-state"><div className="loader" />Loading your habits...</div> : items.length ? <div className="habit-list">{items.slice(0, 4).map((habit) => <HabitCard key={habit.id} habit={habit} onToggle={toggle} onDelete={remove} />)}</div> : <div className="empty-state"><div className="empty-illustration"><Target size={27} /></div><h3>Your next chapter starts here</h3><p>Choose one small thing you'd like to do more often.</p><button className="primary-button" onClick={() => setShowForm(true)}><Plus size={17} /> Create your first habit</button></div>}
    </section>{showForm && <HabitForm onClose={() => setShowForm(false)} onSave={save} />}
  </div>;
}
