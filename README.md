# 我的作品集（Vue3 + TypeScript + CSS 动画）

## 功能特性
- 单页作品集（Hero / 关于 / 技能 / 经历 / 项目 / 联系 / AI）
- 移动端优先的响应式布局
- 5+ 处 CSS 动画：
  - Hero 渐变背景流动
  - 区块滚动进入动效（`v-reveal` + `IntersectionObserver`）
  - 卡片 hover 浮起
  - 技能条填充动画
  - 头像轻微漂浮
  - AI 助手

## 技术栈
- Vite + Vue 3 + TypeScript
- 原生 CSS 动画（`keyframes` / `transition` / `transform`）

## 本地运行
```bash
npm i
npm run dev
```

## 部署（Vercel）
- AI：在 Vercel 环境变量中配置 `DEEPSEEK_API_KEY`
- 接口：`/api/chat`（见 `api/chat.ts`）
