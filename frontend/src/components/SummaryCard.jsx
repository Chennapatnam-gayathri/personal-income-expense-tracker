export default function SummaryCard({ title, value, icon: Icon, tone = 'neutral', detail }) {
  return <article className={`summary-card ${tone}`}><div className="summary-icon">{Icon && <Icon size={20} />}</div><div><p>{title}</p><strong>{value}</strong>{detail && <small>{detail}</small>}</div></article>;
}
