# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-01-31

### Added
- Initial release of Clawdbot Configuration Panel
- Web-based configuration interface with Chinese UI
- Model configuration support:
  - Bailian (Qwen) model with API key validation
  - Generic (OpenAI-compatible) model support
  - Model switching functionality
- Skill configuration:
  - Gaode Traffic API key configuration
- Channel configuration:
  - DingTalk channel with App Key/Secret and policies
  - QQ channel with App ID/Token/Secret
  - Feishu channel with App ID/Secret
- UI features:
  - Password show/hide toggle
  - API key validation testing
  - Toast notifications
  - Responsive design with sidebar navigation
  - Status indicators
- Deployment tools:
  - Quick start script (`start.sh`) with error handling
  - Systemd service file (`clawdbot-config.service`)
  - Comprehensive documentation (README.md, DEPLOY.md)
- Security:
  - `.gitignore` for sensitive files
  - MIT license
  - Proper dependency management

### Technical Details
- Backend: Node.js + Express
- Frontend: Native HTML/CSS/JavaScript
- Default port: 8188
- Config file location: `~/.clawdbot/clawdbot.json`
- Minimum Node.js version: 18.0.0
