import type { Metadata } from 'next'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './styles.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  title: {
    default: 'ComfyUI 源码拆解',
    template: '%s · ComfyUI 源码拆解'
  },
  description: '从请求、执行图、缓存、模型加载、显存管理到采样循环，系统拆解 ComfyUI 0.31.0。',
  metadataBase: new URL('https://hanqing.github.io/comfyui-source-notes/'),
  icons: [{ rel: 'icon', url: `${basePath}/favicon.svg` }]
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const navbar = (
    <Navbar
      logo={<span className="brand"><span className="brand__mark">C</span><span>ComfyUI 源码拆解</span></span>}
      logoLink="/"
      projectLink="https://github.com/Hanqing/comfyui-source-notes"
      chatLink="https://github.com/comfyanonymous/ComfyUI"
    />
  )
  const footer = (
    <Footer>
      <span>面向 ComfyUI 0.31.0 / 7d11ec3 · 文档采用 MIT License</span>
    </Footer>
  )

  return (
    <html lang="zh-CN" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 266, saturation: 82 }} />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/Hanqing/comfyui-source-notes/tree/main"
          footer={footer}
          editLink="在 GitHub 上编辑此页"
          feedback={{ content: '发现问题？提交反馈' }}
          toc={{ backToTop: '回到顶部', title: '本页目录' }}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
