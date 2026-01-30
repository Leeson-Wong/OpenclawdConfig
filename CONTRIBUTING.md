# Contributing to Clawdbot Config Panel

感谢你对 Clawdbot 配置面板项目的兴趣！

## 开发环境设置

### 前置要求
- Node.js >= 18.0.0
- npm >= 8.0.0

### 设置步骤

1. Fork 本仓库
2. 克隆你的 fork:
   ```bash
   git clone https://github.com/your-username/clawdbot-config-panel.git
   cd clawdbot-config-panel
   ```

3. 安装依赖:
   ```bash
   npm install
   ```

4. 启动开发服务器:
   ```bash
   npm run dev
   ```

5. 访问 http://localhost:8188

## 开发指南

### 项目结构
```
clawdbot-config-panel/
├── public/              # 前端文件
│   ├── index.html      # 主页面
│   ├── style.css       # 样式表
│   └── app.js          # 前端逻辑
├── server.js           # Express 服务器
├── start.sh           # 快速启动脚本
└── docs/              # 文档
```

### 添加新功能

#### 1. 后端 API (server.js)

添加新的 API 端点:
```javascript
app.get('/api/new-endpoint', async (req, res) => {
  try {
    // 你的逻辑
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### 2. 前端界面 (public/index.html)

添加新的配置区域:
```html
<section id="new-config" class="config-section">
  <div class="form-group">
    <label for="new-input">New Setting</label>
    <input type="text" id="new-input" placeholder="Enter value">
  </div>
</section>
```

#### 3. 前端逻辑 (public/app.js)

添加事件处理:
```javascript
// 在 bindEvents() 函数中添加
elements.newInput.addEventListener('input', handleNewInput);

// 添加处理函数
function handleNewInput(e) {
  // 你的逻辑
}
```

#### 4. 样式 (public/style.css)

添加新样式:
```css
.new-config {
  /* 样式定义 */
}
```

### 添加新通道支持

1. 在 `server.js` 的 `/api/config` GET 端点中添加通道配置读取
2. 在 `/api/config` POST 端点中添加通道配置保存
3. 在 `public/index.html` 中添加通道配置界面
4. 在 `public/app.js` 中添加相关事件处理

### 添加新技能支持

1. 在 `server.js` 的 `/api/config` GET 端点中添加技能配置读取
2. 在 `/api/config` POST 端点中添加技能配置保存
3. 在 `public/index.html` 中添加技能配置界面
4. 在 `public/app.js` 中添加相关事件处理

## 测试

### 手动测试
1. 启动开发服务器: `npm run dev`
2. 在浏览器中访问 http://localhost:8188
3. 测试每个功能:
   - 表单输入
   - 配置保存
   - API 验证
   - 响应式布局

### 测试 API 端点
```bash
# 测试配置读取
curl http://localhost:8188/api/config

# 测试配置保存
curl -X POST http://localhost:8188/api/config \
  -H "Content-Type: application/json" \
  -d '{"bailian":{"apiKey":"test"}}'
```

## 提交规范

### Commit Message 格式

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 类型 (type)
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具链相关

### 示例
```
feat(dingtalk): add custom webhook support

- Add webhook URL configuration field
- Implement webhook event handling
- Update UI with new input field

Closes #123
```

## Pull Request 流程

1. 创建新分支:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. 进行更改并提交:
   ```bash
   git add .
   git commit -m "feat: add your feature"
   ```

3. 推送到你的 fork:
   ```bash
   git push origin feature/your-feature-name
   ```

4. 创建 Pull Request

### PR 要求
- 清晰描述你的更改
- 包含相关 issue 编号（如适用）
- 更新相关文档
- 确保代码符合项目风格
- 测试你的更改

## 代码风格

### JavaScript
- 使用 2 空格缩进
- 使用单引号
- 使用分号
- 函数命名使用 camelCase

### CSS
- 使用 2 空格缩进
- 使用 kebab-case 命名
- 按字母顺序排序属性

### HTML
- 使用 2 空格缩进
- 保持语义化标签
- 使用双引号

## 文档

- 更新 `README.md` 如果有重大更改
- 更新 `CHANGELOG.md` 如果有功能添加/修改
- 为新功能添加注释

## 问题报告

报告 bug 时请包含:
- 问题描述
- 重现步骤
- 预期行为
- 实际行为
- 环境信息 (Node.js 版本, 操作系统)
- 截图（如果适用）

## 行为准则

- 尊重所有贡献者
- 接受建设性批评
- 专注于对社区最好的事情
- 对不同观点保持开放

## 许可

通过向本项目贡献代码，你同意你的贡献将使用 MIT 许可证授权。

## 获取帮助

如有问题，请:
1. 查看现有 issue
2. 搜索文档
3. 在 issue 中提问

---

感谢你的贡献！🎉
