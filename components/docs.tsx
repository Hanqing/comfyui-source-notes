import type { ReactNode } from 'react'

const SOURCE_COMMIT = '7d11ec31cb700d881fdf2d73731ecde0093b9540'
const SOURCE_ROOT = `https://github.com/comfyanonymous/ComfyUI/blob/${SOURCE_COMMIT}`

type SourceRefProps = {
  file: string
  lines?: string
  note?: string
}

export function SourceRef({ file, lines, note }: SourceRefProps) {
  const normalized = lines?.replace(/^L/, '')
  const anchor = normalized
    ? normalized.includes('-')
      ? `#L${normalized.split('-')[0]}-L${normalized.split('-')[1]}`
      : `#L${normalized}`
    : ''

  return (
    <a className="source-ref" href={`${SOURCE_ROOT}/${file}${anchor}`} target="_blank" rel="noreferrer">
      <span className="source-ref__file">{file}</span>
      {normalized && <span className="source-ref__lines">L{normalized}</span>}
      {note && <span className="source-ref__note">{note}</span>}
    </a>
  )
}

type Card = {
  href: string
  number: string
  title: string
  description: string
  accent?: string
}

export function ChapterGrid({ items }: { items: Card[] }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return (
    <div className="chapter-grid">
      {items.map((item) => (
        <a className="chapter-card" href={`${basePath}${item.href}`} key={item.href}>
          <span className="chapter-card__number" style={{ color: item.accent }}>{item.number}</span>
          <strong>{item.title}</strong>
          <span>{item.description}</span>
        </a>
      ))}
    </div>
  )
}

export function StatGrid({ items }: { items: Array<{ value: string; label: string }> }) {
  return (
    <div className="stat-grid">
      {items.map((item) => (
        <div className="stat" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Trace({ children }: { children: ReactNode }) {
  return <div className="trace">{children}</div>
}

export function Hero() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return (
    <section className="hero">
      <div className="hero__eyebrow"><span /> ComfyUI · Source Code Anatomy</div>
      <h1>把一张节点图，<br /><em>追到最后一次张量运算</em></h1>
      <p>基于 ComfyUI 0.31.0 / 7d11ec3 的中文源码拆解。不是目录导览，而是沿真实请求逐层读懂队列、调度、缓存、模型加载、显存管理与采样循环。</p>
      <div className="hero__actions">
        <a className="button button--primary" href={`${basePath}/guide/reading-path/`}>开始阅读</a>
        <a className="button" href={`${basePath}/appendix/source-map/`}>源码地图</a>
      </div>
      <div className="hero__flow" aria-label="核心调用链">
        <span>Workflow</span><b>→</b><span>API Prompt</span><b>→</b><span>ExecutionList</span><b>→</b><span>ModelPatcher</span><b>→</b><span>Sampler</span>
      </div>
    </section>
  )
}
