export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden>
            WZ
          </span>
          <span className="brand__name">WZ 科技</span>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} WZ 科技（示例）. 保留所有权利。
        </p>
        <div className="footer__links">
          <a href="#services">服务</a>
          <a href="#about">关于</a>
          <a href="#contact">联系</a>
        </div>
      </div>
    </footer>
  )
}
