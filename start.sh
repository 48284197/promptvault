#!/bin/bash

# PromptVault 快速启动脚本

set -e

echo "🦞 PromptVault - AI 视频提示词库"
echo "=================================="
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装"
    exit 1
fi

echo "✓ Node.js $(node -v)"
echo "✓ npm $(npm -v)"
echo ""

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    echo ""
fi

# 检查 .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local 不存在"
    echo "请复制 .env.local.example 并填入 DATABASE_URL"
    echo ""
    echo "命令："
    echo "  cp .env.local.example .env.local"
    echo "  # 编辑 .env.local，填入数据库连接字符串"
    echo ""
    exit 1
fi

# 初始化数据库
echo "🗄️  初始化数据库..."
npx prisma db push --skip-generate || true
echo ""

# 启动开发服务器
echo "🚀 启动开发服务器..."
echo "访问 http://localhost:3000"
echo ""

npm run dev
