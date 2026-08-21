export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden />
      <div className="container hero__inner">
        <span className="pill">🚀 企业数字化转型伙伴</span>
        <h1 className="hero__title">
          用现代技术
          <br />
          驱动企业<span className="grad">持续增长</span>
        </h1>
        <p className="hero__subtitle">
          WZ 科技为企业提供云计算、数据智能与定制化软件开发服务，
          帮助您以更低的成本、更快的速度完成数字化升级。
        </p>
        <div className="hero__actions">
          <a className="btn" href="#contact">
            开始合作
          </a>
          <a className="btn btn--ghost" href="#services">
            了解服务 →
          </a>
        </div>
        <p className="hero__note">已服务 120+ 家企业客户 · 平均交付周期缩短 40%</p>
      </div>
    </section>
  )
}
