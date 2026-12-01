import { Check, MoreHorizontal, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const keyFor = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export default function HabitCard({ habit, onToggle, onDelete }) {
  const today = keyFor(new Date());
  const startOfWeek = new Date();
  startOfWeek.setHours(0, 0, 0, 0);
  startOfWeek.setDate(startOfWeek.getDate() - ((startOfWeek.getDay() + 6) % 7));
  const weekStart = keyFor(startOfWeek);
  const checksThisWeek = (habit.completions || []).filter((date) => date >= weekStart && date <= today).length;
  const done = (habit.completions || []).includes(today);
  return <article className={`habit-row ${done ? "is-done" : ""}`}>
    <span className="habit-color" style={{ backgroundColor: habit.color }} />
    <Link className="habit-details habit-link" to={`/habits/${habit.id}`}><div className="habit-title-line"><h3>{habit.title}</h3>{habit.frequency === "weekly" && <span className="frequency-chip">Weekly</span>}</div><p>{habit.description || "A little progress adds up."}</p></Link>
    <div className="habit-streak"><span className="streak-number">{checksThisWeek}</span><span>this week</span></div>
    <button className={`check-button ${done ? "checked" : ""}`} onClick={() => onToggle(habit, today)} aria-label={done ? "Undo today's check-in" : "Mark complete today"}><Check size={18} /></button>
    <button className="icon-button delete-button" aria-label={`Delete ${habit.title}`} onClick={() => onDelete(habit)}><Trash2 size={16} /></button>
    <Link className="habit-more icon-button" to={`/habits/${habit.id}`} aria-label="Habit details"><MoreHorizontal size={17} /></Link>
  </article>;
}
