import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import HabitForm from "../components/habits/HabitForm";
import HabitCard from "../components/habits/HabitCard";
import { createHabit, fetchHabits } from "../features/habits/habitSlice";
import useHabitActions from "../hooks/useHabitActions";

export default function Habits() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.habits);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const { toggle, remove } = useHabitActions();
  useEffect(() => { dispatch(fetchHabits()); }, [dispatch]);
  const filtered = items.filter((habit) => habit.title.toLowerCase().includes(search.toLowerCase()));
  async function save(form) {
    const result = await dispatch(createHabit(form));
    if (!result.error) setShowForm(false);
  }
  return <div className="page-content"><section className="page-heading"><div><p className="eyebrow">BUILD YOUR ROUTINE</p><h1>My habits</h1><p className="muted">Keep your intentions close and celebrate every check-in.</p></div><button className="primary-button" onClick={() => setShowForm(true)}><Plus size={17} /> Add a habit</button></section>
    <div className="search-field"><Search size={17} /><input placeholder="Find a habit..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
    {status === "loading" && !items.length ? <div className="empty-state">Loading your habits...</div> : error ? <div className="notice">{error}</div> : filtered.length ? <div className="habit-list">{filtered.map((habit) => <HabitCard key={habit.id} habit={habit} onToggle={toggle} onDelete={remove} />)}</div> : <div className="empty-state"><div className="empty-illustration"><Plus size={26} /></div><h3>{items.length ? "No habits found" : "Start with one small thing"}</h3><p>{items.length ? "Try another search." : "Create a habit that makes your days a little brighter."}</p><button className="primary-button" onClick={() => setShowForm(true)}>Create a habit</button></div>}
    {showForm && <HabitForm onClose={() => setShowForm(false)} onSave={save} />}
  </div>;
}
