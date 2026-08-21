import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'success'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Demo-only: no backend. Persist submission locally so the flow is verifiable.
    try {
      const stored = JSON.parse(localStorage.getItem('wz_contacts') ?? '[]')
      stored.push({ ...form, at: new Date().toISOString() })
      localStorage.setItem('wz_contacts', JSON.stringify(stored))
    } catch {
      // ignore storage errors in restricted environments
    }
    setStatus('success')
  }

  return (
    <section className="section" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <span className="pill pill--soft">联系我们</span>
          <h2>开启您的数字化之旅</h2>
          <p>留下您的需求，我们的顾问将在一个工作日内与您取得联系。</p>
          <ul className="contact__list">
            <li>📮 hello@wz-tech.example</li>
            <li>📞 400-000-0000</li>
            <li>📍 上海市浦东新区科技园区 88 号</li>
          </ul>
        </div>

        {status === 'success' ? (
          <div className="form form--done" role="status">
            <div className="form__check" aria-hidden>
              ✓
            </div>
            <h3>提交成功！</h3>
            <p>
              感谢 {form.name || '您'} 的咨询，我们已收到您的信息，将尽快与您联系。
            </p>
            <button
              className="btn btn--ghost"
              onClick={() => {
                setForm({ name: '', email: '', message: '' })
                setStatus('idle')
              }}
            >
              再次提交
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>
              姓名
              <input
                type="text"
                required
                value={form.name}
                onChange={update('name')}
                placeholder="您的称呼"
              />
            </label>
            <label>
              邮箱
              <input
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@company.com"
              />
            </label>
            <label>
              需求描述
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={update('message')}
                placeholder="简单描述您的项目或需求…"
              />
            </label>
            <button className="btn" type="submit">
              提交咨询
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
