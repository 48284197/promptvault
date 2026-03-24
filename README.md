# PromptVault - AI视频提示词库

完整的 Next.js 全栈应用，用于采集、管理和运营 AI 生成视频的提示词。

## 功能特性

✅ **完整前端 UI**
- 数据概览 Dashboard
- 提示词库（搜索、过滤、分页）
- 视频素材展示
- 快速录入页面

✅ **后端 API**
- 提示词 CRUD 操作
- OCR 图片识别
- 文件上传
- 搜索和过滤

✅ **数据库**
- PostgreSQL 数据模型
- Prisma ORM

✅ **OCR 识别**
- Tesseract.js 本地识别
- 支持中英文

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

创建 `.env.local` 文件：

```env
DATABASE_URL="postgresql://user:password@localhost:5432/promptvault"
```

### 3. 初始化数据库

```bash
npx prisma db push
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 项目结构

```
src/
├── app/
│   ├── api/
│   │   ├── prompts/          # 提示词 API
│   │   ├── ocr/              # OCR 识别
│   │   └── upload/           # 文件上传
│   ├── (pages)/
│   │   ├── page.tsx          # 首页 Dashboard
│   │   ├── prompts/          # 提示词库
│   │   ├── videos/           # 视频素材
│   │   ├── upload/           # 录入页面
│   │   └── ...
│   └── layout.tsx
├── components/
│   ├── sidebar.tsx           # 侧边栏
│   ├── prompt-card.tsx       # 提示词卡片
│   └── upload-zone.tsx       # 上传区域
└── lib/
    ├── prisma.ts            # 数据库连接
    └── ocr.ts               # OCR 处理
```

## 部署到 Vercel

### 1. 推送到 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/promptvault.git
git push -u origin main
```

### 2. 连接 Vercel

1. 访问 https://vercel.com
2. 导入 GitHub 仓库
3. 配置环境变量 `DATABASE_URL`
4. 部署

### 3. 配置数据库

推荐使用 Neon（免费 PostgreSQL）：

1. 访问 https://neon.tech
2. 创建项目
3. 复制连接字符串到 Vercel 环境变量

## API 文档

### 获取提示词列表

```bash
GET /api/prompts?search=xxx&aiTool=Sora&page=1&limit=20
```

### 创建提示词

```bash
POST /api/prompts
Content-Type: application/json

{
  "text": "提示词内容",
  "aiTool": "Sora",
  "videoUrl": "https://v.douyin.com/xxx",
  "sourceAccount": "@account",
  "tags": ["视频", "写实"]
}
```

### OCR 识别

```bash
POST /api/ocr
Content-Type: multipart/form-data

file: <image file>
```

## 下一步

- [ ] 集成 OpenAI Vision API（更准确的 OCR）
- [ ] 自动任务调度（Cron）
- [ ] 数据导出（CSV/Excel）
- [ ] 标签管理系统
- [ ] 用户认证
- [ ] 实时通知

## 许可证

MIT
