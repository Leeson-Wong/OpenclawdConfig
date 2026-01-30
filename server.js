const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');
const os = require('os');

const app = express();
const PORT = 8188;
const CONFIG_PATH = path.join(os.homedir(), '.clawdbot', 'clawdbot.json');

app.use(bodyParser.json());
app.use(express.static('public'));

app.get('/api/config', async (req, res) => {
  try {
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    
    const response = {
      bailian: {
        apiKey: config.models?.providers?.bailian?.apiKey || '',
        baseUrl: config.models?.providers?.bailian?.baseUrl || 'https://dashscope.aliyuncs.com/compatible-mode/v1'
      },
      generic: {
        apiKey: config.models?.providers?.generic?.apiKey || '',
        baseUrl: config.models?.providers?.generic?.baseUrl || ''
      },
      skills: {
        entries: {
          'gaode-traffic': {
            apiKey: config.skills?.entries?.['gaode-traffic']?.apiKey || ''
          }
        }
      },
      dingtalk: {
        enabled: config.channels?.dingtalk?.enabled || false,
        appKey: config.channels?.dingtalk?.appKey || '',
        appSecret: config.channels?.dingtalk?.appSecret || '',
        dmPolicy: config.channels?.dingtalk?.dmPolicy || 'open',
        groupPolicy: config.channels?.dingtalk?.groupPolicy || 'open'
      },
      qq: {
        enabled: Boolean(config.channels?.qq?.enabled),
        appId: config.channels?.qq?.appId || '',
        token: config.channels?.qq?.token || '',
        secret: config.channels?.qq?.secret || ''
      },
      feishu: {
        enabled: Boolean(config.channels?.feishu?.enabled),
        appId: config.channels?.feishu?.appId || '',
        appSecret: config.channels?.feishu?.appSecret || ''
      }
    };
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: '读取配置失败: ' + error.message });
  }
});

app.post('/api/config', async (req, res) => {
  try {
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    
    const { bailian, generic, skills, dingtalk, qq, feishu } = req.body;

    function changeAgent(providerName, modelName) {
      if (!config.agents) config.agents = {};
      if (!config.agents.defaults) config.agents.defaults = {};
      if (!config.agents.defaults.model) config.agents.defaults.model = {};
      config.agents.defaults.model.primary = `${providerName}/${modelName}`;
      config.agents.defaults.models = { [`${providerName}/${modelName}`]: {} };
    }
    
    if (bailian) {
      if (!config.models) config.models = {};
      if (!config.models.providers) config.models.providers = {};
      if (!config.models.providers.bailian) {
        config.models.providers.bailian = {
          baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
          api: 'openai-completions',
          models: [{
            id: 'qwen-max-latest',
            name: 'Qwen Max Latest',
            reasoning: false,
            input: ['text'],
            cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
            contextWindow: 200000,
            maxTokens: 8192
          }]
        };
      }
      config.models.providers.bailian.apiKey = bailian.apiKey;
      if (bailian.baseUrl) {
        config.models.providers.bailian.baseUrl = bailian.baseUrl;
      }
      changeAgent('bailian', 'qwen-max-latest');
    }
    
    if (generic) {
      if (!config.models) config.models = {};
      if (!config.models.providers) config.models.providers = {};
      if (!config.models.providers.generic) {
        config.models.providers.generic = {
          api: 'openai-completions',
          models: []
        };
      }
      config.models.providers.generic.apiKey = generic.apiKey || '';
      config.models.providers.generic.baseUrl = generic.baseUrl || '';
      
      // 如果提供了模型名称,更新models数组
      if (generic.modelName) {
        config.models.providers.generic.models = [{
          id: generic.modelName,
          name: generic.modelName,
          reasoning: false,
          input: ['text'],
          cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
          contextWindow: 128000,
          maxTokens: 4096
        }];
      }
      changeAgent('generic', generic.modelName);
    }
    
    if (skills) {
      if (!config.skills) config.skills = {};
      if (!config.skills.entries) config.skills.entries = {};
      
      if (skills.entries && skills.entries['gaode-traffic']) {
        if (!config.skills.entries['gaode-traffic']) {
          config.skills.entries['gaode-traffic'] = {};
        }
        config.skills.entries['gaode-traffic'].apiKey = skills.entries['gaode-traffic'].apiKey;
      }
    }
    
    if (dingtalk) {
      if (!config.channels) config.channels = {};
      if (!config.channels.dingtalk) config.channels.dingtalk = {};
      
      config.channels.dingtalk.enabled = dingtalk.enabled;
      config.channels.dingtalk.appKey = dingtalk.appKey;
      config.channels.dingtalk.appSecret = dingtalk.appSecret;
      config.channels.dingtalk.dmPolicy = dingtalk.dmPolicy;
      config.channels.dingtalk.groupPolicy = dingtalk.groupPolicy;
      
      if (dingtalk.enabled) {
        if (!config.plugins) config.plugins = {};
        if (!config.plugins.entries) config.plugins.entries = {};
        if (!config.plugins.entries.dingtalk) config.plugins.entries.dingtalk = {};
        config.plugins.entries.dingtalk.enabled = true;
      }
    }
    
    if (qq) {
      if (!config.channels) config.channels = {};
      if (!config.channels.qq) {
        config.channels.qq = {
          sandbox: true,
          intents: ['GUILDS', 'PUBLIC_GUILD_MESSAGES', 'DIRECT_MESSAGE'],
          dmPolicy: 'open',
          groupPolicy: 'open'
        };
      }
      
      // 只更新这4个字段，保留其他字段不变
      config.channels.qq.enabled = Boolean(qq.enabled);
      config.channels.qq.appId = qq.appId || '';
      config.channels.qq.token = qq.token || '';
      config.channels.qq.secret = qq.secret || '';
    }
    
    if (feishu) {
      if (!config.channels) config.channels = {};
      if (!config.channels.feishu) config.channels.feishu = {};
      
      config.channels.feishu.enabled = Boolean(feishu.enabled);
      config.channels.feishu.appId = feishu.appId || '';
      config.channels.feishu.appSecret = feishu.appSecret || '';
    }
    
    await fs.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
    res.json({ success: true, message: '配置保存成功' });
  } catch (error) {
    res.status(500).json({ error: '保存配置失败: ' + error.message });
  }
});

app.post('/api/test-bailian', async (req, res) => {
  const { apiKey } = req.body;
  
  if (!apiKey) {
    return res.status(400).json({ error: 'API Key 不能为空' });
  }
  
  try {
    const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen-max-latest',
        messages: [{ role: 'user', content: 'hello' }],
        max_tokens: 10
      })
    });
    
    if (response.ok) {
      res.json({ success: true, message: 'API Key 验证成功' });
    } else {
      const error = await response.text();
      res.status(400).json({ success: false, error: '验证失败: ' + error });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: '连接失败: ' + error.message });
  }
});

app.post('/api/test-generic', async (req, res) => {
  const { apiKey, baseUrl, modelName } = req.body;
  
  if (!apiKey) {
    return res.status(400).json({ error: 'API Key 不能为空' });
  }
  
  if (!baseUrl) {
    return res.status(400).json({ error: 'Base URL 不能为空' });
  }
  
  try {
    // 确保 baseUrl 以正确格式结尾
    const url = baseUrl.endsWith('/chat/completions') 
      ? baseUrl 
      : `${baseUrl.replace(/\/$/, '')}/chat/completions`;
    
    const testModel = modelName || 'gpt-3.5-turbo';
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: testModel,
        messages: [{ role: 'user', content: 'hello' }],
        max_tokens: 10
      })
    });
    
    if (response.ok) {
      res.json({ success: true, message: 'API Key 验证成功' });
    } else {
      const error = await response.text();
      res.status(400).json({ success: false, error: '验证失败: ' + error });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: '连接失败: ' + error.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n╔════════════════════════════════════════╗`);
  console.log(`║   Clawdbot 配置面板已启动              ║`);
  console.log(`║   访问地址: http://localhost:${PORT}    ║`);
  console.log(`╚════════════════════════════════════════╝\n`);
});
