# 🚀 PromptVault 部署指令卡

## 📍 当前状态

✅ 代码已提交到 Git  
✅ 所有部署文档已生成  
✅ 项目已构建成功  
⏳ 等待部署到 Vercel

---

## 🎯 立即开始部署

### 选项 A：一键部署（推荐）

```bash
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
./deploy.sh
```

### 选项 B：快速部署

```bash
# 1. 创建 GitHub 仓库
gh repo create promptvault --source=. --remote=origin --push --public

# 2. 部署到 Vercel
npm install -g vercel
vercel login
vercel --prod

# 3. 配置数据库
# 访问 https://neon.tech 创建数据库
# 复制连接字符串

# 4. 添加环境变量
vercel env add DATABASE_URL
# 粘贴连接字符串

# 5. 初始化数据库
vercel env pull
npx prisma db push
```

### 选项 C：网页部署

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 配置环境变量
5. 点击 "Deploy"

---

## 📋 部署前检查

- [ ] Node.js 已安装
- [ ] Git 已配置
- [ ] GitHub 账号已创建
- [ ] Vercel 账号已创建

---

## 🔗 必需的链接

| 服务 | 链接 |
|------|------|
| GitHub | https://github.com/new |
| Neon | https://neon.tech |
| Vercel | https://vercel.com |

---

## ⏱️ 预计耗时

- GitHub 仓库：2 分钟
- Neon 数据库：3 分钟
- Vercel 部署：5 分钟
- 环境变量：2 分钟
- 数据库初始化：1 分钟
- **总计：13 分钟**

---

## ✅ 部署完成后

1. 访问 https://promptvault.vercel.app
2. 测试首页
3. 测试上传功能
4. 测试 API

---

## 📚 详细文档

- **QUICK_DEPLOY.md** - 快速参考
- **DEPLOY_STEPS.md** - 分步骤指南
- **DEPLOY_SUMMARY.md** - 完整总结
- **VERCEL_DEPLOY.md** - 详细部署指南

---

**准备好了吗？开始部署吧！🚀**
