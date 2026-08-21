const services = [
  {
    icon: '☁️',
    title: '云计算架构',
    desc: '基于公有云与混合云的高可用架构设计、迁移与运维，弹性伸缩，按需付费。',
  },
  {
    icon: '📊',
    title: '数据智能',
    desc: '数据平台建设、实时分析与 AI 应用落地，让数据成为可执行的商业洞察。',
  },
  {
    icon: '🛠️',
    title: '定制化开发',
    desc: '从需求梳理到上线交付的全流程敏捷开发，打造贴合业务的软件系统。',
  },
  {
    icon: '🔐',
    title: '安全与合规',
    desc: '等保合规咨询、安全加固与持续监控，全方位守护企业数字资产。',
  },
  {
    icon: '⚙️',
    title: 'DevOps 咨询',
    desc: 'CI/CD 流水线、自动化测试与可观测性体系，显著提升研发效能。',
  },
  {
    icon: '🤝',
    title: '技术托管',
    desc: '专属技术团队长期驻场或远程托管，成为您可靠的技术合伙人。',
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section__head">
          <span className="pill pill--soft">我们的服务</span>
          <h2>一站式企业技术服务</h2>
          <p>覆盖从基础设施到业务应用的完整技术栈，助力企业稳健增长。</p>
        </div>
        <div className="cards">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <div className="card__icon" aria-hidden>
                {s.icon}
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
