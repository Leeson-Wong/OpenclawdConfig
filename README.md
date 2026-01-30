# Clawdbot 配置面板

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-stable-success.svg)

**一个用于配置 Clawdbot/OpenClaw 的 Web 配置面板，支持模型、技能和通道的可视化配置**

[功能特性](#-功能特性) • [快速开始](#-快速开始) • [文档](#-文档) • [贡献](#-贡献)

</div>

## 功能特性

### 模型设置
- ✅ 百炼大模型配置（阿里云 Qwen）
  - API Key 配置
  - Base URL 配置
  - API Key 验证测试
- ✅ 通用模型配置（OpenAI 兼容）
  - 自定义模型名称
  - API Key 配置
  - Base URL 配置
  - API Key 验证测试
- ✅ 模型切换（百炼 ↔ 通用）

### 技能设置
- ✅ 高德行程助手配置
  - API Key 配置
  - 密钥显示/隐藏

### 通道设置
- ✅ 钉钉通道
  - 启用/禁用
  - App Key 配置
  - App Secret 配置（可显示/隐藏）
  - 私聊策略（开放/关闭/仅允许列表）
  - 群聊策略（开放/关闭/仅允许列表）
- ✅ QQ 通道
  - 启用/禁用
  - 应用 ID（appId）配置
  - Bot Token 配置（可显示/隐藏）
  - Bot Secret 配置（可显示/隐藏）
- ✅ 飞书通道
  - 启用/禁用
  - 应用 ID（appId）配置
  - App Secret 配置（可显示/隐藏）

### 界面特性
- ✅ 中文界面
- ✅ 响应式设计
- ✅ 左侧导航栏
- ✅ 分区域配置
- ✅ 密码显示/隐藏切换
- ✅ 连接测试功能
- ✅ 配置保存/重置
- ✅ Toast 通知提示
- ✅ 配置状态显示

## 技术栈

- **后端**: Node.js + Express
- **前端**: 原生 HTML + CSS + JavaScript
- **配置文件**: `~/.clawdbot/clawdbot.json`

## 安装部署

### 1. 克隆或下载项目

```bash
# 方式1：从现有目录复制
cp -r /path/to/clawdbot-config-panel /opt/clawdbot-config-panel

# 方式2：创建新目录
mkdir -p /opt/clawdbot-config-panel
cd /opt/clawdbot-config-panel
```

### 2. 安装依赖

```bash
cd /opt/clawdbot-config-panel
npm install
```

### 3. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

服务将在 `http://localhost:8188` 启动。

### 4. 设置为系统服务（推荐）

创建 systemd 服务文件：

```bash
sudo nano /etc/systemd/system/clawdbot-config.service
```

添加以下内容：

```ini
[Unit]
Description=Clawdbot Configuration Panel
After=network.target

[Service]
Type=simple
User=admin
WorkingDirectory=/opt/clawdbot-config-panel
ExecStart=/usr/bin/node /opt/clawdbot-config-panel/server.js
Restart=on-failure
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

启动服务：

```bash
sudo systemctl daemon-reload
sudo systemctl enable clawdbot-config
sudo systemctl start clawdbot-config
sudo systemctl status clawdbot-config
```

### 5. 配置反向代理（可选）

如果需要通过域名访问，使用 Nginx 反向代理：

```nginx
server {
    listen 80;
    server_name config.yourdomain.com;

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

## 配置文件

配置面板会读写 `~/.clawdbot/clawdbot.json` 文件，自动合并以下配置：

### 百炼模型配置
```json
{
  "models": {
    "providers": {
      "bailian": {
        "apiKey": "sk-xxxxxx",
        "baseUrl": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "api": "openai-completions",
        "models": [
          {
            "id": "qwen-max-latest",
            "name": "Qwen Max Latest",
            "contextWindow": 200000,
            "maxTokens": 8192
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "bailian/qwen-max-latest"
      }
    }
  }
}
```

### 通用模型配置
```json
{
  "models": {
    "providers": {
      "generic": {
        "apiKey": "sk-xxxxxx",
        "baseUrl": "https://api.openai.com/v1",
        "api": "openai-completions",
        "models": [
          {
            "id": "gpt-4",
            "name": "GPT-4",
            "contextWindow": 128000,
            "maxTokens": 4096
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "generic/gpt-4"
      }
    }
  }
}
```

### 技能配置
```json
{
  "skills": {
    "entries": {
      "gaode-traffic": {
        "apiKey": "sk-xxxxxx"
      }
    }
  }
}
```

### 钉钉通道配置
```json
{
  "channels": {
    "dingtalk": {
      "enabled": true,
      "appKey": "dingxxxxxxxxxxxxxx",
      "appSecret": "xxxxxxxxxxxxxxxx",
      "dmPolicy": "open",
      "groupPolicy": "open"
    }
  },
  "plugins": {
    "entries": {
      "dingtalk": {
        "enabled": true
      }
    }
  }
}
```

### QQ 通道配置
```json
{
  "channels": {
    "qq": {
      "enabled": true,
      "appId": "102824369",
      "token": "bot-token",
      "secret": "bot-secret",
      "sandbox": true,
      "intents": ["GUILDS", "PUBLIC_GUILD_MESSAGES", "DIRECT_MESSAGE"],
      "dmPolicy": "open",
      "groupPolicy": "open"
    }
  }
}
```

### 飞书通道配置
```json
{
  "channels": {
    "feishu": {
      "enabled": true,
      "appId": "cli_xxxx",
      "appSecret": "xxxxxxxxxxxxxxxx"
    }
  }
}
```

## API 接口

### GET /api/config
读取当前配置

响应示例：
```json
{
  "bailian": {
    "apiKey": "sk-xxxxxx",
    "baseUrl": "https://dashscope.aliyuncs.com/compatible-mode/v1"
  },
  "generic": {
    "apiKey": "",
    "baseUrl": "",
    "modelName": ""
  },
  "skills": {
    "entries": {
      "gaode-traffic": {
        "apiKey": ""
      }
    }
  },
  "dingtalk": {
    "enabled": false,
    "appKey": "",
    "appSecret": "",
    "dmPolicy": "open",
    "groupPolicy": "open"
  },
  "qq": {
    "enabled": false,
    "appId": "",
    "token": "",
    "secret": ""
  },
  "feishu": {
    "enabled": false,
    "appId": "",
    "appSecret": ""
  }
}
```

### POST /api/config
保存配置

请求体：同 GET 响应格式

响应：
```json
{
  "success": true,
  "message": "配置保存成功"
}
```

### POST /api/test-bailian
测试百炼 API Key

请求体：
```json
{
  "apiKey": "sk-xxxxxx"
}
```

响应：
```json
{
  "success": true,
  "message": "API Key 验证成功"
}
```

### POST /api/test-generic
测试通用模型 API Key

请求体：
```json
{
  "apiKey": "sk-xxxxxx",
  "baseUrl": "https://api.openai.com/v1",
  "modelName": "gpt-4"
}
```

响应：
```json
{
  "success": true,
  "message": "API Key 验证成功"
}
```

## 端口配置

默认端口：`8188`

如需修改，编辑 `server.js` 文件中的 `PORT` 常量：

```javascript
const PORT = 8188; // 修改为其他端口
```

## 配置文件路径

配置文件默认位置：`~/.clawdbot/clawdbot.json`

如需修改，编辑 `server.js` 文件中的 `CONFIG_PATH` 常量：

```javascript
const CONFIG_PATH = path.join(os.homedir(), '.clawdbot', 'clawdbot.json');
```

## 安全建议

1. **使用 HTTPS**: 在生产环境中使用反向代理 + SSL 证书
2. **访问控制**: 通过防火墙限制访问来源 IP
3. **认证机制**: 添加 Basic Auth 或 Token 认证
4. **定期备份**: 定期备份 `clawdbot.json` 配置文件

## 故障排查

### 端口已被占用
```bash
# 查看端口占用
sudo lsof -i:8188

# 修改端口
nano server.js  # 修改 PORT 常量
```

### 权限问题
```bash
# 确保 .clawdbot 目录权限正确
chmod 700 ~/.clawdbot
chmod 600 ~/.clawdbot/clawdbot.json
```

### 服务无法启动
```bash
# 查看服务日志
sudo journalctl -u clawdbot-config -f

# 查看详细错误
sudo systemctl status clawdbot-config
```

## 开发

### 修改前端
编辑 `public/index.html`、`public/style.css` 或 `public/app.js`

### 修改后端
编辑 `server.js`

### 测试
```bash
npm run dev
# 访问 http://localhost:8188
```

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 技术支持

如有问题，请检查：
1. Node.js 版本是否 ≥ 18.0.0
2. npm 依赖是否正确安装
3. 端口是否被占用
4. 配置文件路径权限是否正确

如需更多帮助，请：
- 📖 查看 [文档](DEPLOY.md)
- 🐛 提交 [Issue](../../issues)
- 💬 加入 [社区](https://docs.clawd.bot)

## 相关项目

- [Clawdbot](https://github.com/clawdbot/clawdbot) - 主项目
- [OpenClaw](https://github.com/openclaw/openclaw) - 开源版本

## 贡献

欢迎贡献！请查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详情。

## 变更日志

查看 [CHANGELOG.md](CHANGELOG.md) 了解版本历史。

---

<div align="center">

**Made with ❤️ by Clawdbot Contributors**

[⬆ 回到顶部](#clawdbot-配置面板)

</div>
