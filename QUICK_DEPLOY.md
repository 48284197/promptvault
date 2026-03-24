# 🚀 PromptVault 快速部署参考

## 📋 部署清单

- [ ] GitHub 仓库已创建
- [ ] 代码已推送到 GitHub
- [ ] Neon 数据库已创建
- [ ] DATABASE_URL 已复制
- [ ] Vercel 项目已创建
- [ ] 环境变量已配置
- [ ] 数据库已初始化
- [ ] 应用已上线

---

## ⚡ 快速命令

### 创建 GitHub 仓库
```bash
cd /Users/xuxiweii/.qclaw/workspace/ai-prompt-vault
gh repo create promptvault --source=. --remote=origin --push --public
```

### 部署到 Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

### 配置数据库
```bash
vercel env add DATABASE_URL
# 粘贴 Neon 连接字符串
vercel env pull
npx prisma db push
```

---

## 🔗 重要链接

| 服务 | 链接 |
|------|------|
| GitHub | https://github.com/new |
| Neon | https://neon.tech |
| Vercel | https://vercel.com |
| 应用 | https://promptvault.vercel.app |

---

## 📝 Neon 连接字符串格式

```
postgresql://user:password@host/dbname?sslmode=require
```

---

## 🎯 部署时间

| 步骤 | 耗时 |
|------|------|
| GitHub 仓库 | 2 分钟 |
| Neon 数据库 | 3 分钟 |
| Vercel 部署 | 5 分钟 |
| 环境变量 | 2 分钟 |
| 数据库初始化 | 1 分钟 |
| **总计** | **13 分钟** |

---

## ✅ 验证部署

```bash
# 检查应用
curl https://promptvault.vercel.app

# 检查 API
curl https://promptvault.vercel.app/api/prompts

# 查看日志
vercel logs --follow
```

---

## 🆘 故障排除

| 问题 | 解决方案 |
|------|--------|
| 构建失败 | `vercel logs --follow` |
| 数据库连接失败 | 检查 DATABASE_URL |
| OCR 不工作 | 检查文件大小和格式 |
| 页面 404 | 检查路由配置 |

---

**准备好了吗？开始部署吧！🚀**
