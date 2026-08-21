const stats = [
  { value: '120+', label: '合作企业' },
  { value: '8', label: '年行业经验' },
  { value: '99.9%', label: '服务可用性' },
  { value: '40%', label: '效率提升' },
]

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__value grad">{s.value}</div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
