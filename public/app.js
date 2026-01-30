// 全局状态
let originalConfig = null;

// DOM 元素
const elements = {
    // 百炼
    bailianApiKey: document.getElementById('bailian-apikey'),
    bailianBaseUrl: document.getElementById('bailian-baseurl'),
    bailianStatus: document.getElementById('model-status'),
    toggleApiKey: document.getElementById('toggle-apikey'),
    testBailian: document.getElementById('test-bailian'),
    
    // 通用模型
    genericModelName: document.getElementById('generic-model-name'),
    genericApiKey: document.getElementById('generic-apikey'),
    genericBaseUrl: document.getElementById('generic-baseurl'),
    toggleGenericApiKey: document.getElementById('toggle-generic-apikey'),
    testGeneric: document.getElementById('test-generic'),
    
    // 模型切换
    bailianModelSection: document.getElementById('bailian-model-section'),
    genericModelSection: document.getElementById('generic-model-section'),
    switchToGeneric: document.getElementById('switch-to-generic'),
    switchToBailian: document.getElementById('switch-to-bailian'),
    
    // 钉钉
    dingtalkEnabled: document.getElementById('dingtalk-enabled'),
    dingtalkConfig: document.getElementById('dingtalk-config'),
    dingtalkAppKey: document.getElementById('dingtalk-appkey'),
    dingtalkAppSecret: document.getElementById('dingtalk-appsecret'),
    toggleDingtalkAppSecret: document.getElementById('toggle-dingtalk-appsecret'),
    dingtalkDmPolicy: document.getElementById('dingtalk-dm-policy'),
    dingtalkGroupPolicy: document.getElementById('dingtalk-group-policy'),
    
    // QQ
    qqEnabled: document.getElementById('qq-enabled'),
    qqConfig: document.getElementById('qq-config'),
    qqAppId: document.getElementById('qq-appid'),
    qqToken: document.getElementById('qq-token'),
    toggleQqToken: document.getElementById('toggle-qq-token'),
    qqSecret: document.getElementById('qq-secret'),
    toggleQqSecret: document.getElementById('toggle-qq-secret'),
    
    // 飞书
    feishuEnabled: document.getElementById('feishu-enabled'),
    feishuConfig: document.getElementById('feishu-config'),
    feishuAppId: document.getElementById('feishu-appid'),
    feishuAppSecret: document.getElementById('feishu-appsecret'),
    toggleFeishuAppSecret: document.getElementById('toggle-feishu-appsecret'),
    
    // 高德行程助手
    gaodeTrafficApiKey: document.getElementById('gaode-traffic-apikey'),
    toggleGaodeApiKey: document.getElementById('toggle-gaode-apikey'),
    
    // 按钮
    btnSave: document.getElementById('btn-save'),
    btnReset: document.getElementById('btn-reset'),
    toast: document.getElementById('toast'),
    
    // 导航
    navLinks: document.querySelectorAll('.nav-link'),
    contentSections: document.querySelectorAll('.content-section')
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    loadConfig();
    bindEvents();
    initNavigation();
});

// 初始化导航功能
function initNavigation() {
    // 为每个导航链接添加点击事件
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            setActiveSection(targetId);
            
            // 更新活动状态
            elements.navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // 监听滚动事件，根据滚动位置更新导航高亮
    window.addEventListener('scroll', updateActiveNavBasedOnScroll);
}

// 设置激活的区域
function setActiveSection(sectionId) {
    // 隐藏所有区域
    elements.contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示目标区域
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // 平滑滚动到目标区域
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 根据滚动位置更新导航高亮
function updateActiveNavBasedOnScroll() {
    const scrollPosition = window.scrollY + 200; // 偏移量以考虑标题高度
    
    elements.contentSections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const sectionId = section.getAttribute('id');
            
            // 更新导航链接的活动状态
            elements.navLinks.forEach(link => {
                if (link.getAttribute('data-target') === sectionId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    });
}

// 绑定事件
function bindEvents() {
    elements.toggleApiKey.addEventListener('click', toggleApiKeyVisibility);
    elements.toggleGenericApiKey.addEventListener('click', toggleGenericApiKeyVisibility);
    elements.toggleGaodeApiKey.addEventListener('click', toggleGaodeApiKeyVisibility);
    elements.toggleDingtalkAppSecret.addEventListener('click', toggleDingtalkAppSecretVisibility);
    elements.toggleQqToken.addEventListener('click', toggleQqTokenVisibility);
    elements.toggleQqSecret.addEventListener('click', toggleQqSecretVisibility);
    elements.toggleFeishuAppSecret.addEventListener('click', toggleFeishuAppSecretVisibility);
    elements.testBailian.addEventListener('click', testBailianConnection);
    elements.testGeneric.addEventListener('click', testGenericConnection);
    elements.switchToGeneric.addEventListener('click', switchToGenericModel);
    elements.switchToBailian.addEventListener('click', switchToBailianModel);
    elements.dingtalkEnabled.addEventListener('change', toggleDingtalkConfig);
    elements.qqEnabled.addEventListener('change', toggleQqConfig);
    elements.feishuEnabled.addEventListener('change', toggleFeishuConfig);
    elements.btnSave.addEventListener('click', saveConfig);
    elements.btnReset.addEventListener('click', resetConfig);
}

// 切换高德API Key可见性
function toggleGaodeApiKeyVisibility() {
    togglePasswordVisibility(elements.gaodeTrafficApiKey, elements.toggleGaodeApiKey);
}

// 切换通用模型API Key可见性
function toggleGenericApiKeyVisibility() {
    togglePasswordVisibility(elements.genericApiKey, elements.toggleGenericApiKey);
}

// 切换钉钉 App Secret 可见性
function toggleDingtalkAppSecretVisibility() {
    togglePasswordVisibility(elements.dingtalkAppSecret, elements.toggleDingtalkAppSecret);
}

// 切换 QQ Token 可见性
function toggleQqTokenVisibility() {
    togglePasswordVisibility(elements.qqToken, elements.toggleQqToken);
}

// 切换 QQ Secret 可见性
function toggleQqSecretVisibility() {
    togglePasswordVisibility(elements.qqSecret, elements.toggleQqSecret);
}

// 切换飞书 App Secret 可见性
function toggleFeishuAppSecretVisibility() {
    togglePasswordVisibility(elements.feishuAppSecret, elements.toggleFeishuAppSecret);
}

// 通用的密码可见性切换函数
function togglePasswordVisibility(input, button) {
    if (input.type === 'password') {
        input.type = 'text';
        button.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-5.06 5.94M1 1l22 22M4.9 4.9l2.8 2.8"/>
            </svg>
        `;
    } else {
        input.type = 'password';
        button.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;
    }
}

// 加载配置
async function loadConfig() {
    try {
        const response = await fetch('/api/config');
        const config = await response.json();
        
        originalConfig = JSON.parse(JSON.stringify(config));
        
        // 填充表单
        elements.bailianApiKey.value = config.bailian.apiKey || '';
        elements.bailianBaseUrl.value = config.bailian.baseUrl;
        
        // 通用模型配置（如果存在）
        if (config.generic) {
            elements.genericModelName.value = config.generic.modelName || '';
            elements.genericApiKey.value = config.generic.apiKey || '';
            elements.genericBaseUrl.value = config.generic.baseUrl || '';
        }
        
        // 高德行程助手（如果存在配置）
        if (config.skills?.entries?.['gaode-traffic']?.apiKey) {
            elements.gaodeTrafficApiKey.value = config.skills.entries['gaode-traffic'].apiKey;
        }
        
        elements.dingtalkEnabled.checked = config.dingtalk.enabled;
        elements.dingtalkAppKey.value = config.dingtalk.appKey || '';
        elements.dingtalkAppSecret.value = config.dingtalk.appSecret || '';
        elements.dingtalkDmPolicy.value = config.dingtalk.dmPolicy;
        elements.dingtalkGroupPolicy.value = config.dingtalk.groupPolicy;
        
        elements.qqEnabled.checked = config.qq.enabled;
        elements.qqAppId.value = config.qq.appId || '';
        elements.qqToken.value = config.qq.token || '';
        elements.qqSecret.value = config.qq.secret || '';
        
        elements.feishuEnabled.checked = config.feishu.enabled;
        elements.feishuAppId.value = config.feishu.appId || '';
        elements.feishuAppSecret.value = config.feishu.appSecret || '';
        
        // 更新状态
        updateBailianStatus(config.bailian.apiKey);
        toggleDingtalkConfig();
        toggleQqConfig();
        toggleFeishuConfig();
        
        showToast('配置加载成功', 'success');
    } catch (error) {
        showToast('加载配置失败: ' + error.message, 'error');
    }
}

// 保存配置
async function saveConfig() {
    // 判断当前显示的是哪个模型配置
    const isBailianActive = elements.bailianModelSection.style.display !== 'none';
    const isGenericActive = elements.genericModelSection.style.display !== 'none';
    
    const config = {
        skills: {
            entries: {
                'gaode-traffic': {
                    apiKey: elements.gaodeTrafficApiKey.value.trim()
                }
            }
        },
        dingtalk: {
            enabled: elements.dingtalkEnabled.checked,
            appKey: elements.dingtalkAppKey.value.trim(),
            appSecret: elements.dingtalkAppSecret.value.trim(),
            dmPolicy: elements.dingtalkDmPolicy.value,
            groupPolicy: elements.dingtalkGroupPolicy.value
        },
        qq: {
            enabled: elements.qqEnabled.checked,
            appId: elements.qqAppId.value.trim(),
            token: elements.qqToken.value.trim(),
            secret: elements.qqSecret.value.trim()
        },
        feishu: {
            enabled: elements.feishuEnabled.checked,
            appId: elements.feishuAppId.value.trim(),
            appSecret: elements.feishuAppSecret.value.trim()
        }
    };
    
    // 根据当前显示的模型页面,只添加对应的模型配置
    if (isBailianActive) {
        config.bailian = {
            apiKey: elements.bailianApiKey.value.trim(),
            baseUrl: elements.bailianBaseUrl.value.trim()
        };
        
        // 验证百炼配置
        if (!config.bailian.apiKey) {
            showToast('请输入百炼 API Key', 'error');
            return;
        }
    } else if (isGenericActive) {
        config.generic = {
            modelName: elements.genericModelName.value.trim(),
            apiKey: elements.genericApiKey.value.trim(),
            baseUrl: elements.genericBaseUrl.value.trim()
        };
        
        // 验证通用模型配置
        if (!config.generic.modelName) {
            showToast('请输入模型名称', 'error');
            return;
        }
        if (!config.generic.apiKey) {
            showToast('请输入 API Key', 'error');
            return;
        }
        if (!config.generic.baseUrl) {
            showToast('请输入 Base URL', 'error');
            return;
        }
    }
    
    if (config.dingtalk.enabled && (!config.dingtalk.appKey || !config.dingtalk.appSecret)) {
        showToast('请填写完整的钉钉配置', 'error');
        return;
    }
    
    if (config.qq.enabled && (!config.qq.appId || !config.qq.token || !config.qq.secret)) {
        showToast('请填写完整的 QQ 配置', 'error');
        return;
    }
    
    if (config.feishu.enabled && (!config.feishu.appId || !config.feishu.appSecret)) {
        showToast('请填写完整的飞书配置', 'error');
        return;
    }
    
    try {
        elements.btnSave.disabled = true;
        elements.btnSave.innerHTML = '<span>保存中...</span>';
        
        const response = await fetch('/api/config', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(config)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            originalConfig = JSON.parse(JSON.stringify(config));
            // 根据当前配置更新状态
            if (config.bailian) {
                updateBailianStatus(config.bailian.apiKey);
            } else if (config.generic) {
                updateBailianStatus(config.generic.apiKey);
            }
            showToast('配置保存成功', 'success');
        } else {
            showToast('保存失败: ' + result.error, 'error');
        }
    } catch (error) {
        showToast('保存失败: ' + error.message, 'error');
    } finally {
        elements.btnSave.disabled = false;
        elements.btnSave.innerHTML = `
            <svg class="btn-icon-left" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
            </svg>
            保存配置
        `;
    }
}

// 重置配置
function resetConfig() {
    if (!originalConfig) return;
    
    elements.bailianApiKey.value = originalConfig.bailian.apiKey || '';
    elements.bailianBaseUrl.value = originalConfig.bailian.baseUrl;
    
    // 重置通用模型配置
    if (originalConfig.generic) {
        elements.genericModelName.value = originalConfig.generic.modelName || '';
        elements.genericApiKey.value = originalConfig.generic.apiKey || '';
        elements.genericBaseUrl.value = originalConfig.generic.baseUrl || '';
    }
    
    // 重置高德行程助手 API KEY
    if (originalConfig.skills?.entries?.['gaode-traffic']?.apiKey) {
        elements.gaodeTrafficApiKey.value = originalConfig.skills.entries['gaode-traffic'].apiKey;
    }
    
    elements.dingtalkEnabled.checked = originalConfig.dingtalk.enabled;
    elements.dingtalkAppKey.value = originalConfig.dingtalk.appKey || '';
    elements.dingtalkAppSecret.value = originalConfig.dingtalk.appSecret || '';
    elements.dingtalkDmPolicy.value = originalConfig.dingtalk.dmPolicy;
    elements.dingtalkGroupPolicy.value = originalConfig.dingtalk.groupPolicy;
    
    elements.qqEnabled.checked = originalConfig.qq.enabled;
    elements.qqAppId.value = originalConfig.qq.appId || '';
    elements.qqToken.value = originalConfig.qq.token || '';
    elements.qqSecret.value = originalConfig.qq.secret || '';
    
    elements.feishuEnabled.checked = originalConfig.feishu.enabled;
    elements.feishuAppId.value = originalConfig.feishu.appId || '';
    elements.feishuAppSecret.value = originalConfig.feishu.appSecret || '';
    
    toggleDingtalkConfig();
    toggleQqConfig();
    toggleFeishuConfig();
    showToast('已重置为上次保存的配置', 'info');
}

// 测试百炼连接
async function testBailianConnection() {
    const apiKey = elements.bailianApiKey.value.trim();
    
    if (!apiKey) {
        showToast('请先输入 API Key', 'error');
        return;
    }
    
    try {
        elements.testBailian.disabled = true;
        elements.testBailian.textContent = '测试中...';
        
        const response = await fetch('/api/test-bailian', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ apiKey })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('连接测试成功', 'success');
            updateBailianStatus(apiKey);
        } else {
            showToast(result.error || '连接测试失败', 'error');
        }
    } catch (error) {
        showToast('测试失败: ' + error.message, 'error');
    } finally {
        elements.testBailian.disabled = false;
        elements.testBailian.innerHTML = `
            <svg class="btn-icon-left" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            测试连接
        `;
    }
}

// 切换 API Key 显示
function toggleApiKeyVisibility() {
    togglePasswordVisibility(elements.bailianApiKey, elements.toggleApiKey);
}

// 切换钉钉配置显示
function toggleDingtalkConfig() {
    if (elements.dingtalkEnabled.checked) {
        elements.dingtalkConfig.style.display = 'block';
    } else {
        elements.dingtalkConfig.style.display = 'none';
    }
}

// 切换 QQ 配置显示
function toggleQqConfig() {
    if (elements.qqEnabled.checked) {
        elements.qqConfig.style.display = 'block';
    } else {
        elements.qqConfig.style.display = 'none';
    }
}

// 切换飞书配置显示
function toggleFeishuConfig() {
    if (elements.feishuEnabled.checked) {
        elements.feishuConfig.style.display = 'block';
    } else {
        elements.feishuConfig.style.display = 'none';
    }
}

// 更新百炼状态
function updateBailianStatus(apiKey) {
    if (apiKey && apiKey.trim()) {
        elements.bailianStatus.textContent = '已配置';
        elements.bailianStatus.classList.add('active');
    } else {
        elements.bailianStatus.textContent = '未配置';
        elements.bailianStatus.classList.remove('active');
    }
}

// 显示提示
function showToast(message, type = 'info') {
    elements.toast.textContent = message;
    elements.toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// 切换到通用模型
function switchToGenericModel() {
    elements.bailianModelSection.style.display = 'none';
    elements.genericModelSection.style.display = 'block';
}

// 切换到百炼模型
function switchToBailianModel() {
    elements.genericModelSection.style.display = 'none';
    elements.bailianModelSection.style.display = 'block';
}

// 测试通用模型连接
async function testGenericConnection() {
    const apiKey = elements.genericApiKey.value.trim();
    
    if (!apiKey) {
        showToast('请先输入 API Key', 'error');
        return;
    }
    
    try {
        elements.testGeneric.disabled = true;
        elements.testGeneric.textContent = '测试中...';
        
        const response = await fetch('/api/test-generic', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                apiKey,
                baseUrl: elements.genericBaseUrl.value.trim(),
                modelName: elements.genericModelName.value.trim()
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('连接测试成功', 'success');
        } else {
            showToast(result.error || '连接测试失败', 'error');
        }
    } catch (error) {
        showToast('测试失败: ' + error.message, 'error');
    } finally {
        elements.testGeneric.disabled = false;
        elements.testGeneric.innerHTML = `
            <svg class="btn-icon-left" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            测试连接
        `;
    }
}

