#!/bin/bash

# PromptVault Vercel 自动部署脚本

set -e

echo "🚀 PromptVault - Vercel 部署助手"
echo "=================================="
echo ""

# 检查 Git
if ! command -v git &> /dev/null; then
    echo "❌ Git 未安装"
    exit 1
fi

# 检查 GitHub CLI
if ! command -v gh &> /dev/null; then
    echo "⚠️  GitHub CLI 未安装"
    echo "请访问 https://cli.github.com 安装"
    exit 1
fi

# 检查 Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "📦 安装 Vercel CLI..."
    npm install -g vercel
fi

echo "✓ 所有工具已就绪"
echo ""

# 第一步：创建 GitHub 仓库
echo "📝 第一步：创建 GitHub 仓库"
echo "---"

if [ -z "$(git config user.name)" ]; then
    echo "❌ Git 未配置"
    echo "请运行："
    echo "  git config --global user.name 'Your Name'"
    echo "  git config --global user.email 'your@email.com'"
    exit 1
fi

# 检查是否已有远程仓库
if git remote get-url origin &> /dev/null; then
    echo "✓ 已有远程仓库"
    REPO_URL=$(git remote get-url origin)
    echo "  $REPO_URL"
else
    echo "创建新的 GitHub 仓库..."
    read -p "输入仓库名 (默认: promptvault): " REPO_NAME
    REPO_NAME=${REPO_NAME:-promptvault}
    
    gh repo create $REPO_NAME --source=. --remote=origin --push --public
    echo "✓ 仓库已创建"
fi

echo ""

# 第二步：配置 Vercel
echo "🔧 第二步：配置 Vercel"
echo "---"

# 检查 Vercel 登录
if [ ! -f ~/.vercel/auth.json ]; then
    echo "请登录 Vercel..."
    vercel login
fi

echo "✓ Vercel 已登录"
echo ""

# 第三步：部署
echo "🚀 第三步：部署到 Vercel"
echo "---"

read -p "是否继续部署? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    vercel --prod
    echo ""
    echo "✓ 部署完成！"
    echo ""
    
    # 获取部署 URL
    VERCEL_URL=$(vercel ls --json | jq -r '.[0].url')
    echo "访问你的应用："
    echo "  https://$VERCEL_URL"
else
    echo "部署已取消"
    exit 0
fi

echo ""

# 第四步：配置数据库
echo "🗄️  第四步：配置数据库"
echo "---"

read -p "是否配置数据库? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "请访问 https://neon.tech 创建数据库"
    echo "然后在 Vercel 项目设置中添加 DATABASE_URL 环境变量"
    echo ""
    read -p "按 Enter 继续..."
    
    # 拉取环境变量
    vercel env pull
    
    # 初始化数据库
    npx prisma db push
    
    echo "✓ 数据库已初始化"
fi

echo ""
echo "🎉 部署完成！"
echo ""
echo "后续步骤："
echo "1. 访问你的应用"
echo "2. 测试所有功能"
echo "3. 配置自定义域名（可选）"
echo "4. 设置 CI/CD（可选）"
