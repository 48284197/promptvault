# 📋 PromptVault Vercel 部署步骤

## 🎯 部署流程（总耗时：15 分钟）

### 第一步：准备 GitHub 仓库（5 分钟）

#### 方式 A：使用 GitHub CLI（推荐）

```bash
# 1. 安装 GitHub CLI
brew install gh

# 2. 登录 GitHub
gh auth login

# 3. 创建仓库并推送
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
gh repo create promptvault --source=. --remote=origin --push --public
```

#### 方式 B：手动创建

```bash
# 1. 访问 https://github.com/new
# 2. 创建仓库 "promptvault"
# 3. 复制 HTTPS 链接

# 4. 推送代码
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
git remote add origin https://github.com/YOUR_USERNAME/promptvault.git
git branch -M main
git push -u origin main
```

✅ **完成**：代码已推送到 GitHub

---

### 第二步：创建 Neon 数据库（3 分钟）

1. 访问 https://neon.tech
2. 点击 "Sign Up"
3. 用 GitHub 账号登录
4. 创建新项目
5. 复制连接字符串

**连接字符串示例**：
```
postgresql://neondb_owner:abcdef123456@ep-cool-lake-12345.us-east-1.neon.tech/neondb?sslmode=require
```

✅ **完成**：数据库已创建

---

### 第三步：部署到 Vercel（5 分钟）

#### 方式 A：使用 Vercel CLI（推荐）

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
vercel --prod

# 4. 按照提示操作
# - Set up and deploy? → Yes
# - Which scope? → 选择你的账户
# - Link to existing project? → No
# - What's your project's name? → promptvault
# - In which directory is your code? → ./
# - Want to modify these settings before deploying? → Yes
```

#### 方式 B：使用 Vercel 网页界面

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 选择 `promptvault` 仓库
5. 点击 "Import"
6. 配置项目设置
7. 点击 "Deploy"

✅ **完成**：应用已部署到 Vercel

---

### 第四步：配置环境变量（2 分钟）

#### 在 Vercel 中添加环境变量

1. 访问 https://vercel.com/dashboard
2. 选择 `promptvault` 项目
3. 点击 "Settings"
4. 点击 "Environment Variables"
5. 添加新变量：
   - **Name**: `DATABASE_URL`
   - **Value**: 粘贴 Neon 连接字符串
6. 点击 "Save"
7. 重新部署

```bash
# 或使用 CLI
vercel env add DATABASE_URL
# 粘贴连接字符串
```

✅ **完成**：环境变量已配置

---

### 第五步：初始化数据库（1 分钟）

```bash
# 拉取环境变量
vercel env pull

# 初始化数据库
npx prisma db push

# 按照提示操作
# - Do you want to continue? → yes
```

✅ **完成**：数据库已初始化

---

## 🎉 部署完成！

你的应用现在已上线！

### 访问你的应用

```
https://promptvault.vercel.app
```

或者你的自定义域名（如果已配置）

---

## ✅ 验证部署

### 1. 检查首页
访问 https://promptvault.vercel.app

应该看到：
- ✅ Dashboard 页面
- ✅ 统计卡片
- ✅ 侧边栏导航

### 2. 测试 API
```bash
curl https://promptvault.vercel.app/api/prompts
```

应该返回：
```json
{
  "data": [],
  "pagination": {
    "total": 0,
    "page": 1,
    "limit": 20,
    "pages": 0
  }
}
```

### 3. 测试上传页面
访问 https://promptvault.vercel.app/upload

应该看到：
- ✅ 上传区域
- ✅ 表单字段
- ✅ 提交按钮

---

## 🔧 常见问题

### Q: 部署失败，显示 "Build failed"

**A**: 检查构建日志
```bash
vercel logs --follow
```

常见原因：
- 环境变量未配置
- 依赖包版本冲突
- TypeScript 类型错误

### Q: 数据库连接失败

**A**: 检查以下几点
1. DATABASE_URL 是否正确
2. Neon 数据库是否已创建
3. 运行 `npx prisma db push`

### Q: OCR 识别不工作

**A**: 
- 确保上传的是清晰的图片
- 支持格式：JPG, PNG, WebP
- 最大文件大小：5MB

### Q: 如何更新代码？

**A**: 
```bash
# 本地修改代码
git add .
git commit -m "Update: ..."
git push origin main

# Vercel 会自动重新部署
```

---

## 📊 部署后的监控

### 查看部署日志
```bash
vercel logs --follow
```

### 查看部署历史
```bash
vercel ls
```

### 查看项目信息
```bash
vercel projects ls
```

---

## 🚀 下一步

### 立即可做
- [ ] 测试所有功能
- [ ] 配置自定义域名
- [ ] 设置 GitHub Actions CI/CD

### 短期计划
- [ ] 添加用户认证
- [ ] 集成 OpenAI Vision API
- [ ] 实现数据导出

### 长期计划
- [ ] 移动应用
- [ ] 浏览器扩展
- [ ] AI 推荐系统

---

## 📞 获取帮助

- **Vercel 文档**：https://vercel.com/docs
- **Next.js 文档**：https://nextjs.org/docs
- **Prisma 文档**：https://www.prisma.io/docs
- **Neon 文档**：https://neon.tech/docs

---

**部署完成！🎉**
