# ComfyUI 源码拆解

面向 ComfyUI `0.31.0` / commit `7d11ec31cb700d881fdf2d73731ecde0093b9540` 的中文源码深度拆解。

在线阅读：<https://hanqing.github.io/comfyui-source-notes/>

## 内容

- 系统骨架：启动、aiohttp、WebSocket、PromptQueue、Workflow 与 API Prompt
- 执行引擎：验证、动态拓扑、列表映射、懒执行、异步、运行时子图、缓存
- 模型与采样：checkpoint 检测、ModelPatcher、设备/显存/offload、scheduler/sampler/CFG
- 扩展与边界：V1/V3 节点协议、自定义节点加载、文件/数据库/Assets/安全
- 附录：端到端执行实录、源码地图、路由表、测试地图、术语表

所有源码链接都固定到上述提交，避免上游 `master` 变化导致行号和语义漂移。

## 本地运行

要求 Node.js 22+。

```bash
npm install
npm run dev
```

打开 <http://localhost:3000>。

## 构建

```bash
npm run typecheck
npm run build
```

静态产物位于 `out/`。GitHub Actions 会设置：

```bash
PAGES_BASE_PATH=/comfyui-source-notes
```

从而为 GitHub Pages project site 生成正确的 `basePath` 和资源路径。

## 技术栈

- Next.js 16 App Router
- Nextra 4 / `nextra-theme-docs`
- Pagefind 静态搜索
- GitHub Actions + GitHub Pages

## 文档原则

每个主题尽量包含：具体问题、真实调用链、关键数据结构、固定源码定位、设计取舍、错误边界和可迁移方法。它不是 ComfyUI 官方文档，也不替代上游安装/节点使用说明。

## License

文档与站点代码采用 [MIT License](./LICENSE)。ComfyUI 源码归其原项目与贡献者所有；本仓库只链接和解读固定版本源码。
