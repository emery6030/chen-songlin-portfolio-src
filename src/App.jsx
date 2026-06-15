import { useEffect, useRef } from 'react'

/* ─── SVG Doodle Decorations ─── */
const SquigglyLine = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 10 C30 3, 50 17, 80 10 S130 3, 160 10 S190 17, 198 10" stroke="#2d2d2d" strokeWidth="2.5" strokeLinecap="round" opacity="0.2"/>
  </svg>
)

const HandArrow = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 50 C20 30, 40 25, 55 30 S75 40, 85 25" stroke="#2d2d2d" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 4" opacity="0.25"/>
    <path d="M82 18 L90 28 L80 27" stroke="#2d2d2d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.25"/>
  </svg>
)

const CircleDoodle = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="26" stroke="#2d2d2d" strokeWidth="2.5" strokeDasharray="8 5" opacity="0.18"/>
  </svg>
)

const StarDoodle = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4 L24 16 L36 16 L26 23 L30 36 L20 28 L10 36 L14 23 L4 16 L16 16 Z" stroke="#ff4d4d" strokeWidth="2" fill="none" opacity="0.35"/>
  </svg>
)

/* ─── Fade-in on Scroll Hook ─── */
const useFadeIn = () => {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── Section wrapper with fade-in ─── */
const Section = ({ children, className = '', id = '' }) => {
  const ref = useFadeIn()
  return (
    <section ref={ref} id={id} className={`fade-in-section py-16 md:py-24 ${className}`}>
      {children}
    </section>
  )
}

/* ─── Tape / Tack decorators ─── */
const Tape = () => <div className="tape" />
const Tack = () => <div className="thumbtack" />

/* ─── Card Component ─── */
const Card = ({ children, decoration = 'none', className = '', style = {} }) => (
  <div className={`relative bg-white border-2 border-pencil wobbly-md p-6 md:p-8 shadow-hard-sm transition-transform duration-200 hover:rotate-[0.5deg] ${className}`} style={style}>
    {decoration === 'tape' && <Tape />}
    {decoration === 'tack' && <Tack />}
    {children}
  </div>
)

/* ─── Post-it Tag ─── */
const PostitTag = ({ children }) => (
  <div className="inline-block bg-postit border-2 border-pencil wobbly-sm px-4 py-1 text-sm md:text-base font-bold shadow-hard-sm -rotate-2 mb-4"
    style={{ fontFamily: 'var(--font-heading)' }}>
    {children}
  </div>
)

/* ─── Button ─── */
const HandButton = ({ children, variant = 'primary', href, onClick }) => {
  const base = "inline-block border-[3px] border-pencil wobbly-sm px-6 py-3 text-lg font-bold shadow-hard transition-all duration-150 cursor-pointer"
  const primary = "bg-white text-pencil hover:bg-red hover:text-white hover:shadow-[2px_2px_0px_0px_#2d2d2d] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
  const secondary = "bg-muted text-pencil hover:bg-blue hover:text-white hover:shadow-[2px_2px_0px_0px_#2d2d2d] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
  const cls = `${base} ${variant === 'primary' ? primary : secondary}`
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener">{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}

/* ─── Wavy Divider ─── */
const Divider = () => <hr className="dashed-sep my-8 md:my-12" />

/* ═══════════════════════════════════════
    MAIN APP
   ═══════════════════════════════════════ */
export default function App() {
  // ─── Hero ───
  return (
    <div className="min-h-screen">

      {/* ─── NAV ─── */}
      <nav className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <span className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
          陈松林<span className="text-red">.</span>
        </span>
        <div className="flex gap-4 text-base md:text-lg">
          {['教育', '实习', '技能'].map(label => (
            <a key={label} href={`#${label}`}
              className="scribble-underline hover:text-red transition-colors duration-200">
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <Section id="hero" className="pb-8 md:pb-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text side */}
          <div className="order-2 md:order-1 -rotate-1">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              嗨，我是<br />
              <span className="text-red">陈松林</span>
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed mb-2 opacity-90">
              香港大学在读 · 用户运营 & 策略运营
            </p>
            <p className="text-lg md:text-xl leading-relaxed mb-6 opacity-70">
              用数据驱动增长，用创意点亮运营 ✏️
            </p>
            <div className="flex flex-wrap gap-4">
              <HandButton href="mailto:1073453913@qq.com">联系我 ✉️</HandButton>
              <HandButton variant="secondary" href="tel:+8618359888781">打电话 📞</HandButton>
            </div>
          </div>

          {/* Photo side */}
          <div className="order-1 md:order-2 flex justify-center rotate-1">
            <div className="relative">
              {/* Long elliptical photo with edge fade */}
              <div className="w-64 md:w-80 aspect-[3/4] photo-mask border-[3px] border-pencil wobbly-lg shadow-hard-lg overflow-hidden bg-muted">
                <img src="/csl.JPG" alt="陈松林生活照" className="w-full h-full object-cover" />
              </div>
              {/* Decorative elements */}
              <StarDoodle className="absolute -top-6 -right-8 w-12 h-12 animate-float" />
              <CircleDoodle className="absolute -bottom-4 -left-6 w-10 h-10 animate-float-delay" />
            </div>
          </div>
        </div>

        {/* Hand-drawn arrow pointing down (desktop only) */}
        <div className="hidden md:flex justify-center mt-8">
          <svg viewBox="0 0 40 60" className="w-8 h-12 opacity-20 animate-bounce-slow" fill="none">
            <path d="M20 5 L20 45 M10 35 L20 48 L30 35" stroke="#2d2d2d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </Section>

      {/* ─── QUICK STATS ─── */}
      <Section>
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white border-2 border-pencil wobbly-md p-8 md:p-12 shadow-hard-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: '3', label: '段实习经历' },
              { num: '25%', label: '重点账号月均播放量提升' },
              { num: '2.5%', label: 'CTR提升至' },
              { num: '6.5', label: '雅思分数' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center -rotate-[1deg]" style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (0.5 + i * 0.3)}deg)` }}>
                <span className="text-3xl md:text-5xl font-black text-red" style={{ fontFamily: 'var(--font-heading)' }}>{s.num}</span>
                <span className="text-sm md:text-base opacity-70 mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── EDUCATION ─── */}
      <Section id="教育">
        <div className="max-w-5xl mx-auto px-6">
          <PostitTag>📚 </PostitTag>
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            教育背景
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card decoration="tack" className="-rotate-1">
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>香港大学</h3>
              <p className="text-red font-bold text-lg mb-1">QS 11 🏆</p>
              <p className="text-base opacity-80">文学院 · 香港史</p>
              <p className="text-sm opacity-60 mt-2">2025.09 — 2026.11</p>
              <Divider />
              <p className="text-sm opacity-70">体育史</p>
              <p className="text-sm opacity-70">法律史</p>
              <p className="text-sm opacity-70">Bricks and Mortality:Colonial Power and the Development of Hospitals in Early Hong Kong（1842-1941）</p>
            </Card>
            <Card decoration="tape" className="rotate-1">
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>湘潭大学</h3>
              <p className="text-blue font-bold text-lg mb-1">双一流 🎓</p>
              <p className="text-base opacity-80">哲学与历史文化学院 · 历史学</p>
              <p className="text-sm opacity-60 mt-2">2021.09 — 2025.06</p>
              <Divider />
              <p className="text-sm opacity-70">外研社杯全国英语阅读大赛三等奖</p>
              <p className="text-sm opacity-70">基础学科奖学金 × 2</p>
              <p className="text-sm opacity-70">校艺术团干事 · 新生班主任助理</p>
            </Card>
          </div>
        </div>
      </Section>

      {/* ─── EXPERIENCE ─── */}
      <Section id="实习">
        <div className="max-w-5xl mx-auto px-6">
          <PostitTag>💼 实习经历</PostitTag>
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            用户运营 & 策略运营
          </h2>

          {/* Sina Weibo */}
          <Card decoration="tack" className="mb-6 -rotate-[0.5deg]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                新浪微博
              </h3>
              <span className="text-base opacity-60 -rotate-2">2026.02 — 2026.04</span>
            </div>
            <p className="text-red font-bold text-lg mb-4">用户运营实习生 · 搞笑幽默垂类</p>
            <div className="space-y-3 text-base md:text-lg leading-relaxed">
              <p>
                <span className="font-bold">资源投放效率</span> — 建立资源使用效率评估模型（CTR / 互动率 / 涨粉率），
                日均处理申请 <span className="text-red font-bold">30+</span> 条，将平均 CTR 从 1.2% 提升至 <span className="text-red font-bold">2.5%</span>，资源浪费率降低 <span className="text-red font-bold">40%</span>。
              </p>
              <p>
                <span className="font-bold">分层运营</span> — 从 800+ 博主中筛选 30 个重点账号，建立头部/腰部/潜力分层标签，推动月均播放量增长 <span className="text-red font-bold">25%</span>。
              </p>
              <p>
                <span className="font-bold">站外引入</span> — 主动拓展抖音、B站、小红书等平台优质创作者，定向私信 + 价值包装引入站外博主。
              </p>
              <p>
                <span className="font-bold">视觉产出</span> — 独立制作活动海报 10+ 张，使用 Photoshop 完成博主战报与资源位配图。
              </p>
            </div>
          </Card>

          {/* TCL */}
          <Card decoration="tape" className="mb-6 rotate-[0.5deg]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                TCL 实业控股
              </h3>
              <span className="text-base opacity-60 rotate-1">2025.11 — 2026.01</span>
            </div>
            <p className="text-blue font-bold text-lg mb-4">产品运营实习生 · 招聘系统</p>
            <div className="space-y-3 text-base md:text-lg leading-relaxed">
              <p>
                <span className="font-bold">产品测试与运营</span> — 参与招聘工作台全流程设计、测试与上线，测试 AI 简历筛选功能准确度，辅助 AI 功能上线落地。
              </p>
              <p>
                <span className="font-bold">宣传方案</span> — 撰写 Banner、宣讲会、答疑等宣传流程，辐射人群超 <span className="text-blue font-bold">2000+</span>。
              </p>
              <p>
                <span className="font-bold">数据分析</span> — 完成招聘系统使用情况稽查表与部门招聘规划表，使用 VLOOKUP 等函数进行数据分析。
              </p>
            </div>
          </Card>

          {/* Meituan */}
          <Card decoration="tack" className="-rotate-[0.3deg]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                美团 (Keemart)
              </h3>
              <span className="text-base opacity-60 -rotate-1">2025.08 — 2025.10</span>
            </div>
            <p className="text-red font-bold text-lg mb-4">海外业务内容策略运营实习生 · 沙特站</p>
            <div className="space-y-3 text-base md:text-lg leading-relaxed">
              <p>
                <span className="font-bold">AI辅助内容SOP</span> — 设计 ChatGPT+美图秀秀内容生产流程，单条内容成本降低 <span className="text-red font-bold">65%</span>，供给产能从 12 条/周提升至 <span className="text-red font-bold">35+ 条/周</span>。
              </p>
              <p>
                <span className="font-bold">数据驱动转化</span> — 用数据透视表诊断主图点击率瓶颈，提出场景化主图+本地化文案策略，核心品类转化率提升 <span className="text-red font-bold">12%</span>。
              </p>
              <p>
                <span className="font-bold">卖点策略</span> — 通过用户评论情感分析，制定"核心-差异化-信任"三层卖点策略，输出品类内容优化手册。
              </p>
            </div>
          </Card>

          {/* Squiggly connecting line between cards (desktop) */}
          <div className="hidden md:block relative h-4 mt-4">
            <SquigglyLine className="absolute left-0 right-0 top-0 w-full h-4" />
          </div>
        </div>
      </Section>

      {/* ─── PROJECT ─── */}
      <Section>
        <div className="max-w-5xl mx-auto px-6">
          <PostitTag>🔬 项目经历</PostitTag>
          <Card decoration="tape" className="rotate-1 max-w-2xl">
            <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              湘潭大学市场调查大赛
            </h3>
            <p className="text-blue font-bold mb-4">组长 · 2022.12 — 2023.03</p>
            <div className="space-y-3 text-base md:text-lg leading-relaxed">
              <p>
                独立牵头从 0 到 1 的调研项目，设计问卷逻辑与分发渠道，覆盖超 <span className="text-red font-bold">2000</span> 样本，协调 4 名组员高效分工。
              </p>
              <p>
                运用描述性统计方法提炼核心发现，撰写结构化研究报告。
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* ─── SKILLS ─── */}
      <Section id="技能">
        <div className="max-w-5xl mx-auto px-6">
          <PostitTag>🛠️ 专业技能</PostitTag>
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            我的工具箱
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: '数据 & 办公',
                icon: '📊',
                items: ['Excel（数据透视表、VLOOKUP）', 'PPT', 'Word'],
                rotate: '-rotate-1',
              },
              {
                title: '设计 & 创意',
                icon: '🎨',
                items: ['Photoshop', '海报设计', '视觉物料产出'],
                rotate: 'rotate-1',
              },
              {
                title: '语言',
                icon: '🌍',
                items: ['中文（母语）', '英语（雅思 6.5 · 日常工作语言）'],
                rotate: '-rotate-[0.5deg]',
              },
            ].map((group, i) => (
              <Card key={i} decoration={i === 1 ? 'tack' : 'tape'} className={group.rotate}>
                <div className="text-3xl mb-3">{group.icon}</div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{group.title}</h3>
                <ul className="space-y-2 text-base">
                  {group.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-red mt-0.5">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </Section>

    

      {/* ─── CONTACT FOOTER ─── */}
      <footer className="bg-pencil text-paper py-16 md:py-20 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: '#fdfbf7' }}>
            来聊聊？<span className="text-red">✏️</span>
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-70" style={{ color: '#fdfbf7' }}>
            无论是运营岗位、产品岗位还是别的什么，我都可以聊聊
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <HandButton href="mailto:1073453913@qq.com">邮箱 ✉️</HandButton>
            <HandButton variant="secondary" href="tel:+8618359888781">电话 📞</HandButton>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-base opacity-60" style={{ color: '#fdfbf7' }}>
            <span>微信：18359888781</span>
            <span>·</span>
            <span>邮箱：1073453913@qq.com</span>
            <span>·</span>
            <span>微信号：csllsc666</span>
          </div>
          <div className="mt-8 opacity-40 text-sm" style={{ color: '#fdfbf7' }}>
            用 ✏️ 和 ❤️‍🔥 画的 — Hand-Drawn Style
          </div>
        </div>
      </footer>

    </div>
  )
}
