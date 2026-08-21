# wz

公司网站 — WZ 科技官网（示例）。

一个基于 **Vite + React + TypeScript** 的现代企业官网单页应用，包含首页、服务、关于我们与联系表单等模块。

## 环境要求

- Node.js 20+（推荐 22）
- npm 10+

## 快速开始

```bash
npm install       # 安装依赖
npm run dev       # 启动开发服务器 (http://localhost:5173)
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器（端口 5173，监听 0.0.0.0） |
| `npm run build` | 类型检查并构建生产版本到 `dist/` |
| `npm run preview` | 本地预览生产构建（端口 4173） |
| `npm run lint` | 运行 ESLint 检查 |

## 目录结构

```
├── index.html            # 入口 HTML
├── src/
│   ├── main.tsx          # 应用入口
│   ├── App.tsx           # 页面组装
│   ├── index.css         # 全局样式
│   └── components/       # 页面模块（导航、Hero、服务、关于、联系、页脚）
├── .cursor/environment.json  # Cloud Agent 开发环境配置
└── vite.config.ts
```

## Cloud Agent 环境

`.cursor/environment.json` 定义了 Cloud Agent 的开发环境：安装依赖（`npm install`）并在名为 `dev` 的终端中运行开发服务器（`npm run dev`），暴露 5173 端口。
