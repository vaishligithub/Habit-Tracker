import { useEffect, useState } from "react";
import { CalendarDays, Check, Circle, Minus, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import CalendarGrid from "../components/calendar/CalendarGrid";
import "../components/calendar/calendar.css";
import { fetchHabits } from "../features/habits/habitSlice";
import { fetchLogs, setLogStatus } from "../features/logs/logSlice";

export default function CalendarPage() {
  const dispatch = useDispatch();
  const habits = useSelector((state) => state.habits.items);
  const [selected, setSelected] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const logs = useSelector((state) => state.logs.byHabit[selected] || []);
  const currentLog = logs.find((log) => log.date === selectedDate);
  useEffect(() => { dispatch(fetchHabits()); }, [dispatch]);
  useEffect(() => { if (selected) dispatch(fetchLogs(selected)); }, [dispatch, selected]);
  async function updateStatus(status) {
    setSaving(true);
    setError("");
    const result = await dispatch(setLogStatus({ habitId: selected, date: selectedDate, status }));
    setSaving(false);
    if (result.error) {
      setError(result.payload || result.error.message || "Could not save this check-in.");
      return;
    }
    setSelectedDate("");
    dispatch(fetchHabits());
  }
  return <div className="page-content"><section className="page-heading"><div><p className="eyebrow">LOOK BACK, MOVE FORWARD</p><h1>Your calendar</h1><p className="muted">Choose a date to record how your habit went.</p></div><CalendarDays className="heading-art" size={35} /></section>
    <div className="calendar-filter"><label htmlFor="calendar-habit">Show check-ins for</label><select id="calendar-habit" value={selected} onChange={(event) => setSelected(event.target.value)}><option value="">Choose a habit</option>{habits.map((habit) => <option key={habit.id} value={habit.id}>{habit.title}</option>)}</select></div>
    {selected ? <><CalendarGrid logs={logs} onSelectDate={(date) => { setError(""); setSelectedDate(date); }} /><div className="calendar-legend"><span><i className="legend-complete" /> Fulfilled</span><span><i className="legend-partial" /> 50% fulfilled</span><span><i className="legend-failed" /> Not completed</span></div></> : <div className="empty-state"><div className="empty-illustration"><CalendarDays size={26} /></div><h3>Pick a habit to explore</h3><p>See how your practice has grown over time.</p></div>}
    {selectedDate && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !saving && setSelectedDate("")}>
      <section className="modal status-modal" role="dialog" aria-modal="true" aria-labelledby="status-dialog-title">
        <div className="modal-heading"><div><p className="eyebrow">DAILY CHECK-IN</p><h2 id="status-dialog-title">{new Date(`${selectedDate}T12:00:00`).toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })}</h2><p className="status-habit-name">{habits.find((habit) => habit.id === selected)?.title}</p></div><button className="icon-button" aria-label="Close" disabled={saving} onClick={() => setSelectedDate("")}><X size={19} /></button></div>
        <p className="status-prompt">How did this habit go?</p>
        <div className="status-options">
          <button className={`status-option option-complete ${currentLog?.status === "complete" ? "selected" : ""}`} disabled={saving} onClick={() => updateStatus("complete")}><span><Check size={18} /></span><strong>Fulfilled</strong><small>I completed this habit</small></button>
          <button className={`status-option option-partial ${currentLog?.status === "partial" ? "selected" : ""}`} disabled={saving} onClick={() => updateStatus("partial")}><span><Minus size={18} /></span><strong>50% fulfilled</strong><small>I made some progress</small></button>
          <button className={`status-option option-failed ${currentLog?.status === "failed" ? "selected" : ""}`} disabled={saving} onClick={() => updateStatus("failed")}><span><Circle size={16} /></span><strong>Not completed</strong><small>I did not get to it today</small></button>
        </div>
        {error && <p className="error-message">{error}</p>}
        {saving && <p className="status-saving">Saving check-in...</p>}
      </section>
    </div>}
  </div>;
}
