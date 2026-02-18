# 个人日常管理系统

一个极简的个人日程管理工具，支持语音输入、智能识别日期、待办顺延等功能。

## 功能特性

- **极简输入**：语音识别、文字输入、粘贴文本
- **智能识别**：自动解析"明天9点跑步"等自然语言
- **待办顺延**：未完成任务自动顺延至下一天
- **分类管理**：工作、运动、学习、生活（可自定义）
- **正向激励**：完成时弹出随机激励语
- **数据统计**：完成率、打卡次数可视化

## 快速开始

### 前端（React）

```bash
cd frontend
npm start
```

访问 http://localhost:3000

### 后端（Node.js）

```bash
cd backend
npm install
npm start
```

服务器运行在 http://localhost:5000

## 技术栈

- 前端：React + TypeScript + PWA
- 后端：Node.js + Express
- 数据库：MongoDB

## 项目结构

```
daily-manager/
├── frontend/          # React前端
│   ├── src/
│   │   ├── components/   # 组件
│   │   ├── hooks/        # 自定义Hook
│   │   ├── pages/        # 页面
│   │   └── utils/        # 工具函数
│   └── public/           # 静态资源
└── backend/           # Node.js后端
    └── src/
        ├── models/       # 数据模型
        ├── routes/       # API路由
        └── middleware/   # 中间件
```

## 部署

### 前端（Vercel）

1. 推送代码到GitHub
2. 在Vercel中导入仓库
3. 自动部署

### 后端（Railway/Render）

1. 推送backend目录到GitHub
2. 在Railway中导入
3. 配置环境变量（MONGODB_URI, JWT_SECRET）

### MongoDB Atlas

1. 创建免费集群
2. 获取连接字符串
3. 填入后端环境变量
