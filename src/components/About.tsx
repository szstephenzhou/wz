const points = [
  '资深工程师团队，平均从业 8 年以上',
  '透明的项目管理与周报交付机制',
  '7×24 小时技术支持与快速响应',
  '按里程碑付费，风险可控',
]

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container about__grid">
        <div className="about__text">
          <span className="pill pill--soft">关于我们</span>
          <h2>值得信赖的技术合作伙伴</h2>
          <p>
            WZ 科技成立于 2018 年，专注于为成长型企业提供端到端的数字化解决方案。
            我们相信技术应当服务于业务价值，因此始终以结果为导向，
            与客户并肩打造可持续演进的系统。
          </p>
          <ul className="checklist">
            {points.map((p) => (
              <li key={p}>
                <span className="check" aria-hidden>
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="about__card">
          <blockquote>
            “WZ 科技帮助我们在三个月内完成了核心系统上云，
            系统稳定性和研发效率都得到了质的飞跃。”
          </blockquote>
          <div className="about__author">
            <div className="avatar" aria-hidden>
              李
            </div>
            <div>
              <strong>李经理</strong>
              <span>某零售集团 CTO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
