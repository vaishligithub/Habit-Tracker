import { useState } from "react";
import { Plus, X } from "lucide-react";

const colors = ["#6d5dfc", "#24b47e", "#f59e0b", "#ec5a78", "#2587d8"];
export default function HabitForm({ onClose, onSave, busy = false }) {
  const [form, setForm] = useState({ title: "", description: "", frequency: "daily", color: colors[0] });
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal"><div className="modal-heading"><div><p className="eyebrow">MAKE IT YOURS</p><h2>Create a habit</h2></div><button className="icon-button" aria-label="Close" onClick={onClose}><X size={19} /></button></div>
      <form className="habit-form" onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
        <label>Habit name<input required maxLength={80} autoFocus placeholder="e.g. Read for 15 minutes" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
        <label>A little more about it<textarea rows="3" maxLength={240} placeholder="Add a note to keep yourself motivated..." value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
        <label>How often?<select value={form.frequency} onChange={(event) => setForm({ ...form, frequency: event.target.value })}><option value="daily">Every day</option><option value="weekly">Every week</option></select></label>
        <div className="color-field"><span>Choose a color</span><div className="color-options">{colors.map((color) => <button key={color} type="button" aria-label={`Use ${color}`} className={`color-dot ${form.color === color ? "selected" : ""}`} style={{ backgroundColor: color }} onClick={() => setForm({ ...form, color })} />)}</div></div>
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={busy}>{busy ? "Saving..." : "Create habit"} <Plus size={17} /></button></div>
      </form>
    </section>
  </div>;
}
