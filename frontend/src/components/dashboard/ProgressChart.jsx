import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function ProgressChart({ data = [] }) {
  return <div className="chart-card"><div className="chart-heading"><div><p className="eyebrow">YOUR MOMENTUM</p><h2>Weekly progress</h2></div><span className="chart-legend">Check-ins</span></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}><CartesianGrid stroke="#f0eff5" vertical={false} /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#999aab", fontSize: 11 }} /><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#999aab", fontSize: 10 }} /><Tooltip /><Line type="monotone" dataKey="count" stroke="#6d5dfc" strokeWidth={3} dot={{ fill: "#fff", stroke: "#6d5dfc", strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer></div></div>;
}
