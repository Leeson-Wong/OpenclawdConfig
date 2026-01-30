#!/bin/bash

# Clawdbot 配置面板快速启动脚本

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 配置
PANEL_DIR="/home/admin/clawdbot-config-panel"
PORT=8188

echo -e "${GREEN}══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   Clawdbot 配置面板 - 快速启动         ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""

# 检查目录是否存在
if [ ! -d "$PANEL_DIR" ]; then
    echo -e "${RED}✖ 目录不存在: $PANEL_DIR${NC}"
    exit 1
fi

echo -e "${GREEN}✓ 目录检查通过${NC}"

# 进入目录
cd "$PANEL_DIR"

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}✖ Node.js 未安装${NC}"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js 版本: $NODE_VERSION${NC}"

# 检查 package.json
if [ ! -f "package.json" ]; then
    echo -e "${RED}✖ package.json 不存在${NC}"
    exit 1
fi

echo -e "${GREEN}✓ package.json 检查通过${NC}"

# 检查 node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}→ 首次运行，正在安装依赖...${NC}"
    npm install
    echo -e "${GREEN}✓ 依赖安装完成${NC}"
else
    echo -e "${GREEN}✓ node_modules 已存在${NC}"
fi

# 检查端口是否被占用
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}→ 端口 $PORT 已被占用，尝试终止旧进程...${NC}"
    PID=$(lsof -ti :$PORT)
    if [ ! -z "$PID" ]; then
        kill $PID 2>/dev/null || true
        sleep 2
        if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1 ; then
            echo -e "${RED}✖ 无法释放端口 $PORT${NC}"
            echo -e "${YELLOW}→ 请手动运行: sudo lsof -ti :$PORT | xargs kill${NC}"
            exit 1
        else
            echo -e "${GREEN}✓ 端口已释放${NC}"
        fi
    fi
fi

echo -e "${GREEN}✓ 端口 $PORT 可用${NC}"

# 启动服务
echo ""
echo -e "${GREEN}══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   配置面板已启动！                       ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}→ 访问地址: ${GREEN}http://localhost:$PORT${NC}"
echo -e "${YELLOW}→ 按 Ctrl+C 停止服务${NC}"
echo ""

# 启动服务
NODE_ENV=production node server.js
