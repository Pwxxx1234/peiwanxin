---
name: "git-push"
description: "Git commit and push project to GitHub. Invoke when user asks to commit, push, upload code, or deploy to GitHub."
---

# Git Push Skill

将项目代码提交并推送到 GitHub 远程仓库。

## 远程仓库信息

- **远程地址**: `https://github.com/Pwxxx1234/peiwanxin.git`
- **认证方式**: SSH 公钥（已在 GitHub 配置）
- **默认分支**: `main`

## 执行步骤

### 1. 检查当前状态
```bash
git status
git remote -v
```

### 2. 添加所有变更
```bash
git add -A
```

### 3. 提交（如果有变更）
```bash
git commit -m "feat: update at YYYY-MM-DD"
```

### 4. 检查远程仓库
如果远程不存在：
```bash
git remote add origin https://github.com/Pwxxx1234/peiwanxin.git
```
如果已存在但 URL 不对：
```bash
git remote set-url origin https://github.com/Pwxxx1234/peiwanxin.git
```

### 5. 推送到远程
首次推送（如果远程没有分支）：
```bash
git branch -M main
git push -u origin main
```

后续推送：
```bash
git push
```

### 6. 验证推送
```bash
git log --oneline -5
```

## 注意事项

- 推送到 `https://github.com/Pwxxx1234/peiwanxin.git` 时使用 SSH 地址更稳定：
  `git@github.com:Pwxxx1234/peiwanxin.git`
- 如果 HTTPS 推送失败，自动改用 SSH 重试
- `.env` 和 `node_modules` 应已在 `.gitignore` 中
- 推送前确认 MySQL 数据库凭据未泄露
