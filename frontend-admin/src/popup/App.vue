<template>
  <div class="app-container">
    <header class="app-header">
      <h3>插件助手</h3>
      <el-tag type="success" size="small" effect="dark">v1.0.0</el-tag>
    </header>

    <main class="app-content">
      <!-- DOM Operation Section -->
      <section class="card">
        <div class="card-header">
          <el-icon><files /></el-icon>
          <span>页面分析</span>
        </div>
        <div class="card-body">
          <p class="description">扫描当前页面的标题标签（H1-H3）。</p>
          <el-button
            type="primary"
            :loading="scanning"
            @click="handleTraverseDOM"
            class="action-btn"
          >
            {{ scanning ? '扫描中...' : '扫描页面 DOM' }}
          </el-button>

          <transition name="el-fade-in">
            <div v-if="domResult.length > 0" class="result-box">
              <div v-for="(item, index) in domResult" :key="index" class="result-item">
                {{ item }}
              </div>
            </div>
          </transition>
        </div>
      </section>

      <!-- Learning Tools Section -->
      <section class="card">
        <div class="card-header">
          <el-icon><monitor /></el-icon>
          <span>调试工具</span>
        </div>
        <div class="card-body">
          <p class="description">测试后台脚本通信，获取系统调试信息。</p>
          <div class="button-group">
            <el-button @click="getDebugInfo">
              获取系统信息
            </el-button>
            <el-button type="info" plain @click="clearLogs">清空日志</el-button>
          </div>

          <div v-if="debugLog" class="code-block">
            <pre>{{ debugLog }}</pre>
          </div>
        </div>
      </section>
    </main>

    <footer class="app-footer">
      <span>Vue 3 插件演示</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled } from '@element-plus/icons-vue'

// State
const scanning = ref(false)
const domResult = ref<string[]>([])
const debugLog = ref('')
const connectionStatus = ref(false)

// Actions
const handleTraverseDOM = async () => {
  scanning.value = true
  domResult.value = []

  try {
    // Check if chrome.tabs API is available
    if (!chrome?.tabs?.query) {
      ElMessage.error('Chrome tabs API 不可用，请检查权限设置。');
      scanning.value = false;
      return;
    }

    // Check if we are in a valid tab context
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab?.id) {
      ElMessage.warning('无法访问当前标签页。');
      scanning.value = false;
      return;
    }

    // Send message to Content Script
    chrome.tabs.sendMessage(tab.id, { action: 'TRAVERSE_DOM' }, (response) => {
      scanning.value = false;

      if (chrome.runtime.lastError) {
        ElMessage.error('内容脚本未就绪，请刷新页面后重试。');
        console.error(chrome.runtime.lastError);
        return;
      }

      if (response && response.success) {
        domResult.value = response.data;
        ElMessage.success(`找到 ${response.data.length} 个元素`);
      } else {
        ElMessage.error(response?.error || '发生未知错误');
      }
    });
  } catch (error: any) {
    scanning.value = false;
    ElMessage.error(`错误: ${error.message || 'DOM 遍历失败'}`);
    console.error('Traverse DOM error:', error);
  }
}

const getDebugInfo = () => {
  try {
    // Check if chrome.runtime API is available
    if (!chrome?.runtime?.sendMessage) {
      ElMessage.error('Chrome runtime API 不可用。');
      return;
    }

    // Send message to Background Script
    chrome.runtime.sendMessage({ action: 'GET_DEBUG_INFO' }, (response) => {
      if (chrome.runtime.lastError) {
        ElMessage.error(`后台服务错误: ${chrome.runtime.lastError.message}`);
        return;
      }
      debugLog.value = JSON.stringify(response, null, 2);
      connectionStatus.value = true;
      ElMessage.info('调试信息已接收');
    });
  } catch (error: any) {
    ElMessage.error(`错误: ${error.message || '获取调试信息失败'}`);
    console.error('Get debug info error:', error);
  }
}

const clearLogs = () => {
  domResult.value = [];
  debugLog.value = '';
}
</script>

<style scoped lang="scss">
// Variables for consistency
$bg-color: #f5f7fa;
$card-bg: #ffffff;
$primary-color: #409eff;
$text-main: #303133;
$text-secondary: #909399;
$spacing-base: 16px;
$radius-base: 8px;

.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: $bg-color;
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
}

.app-header {
  padding: 0 $spacing-base;
  height: 50px;
  background: $card-bg;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  z-index: 10;

  h3 {
    margin: 0;
    color: $text-main;
    font-size: 16px;
    font-weight: 600;
  }
}

.app-content {
  flex: 1;
  padding: $spacing-base;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: $spacing-base;
}

// Card Component Style
.card {
  background: $card-bg;
  border-radius: $radius-base;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  overflow: hidden;
  border: 1px solid #ebeef5;
  transition: transform 0.2s;

  &:hover {
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.1);
  }

  .card-header {
    padding: 12px $spacing-base;
    border-bottom: 1px solid #ebeef5;
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    color: $text-main;

    .el-icon {
      color: $primary-color;
    }
  }

  .card-body {
    padding: $spacing-base;

    .description {
      margin-top: 0;
      margin-bottom: 12px;
      color: $text-secondary;
      font-size: 13px;
    }
  }
}

.action-btn {
  width: 100%;
}

.result-box {
  margin-top: 12px;
  max-height: 150px;
  overflow-y: auto;
  background: #f9fafc;
  border-radius: 4px;
  padding: 8px;
  border: 1px solid #e4e7ed;

  .result-item {
    font-size: 12px;
    color: $text-main;
    padding: 4px 0;
    border-bottom: 1px dashed #ebeef5;

    &:last-child {
      border-bottom: none;
    }
  }
}

.button-group {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;

  .el-button {
    flex: 1;
  }
}

.code-block {
  background: #282c34;
  color: #abb2bf;
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-all;
  }
}

.app-footer {
  padding: 12px;
  text-align: center;
  font-size: 12px;
  color: $text-secondary;
  background: $card-bg;
  border-top: 1px solid #ebeef5;

  .divider {
    margin: 0 8px;
    color: #dcdfe6;
  }
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #dcdfe6;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #c0c4cc;
}
</style>
