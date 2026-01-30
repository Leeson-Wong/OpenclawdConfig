#!/bin/bash

# Clawdbot 配置面板 - Git 操作快速参考

# ===== 项目信息 =====
PROJECT_DIR="/home/admin/clawd/clawdbot-config-panel"
VERSION="1.0.0"

# ===== 基础命令 =====

cd "$PROJECT_DIR"

echo "=========================================="
echo "Clawdbot 配置面板 - Git 快速参考"
echo "=========================================="
echo ""

# 显示当前状态
echo "1. 查看状态:"
echo "   git status"
echo ""

echo "2. 查看提交历史:"
echo "   git log --oneline"
echo ""

echo "3. 查看详细历史:"
echo "   git log --graph --decorate"
echo ""

# ===== 添加远程仓库 =====

echo "4. 添加远程仓库:"
echo "   git remote add origin https://github.com/your-username/clawdbot-config-panel.git"
echo ""

echo "5. 使用 SSH 添加远程仓库:"
echo "   git remote set-url origin git@github.com:your-username/clawdbot-config-panel.git"
echo ""

echo "6. 查看远程仓库:"
echo "   git remote -v"
echo ""

# ===== 推送代码 =====

echo "7. 首次推送到 GitHub:"
echo "   git push -u origin main"
echo ""

echo "8. 推送到 Gitee:"
echo "   git remote add gitee https://gitee.com/your-username/clawdbot-config-panel.git"
echo "   git push -u gitee main"
echo ""

echo "9. 推送到 GitLab:"
echo "   git remote add gitlab https://gitlab.com/your-username/clawdbot-config-panel.git"
echo "   git push -u gitlab main"
echo ""

# ===== 标签管理 =====

echo "10. 创建版本标签:"
echo "    git tag -a v${VERSION} -m 'Release version ${VERSION}'"
echo ""

echo "11. 推送标签到远程:"
echo "    git push origin v${VERSION}"
echo ""

echo "12. 推送所有标签:"
echo "    git push origin --tags"
echo ""

# ===== 分支管理 =====

echo "13. 创建新分支:"
echo "    git checkout -b feature/your-feature"
echo ""

echo "14. 切换分支:"
echo "    git checkout main"
echo ""

echo "15. 合并分支:"
echo "    git merge feature/your-feature"
echo ""

echo "16. 删除分支:"
echo "    git branch -d feature/your-feature"
echo ""

# ===== 撤销操作 =====

echo "17. 撤销工作区更改:"
echo "    git checkout -- filename"
echo ""

echo "18. 撤销暂存区更改:"
echo "    git reset HEAD filename"
echo ""

echo "19. 撤销最后一次提交:"
echo "    git reset --soft HEAD~1"
echo ""

echo "20. 撤销提交并丢弃更改:"
echo "    git reset --hard HEAD~1"
echo ""

# ===== 实用命令 =====

echo "21. 查看文件更改:"
echo "    git diff"
echo ""

echo "22. 查看已暂存更改:"
echo "    git diff --staged"
echo ""

echo "23. 查看提交详情:"
echo "    git show <commit-hash>"
echo ""

echo "24. 搜索提交历史:"
echo "    git log --grep='keyword'"
echo ""

echo "25. 查看文件历史:"
echo "    git log -- filename"
echo ""

# ===== 打包发布 =====

echo "26. 创建 ZIP 包:"
echo "    cd /home/admin/clawd"
echo "    zip -r clawdbot-config-panel-${VERSION}..zip clawdbot-config-panel/ -x '*/.git/*' '*/node_modules/*' '*/package-lock.json'"
echo ""

echo "27. 创建 TAR 包:"
echo "    cd /home/admin/clawd"
echo "    tar -czf clawdbot-config-panel-${VERSION}.tar.gz --exclude='.git' --exclude='node_modules' clawdbot-config-panel/"
echo ""

# ===== 常用场景 =====

echo "=========================================="
echo "常见场景"
echo "=========================================="
echo ""

echo "场景1: 推送到 GitHub"
echo "   cd $PROJECT_DIR"
echo "   git remote add origin https://github.com/your-username/clawdbot-config-panel.git"
echo "   git push -u origin main"
echo ""

echo "场景2: 提交新更改"
echo "   cd $PROJECT_DIR"
echo "   git add ."
echo "   git commit -m 'feat: add new feature'"
echo "   git push"
echo ""

echo "场景3: 发布新版本"
echo "   cd $PROJECT_DIR"
echo "   git tag -a v${VERSION} -m 'Release version ${VERSION}'"
echo "   git push origin main"
echo "   git push origin v${VERSION}"
echo ""

echo "场景4: 打包分享"
echo "   cd /home/admin/clawd"
echo "   zip -r clawdbot-config-panel-${VERSION}.zip clawdbot-config-panel/ -x '*/.git/*' '*/node_modules/*'"
echo ""

echo "=========================================="
echo "项目路径: $PROJECT_DIR"
echo "当前版本: $VERSION"
echo "=========================================="
