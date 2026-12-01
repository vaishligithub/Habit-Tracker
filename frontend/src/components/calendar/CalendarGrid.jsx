import { useState } from "react";

const formatKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export default function CalendarGrid({ logs = [], onToggle, onSelectDate }) {
  const [visibleDate] = useState(() => new Date());
  const [year, month] = [visibleDate.getFullYear(), visibleDate.getMonth()];
  const firstDay = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const statusByDate = new Map(logs.map(({ date, status }) => [date, status || "complete"]));
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: count }, (_, index) => new Date(year, month, index + 1))];
  const monthLabel = visibleDate.toLocaleDateString("en", { month: "long", year: "numeric" });
  return <section className="calendar-card"><h2 className="calendar-month">{monthLabel}</h2><div className="calendar-grid">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <strong key={day}>{day}</strong>)}{cells.map((date, index) => {
    if (!date) return <span className="calendar-empty" key={`empty-${index}`} />;
    const key = formatKey(date);
    const status = statusByDate.get(key);
    return <button key={key} onClick={() => onSelectDate ? onSelectDate(key) : onToggle?.(key)} aria-label={`${monthLabel} ${date.getDate()}${status ? `, ${status}` : ""}`} className={`calendar-day ${status ? `status-${status}` : ""} ${key === formatKey(new Date()) ? "today" : ""}`}><span>{date.getDate()}</span>{status && <i />}</button>;
  })}</div></section>;
}
