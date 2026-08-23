#!/bin/bash
# GitHub Pages 自动部署脚本

set -e

REPO_NAME="natal-chart"
REMOTE_URL=""

echo "================================"
echo "  星盘查询器 GitHub Pages 部署"
echo "================================"
echo ""

# 检查 git
if ! command -v git &> /dev/null; then
    echo "❌ 未找到 git，请先安装"
    exit 1
fi

# 获取 GitHub 用户名
read -p "请输入你的 GitHub 用户名: " GH_USER
if [ -z "$GH_USER" ]; then
    echo "❌ 用户名不能为空"
    exit 1
fi

# 设置远程仓库
REMOTE_URL="https://github.com/${GH_USER}/${REPO_NAME}.git"

# 检查远程是否已存在
if git remote get-url origin &> /dev/null; then
    echo "⚠️  远程仓库已存在，更新为 ${REMOTE_URL}"
    git remote set-url origin "$REMOTE_URL"
else
    git remote add origin "$REMOTE_URL"
fi

echo ""
echo "📋 请按以下步骤操作："
echo ""
echo "1. 访问 https://github.com/new"
echo "   创建仓库：${REPO_NAME}"
echo "   （不要初始化 README，保持为空仓库）"
echo ""
echo "2. 创建完成后，按回车继续..."
read -r

echo ""
echo "🚀 正在推送代码..."
git push -u origin main || git push -u origin master

echo ""
echo "✅ 代码已推送！"
echo ""
echo "3. 访问 https://github.com/${GH_USER}/${REPO_NAME}/settings/pages"
echo "   Branch: 选择 main → 点击 Save"
echo ""
echo "4. 等待 1-2 分钟后访问："
echo "   https://${GH_USER}.github.io/${REPO_NAME}/"
echo ""
