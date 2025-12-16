import type { Profile } from "../types/profile";

export const profile: Profile = {
  name: "鲨鱼",
  tagline: "前端 / 全栈成长中 · 喜欢把产品做成能用的东西",
  location: "上海（远程）",
  email: "syy000000000@outlook.com",
  socials: [{ label: "GitHub", href: "https://github.com/syy-ex" }],

  about: {
    intro:
      "我关注“体验 + 交付”。喜欢把模糊需求拆成可执行任务，用清晰的结构、可维护的组件和数据驱动的内容，快速做出可演示版本，再迭代优化。",
    tags: ["Vue3", "TypeScript", "CSS 动画", "Vite", "产品思维", "AI 工具"]
  },

  skills: [
    { name: "JavaScript", level: 75, note: "异步 / 模块化 / DOM" },
    { name: "TypeScript", level: 55, note: "类型建模 + Props 类型" },
    { name: "Vue 3", level: 55, note: "组件化 + ref/reactive + v-for" },
    { name: "HTML/CSS", level: 70, note: "响应式 + 动效" },
    { name: "工程化", level: 55, note: "Vite / 规范提交" }
  ],

  experiences: [
    {
      title: "校园项目：QQ 群消息 → 待办助手",
      org: "个人项目",
      time: "2025",
      highlights: [
        "把群消息解析成结构化待办（时间/地点/人物/事项）",
        "优先解决“消息多且乱、容易忘”的真实痛点",
        "计划接入 AI 进行语义抽取与自动提醒"
      ]
    }
  ],

  projects: [
    {
      name: "实时聊天室（Socket）",
      desc: "支持多房间、实时消息、基础用户体验优化。",
      tech: ["Node.js", "WebSocket", "HTML/CSS/JS"],
      repo: "https://github.com/syy-ex/chat-demo"
    },
    {
      name: "本作品集（Vue3 + TS）",
      desc: "单页展示，区块进入动画、技能条动画、响应式适配，可部署到 Vercel。",
      tech: ["Vue3", "TypeScript", "CSS Animation", "Vite"]
    }
  ]
};
