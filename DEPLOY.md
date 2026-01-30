# Clawdbot 配置面板 - 快速部署指南

## 📦 项目文件

```
clawdbot-config-panel/
├── public/
│   ├── index.html          # 主页面
│   ├── style.css           # 样式表
│   └── app.js              # 前端逻辑
├── server.js               # Express 服务器
├── package.json            # 项目依赖
├── start.sh               # 快速启动脚本
├── clawdbot-config.service  # Systemd 服务文件
├── panel.zip              # 原始备份
├── package-lock.json       # 依赖锁定文件
└── README.md              # 详细文档
```

## 🚀 3 分钟快速部署

### 方法1：使用启动脚本（推荐）

```bash
# 1. 复制到部署目录
cp -r /home/admin/clawd/clawdbot-config-panel /opt/clawdbot-config-panel

# 2. 运行启动脚本
cd /opt/clawdbot-config-panel
./start.sh

# 3. 访问配置面板
# 浏览器打开: http://localhost:8188
```

### 方法2：设置为系统服务（开机自启）

```bash
# 1. 复制服务文件
sudo cp /home/admin/clawd/clawdbot-config-panel/clawdbot-config.service /etc/systemd/system/

# 2. 重载 systemd
sudo systemctl daemon-reload

# 3. 启用服务
sudo systemctl enable clawdbot-config

# 4. 启动服务
sudo systemctl start clawdbot-config

# 5. 查看状态
sudo systemctl status clawdbot-config

# 6. 查看日志
sudo journalctl -u clawdbot-config -f
```

### 方法3：手动启动

```bash
# 1. 进入目录
cd /home/admin/clawd/clawdbot-config-panel

# 2. 安装依赖（首次）
npm install

# 3. 启动服务
npm start

# 或使用开发模式
npm run dev
```

## 📋 配置说明

### 百炼模型配置
1. 获取 API Key: https://dashscope.aliyuncs.com/
2. 填写 API Key
3. Base URL: `https://dashscope.aliyuncs.com/compatible-mode/v1`
4. 点击"测试连接"验证

### 通用模型配置
1. 填写模型名称（如：`gpt-4`, `claude-3-opus`）
2. 填写 API Key
3. 填写 Base URL（如：`https://api.openai.com/v1`）
4. 点击"测试连接"验证

### 高德行程助手配置
1. 获取 API Key: https://console.amap.com/
2. 填写 API Key

### 钉钉通道配置
1. 创建钉钉应用: https://open.dingtalk.com/
2. 获取 App Key 和 App Secret
3. 配置私聊策略和群聊策略
4. 启用/禁用通道

### QQ 通道配置
1. 创建 QQ 机器人: https://bots.qq.com/
2. 获取 App ID、Bot Token、Bot Secret
3. 启用/禁用通道

### 飞书通道配置
1. 创建飞书应用: https://open.feishu.cn/
2. 获取 App ID 和 App Secret
3. 启用/禁用通道

## 🌐 反向代理配置（可选）

### Nginx 配置

```nginx
server {
    listen 80;
    server_name config.example.com;

    location / {
        proxy_pass http://127.0.0.1:8188;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Caddy 配置

```caddy
config.example.com {
    reverse_proxy localhost:8188
}
```

## 🔐 安全建议

### 1. 使用 HTTPS
使用 Let's Encrypt 免费证书：

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d config.example.com
```

### 2. 添加 Basic Auth

```nginx
server {
    listen 80;
    server_name config.example.com;

    auth_basic "Restricted";
    auth_basic_user_file /etc/nginx/.htpasswd;

    location / {
        proxy_pass http://127.0.0.1:8188;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

生成密码文件：

```bash
sudo htpasswd -c /etc/nginx/.htpasswd yourusername
```

### 3. 防火墙限制

```bash
# 仅允许特定 IP 访问
sudo ufw allow from 192.168.1.0/24 to any port 8188
sudo ufw deny 8188
```

## 🛠️ 故障排查

### 问题1：端口被占用

```bash
# 查看占用进程
lsof -i:8188

# 终止进程
kill -9 $(lsof -ti:8188)

# 或修改端口
nano server.js  # 修改 PORT 常量
```

### 问题2：权限错误

```bash
# 检查配置文件权限
ls -la ~/.clawdbot/clawdbot.json

# 修复权限
chmod 600 ~/.clawdbot/clawdbot.json
```

### 问题3：服务无法启动

```bash
# 查看详细错误
sudo journalctl -u clawdbot-config -n 50 --no-pager

# 手动测试
cd /opt/clawdbot-config-panel
npm start
```

### 问题4：API Key 验证失败

1. 检查 API Key 是否正确
2. 检查网络连接
3. 检查 Base URL 是否正确
4. 查看浏览器开发者工具 Console

## 📊 监控与日志

### 查看实时日志

```bash
# Systemd 服务
sudo journalctl -u clawdbot-config -f

# 或使用启动脚本（前台运行）
./start.sh
```

### 日志级别

```bash
# 设置为调试模式
NODE_ENV=development node server.js

# 设置为生产模式
NODE_ENV=production node server.js
```

## 🎯 最佳实践

1. **定期备份配置**
   ```bash
   # 备份配置文件
   cp ~/.clawdbot/clawdbot.json ~/.clawdbot/clawdbot.json.backup
   ```

2. **使用版本控制**
   ```bash
   # 初始化 Git 仓库
   cd ~/.clawdbot
   git init
   git add clawdbot.json
   git commit -m "Initial config"
   ```

3. **监控服务健康**
   ```bash
   # 创建健康检查脚本
   curl -f http://localhost:8188/api/config || echo "Service down"
   ```

4. **更新依赖**
   ```bash
   cd /opt/clawdbot-config-panel
   npm update
   npm audit fix
   ```

## 🔗 相关链接

- **Clawdbot 文档**: https://docs.clawd.bot
- **OpenClaw 仓库**: https://github.com/openclaw/openclaw
- **百炼平台**: https://dashscope.aliyuncs.com/
- **高德开放平台**: https://console.amap.com/
- **钉钉开放平台**: https://open.dingtalk.com/
- **QQ 机器人**: https://bots.qq.com/
- **飞书开放平台**: https://open.feishu.cn/

## 💡 提示

- 首次启动会自动安装依赖
- 启动脚本会检查端口占用并自动处理
- 配置保存后会自动重载 Clawdbot
- API Key 验证失败时会显示错误信息
- 密码字段支持显示/隐藏切换

## 📞 技术支持

如有问题，请：
1. 查看本文档的故障排查部分
2. 检查服务日志
3. 查看浏览器开发者工具 Console
4. 参考详细文档：`README.md`

---

**部署完成！** 🎉

配置面板现在可以在任何 Linux 服务器上部署和使用了。
