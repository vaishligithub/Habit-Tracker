export default function StatCard({ icon: Icon, label, value, caption, color = "purple" }) {
  return <article className="summary-card"><div className="summary-top"><span>{label}</span><span className={`summary-icon ${color}`}><Icon size={18} /></span></div><div className="summary-value">{value}</div><p className="summary-foot">{caption}</p></article>;
}
