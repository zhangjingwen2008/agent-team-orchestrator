#!/bin/bash
# GitHub推送脚本
# 使用方法: ./push-to-github.sh <your-token>

set -e

TOKEN=$1
USERNAME="zhangjingwen2008"
REPO="agent-team-orchestrator"

if [ -z "$TOKEN" ]; then
    echo "❌ 错误: 需要提供GitHub Personal Access Token"
    echo ""
    echo "获取Token步骤:"
    echo "1. 访问 https://github.com/settings/tokens"
    echo "2. 点击 'Generate new token (classic)'"
    echo "3. 勾选 'repo' 权限"
    echo "4. 生成并复制token"
    echo ""
    echo "使用方法:"
    echo "  ./push-to-github.sh ghp_xxxxxxxxxxxx"
    exit 1
fi

echo "🚀 开始推送到GitHub..."
echo ""

# 配置远程仓库（使用token认证）
echo "=== 配置远程仓库 ==="
git remote remove origin 2>/dev/null || true
git remote add origin "https://${USERNAME}:${TOKEN}@github.com/${USERNAME}/${REPO}.git"

# 验证配置
echo "=== 验证配置 ==="
git remote -v

# 确保分支名为main
echo ""
echo "=== 切换到main分支 ==="
git branch -M main

# 推送
echo ""
echo "=== 推送到GitHub ==="
git push -u origin main

echo ""
echo "✅ 推送成功！"
echo ""
echo "📎 仓库地址: https://github.com/${USERNAME}/${REPO}"
echo ""
echo "接下来可以:"
echo "1. 访问仓库查看代码"
echo "2. 在 openclawmp.cc 关联该仓库"
echo "3. 创建Release发布版本"
