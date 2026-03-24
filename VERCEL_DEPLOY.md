# 🚀 Vercel 部署指南

## 第一步：创建 GitHub 仓库

### 选项 A：使用 GitHub CLI（推荐）

```bash
# 安装 GitHub CLI（如果还没有）
brew install gh

# 登录 GitHub
gh auth login

# 创建仓库
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
gh repo create promptvault --source=. --remote=origin --push
```

### 选项 B：手动创建

1. 访问 https://github.com/new
2. 仓库名：`promptvault`
3. 描述：`AI video prompt library with Next.js, Prisma, OCR`
4. 选择 Public
5. 点击 "Create repository"

然后运行：
```bash
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
git remote add origin https://github.com/YOUR_USERNAME/promptvault.git
git branch -M main
git push -u origin main
```

---

## 第二步：配置数据库（Neon PostgreSQL）

### 创建免费数据库

1. 访问 https://neon.tech
2. 点击 "Sign Up"
3. 用 GitHub 账号登录（推荐）
4. 创建新项目
5. 复制连接字符串

**连接字符串格式**：
```
postgresql://user:password@host/dbname
```

---

## 第三步：部署到 Vercel

### 方式 1：使用 Vercel CLI（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录 Vercel
vercel login

# 部署
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
vercel

# 按照提示操作：
# 1. Set up and deploy? → Yes
# 2. Which scope? → 选择你的账户
# 3. Link to existing project? → No
# 4. What's your project's name? → promptvault
# 5. In which directory is your code? → ./
# 6. Want to modify these settings before deploying? → Yes
```

### 方式 2：使用 Vercel 网页界面

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 选择 `promptvault` 仓库
5. 配置项目设置
6. 添加环境变量
7. 部署

---

## 第四步：配置环境变量

在 Vercel 项目设置中添加：

```
DATABASE_URL=postgresql://user:password@host/dbname
```

---

## 第五步：初始化数据库

部署完成后，运行数据库迁移：

```bash
# 使用 Vercel CLI
vercel env pull

# 初始化数据库
npx prisma db push
```

---

## 完成！

你的应用现在已部署到 Vercel！

访问：`https://promptvault.vercel.app`

---

## 故障排除

### 部署失败

检查构建日志：
```bash
vercel logs --follow
```

### 数据库连接失败

1. 检查 DATABASE_URL 是否正确
2. 确保 Neon 数据库已创建
3. 运行 `npx prisma db push`

### OCR 不工作

- 确保 Tesseract.js 已安装
- 检查文件上传大小限制

---

## 下一步

- [ ] 配置自定义域名
- [ ] 设置 CI/CD
- [ ] 添加监控和日志
- [ ] 配置备份策略
