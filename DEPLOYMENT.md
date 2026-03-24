# 🚀 PromptVault 部署指南

## 快速部署到 Vercel

### 第一步：准备 GitHub 仓库

```bash
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault

# 初始化 Git
git init
git add .
git commit -m "Initial commit: PromptVault - AI video prompt library"

# 添加远程仓库（替换为你的 GitHub 仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/promptvault.git
git branch -M main
git push -u origin main
```

### 第二步：配置数据库（Neon PostgreSQL）

1. 访问 https://neon.tech
2. 注册并创建新项目
3. 复制连接字符串（格式：`postgresql://user:password@host/dbname`）

### 第三步：部署到 Vercel

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入你的 GitHub 仓库
4. 配置环境变量：
   - `DATABASE_URL`: 粘贴 Neon 连接字符串
5. 点击 "Deploy"

### 第四步：初始化数据库

部署完成后，在 Vercel 的 "Deployments" 中找到你的项目，然后：

```bash
# 在本地运行（或通过 Vercel CLI）
npx prisma db push --skip-generate
```

## 本地开发

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 数据库管理

```bash
# 查看数据库 UI
npm run db:studio

# 推送 Schema 变更
npx prisma db push

# 生成 Prisma 客户端
npx prisma generate
```

## 功能清单

### ✅ 已完成

- [x] 完整的 Next.js 项目结构
- [x] 响应式 UI（Tailwind CSS）
- [x] 数据库 Schema（Prisma）
- [x] API 路由（CRUD）
- [x] OCR 识别（Tesseract.js）
- [x] 文件上传
- [x] 搜索和过滤
- [x] 分页
- [x] 生产构建

### 🔄 可选功能

- [ ] 用户认证（NextAuth.js）
- [ ] 自动任务调度（Cron）
- [ ] 数据导出（CSV/Excel）
- [ ] 标签管理系统
- [ ] 实时通知
- [ ] 高级 OCR（OpenAI Vision API）

## 环境变量

### 必需

```env
DATABASE_URL=postgresql://...
```

### 可选

```env
OPENAI_API_KEY=sk-...  # 用于高级 OCR
NEXT_PUBLIC_API_URL=https://your-domain.com
```

## 故障排除

### 数据库连接失败

```bash
# 检查连接字符串
echo $DATABASE_URL

# 测试连接
npx prisma db execute --stdin < /dev/null
```

### OCR 识别不工作

- 确保上传的是清晰的图片
- 支持格式：JPG, PNG, WebP
- 最大文件大小：5MB

### 构建失败

```bash
# 清除缓存
rm -rf .next node_modules
npm install
npm run build
```

## 性能优化

### 图片优化

使用 Next.js Image 组件：

```tsx
import Image from 'next/image'

<Image
  src="/screenshot.jpg"
  alt="Screenshot"
  width={800}
  height={600}
/>
```

### 数据库查询优化

```typescript
// 使用索引
prisma.prompt.findMany({
  where: { aiTool: 'Sora' },
  orderBy: { createdAt: 'desc' },
  take: 20,
})
```

## 监控和日志

### Vercel 日志

```bash
# 查看实时日志
vercel logs --follow
```

### 数据库日志

```bash
# Prisma 调试
export DEBUG="prisma:*"
npm run dev
```

## 成本估算

| 服务 | 免费额度 | 超出费用 |
|------|--------|--------|
| Vercel | 100GB 带宽/月 | $0.50/GB |
| Neon | 3GB 存储 | $0.15/GB |
| 总计 | 完全免费 | ~$5-10/月 |

## 支持

- 文档：https://docs.openclaw.ai
- GitHub：https://github.com/openclaw/openclaw
- Discord：https://discord.com/invite/clawd
