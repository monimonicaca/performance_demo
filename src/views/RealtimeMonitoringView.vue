<template>
  <div class="realtime-monitoring-dashboard">
    <div class="container">
      <div class="header">
        <h1>📊 Web性能监控SDK - 实时监控演示</h1>
        <p>基于真实SDK数据的性能监控系统</p>
        <p class="subtitle">performance-demo - 真实SDK监控</p>
      </div>

      <div class="content">
        <div class="dashboard">
          <div class="card full-width">
            <h3>🚀 系统控制面板</h3>

            <div class="status-indicator" :class="systemStatus.class" id="systemStatus">
              {{ systemStatus.text }}
            </div>

            <div class="btn-container">
              <button class="btn pulse" @click="initializeSystem" :disabled="true" id="initBtn">
                ✅ SDK 已在 main.ts 中初始化
              </button>
            </div>

            <div class="btn-container">
              <button class="btn btn-success" @click="startMonitoring" :disabled="!systemInitialized || monitoring"
                id="startMonitorBtn">
                ▶️ 开始性能监控
              </button>
              <button class="btn btn-danger" @click="stopMonitoring" :disabled="!systemInitialized || !monitoring"
                id="stopMonitorBtn">
                ⏹️ 停止监控
              </button>
              <button class="btn btn-warning" @click="compareSDKWithBrowserData" :disabled="!systemInitialized"
                id="compareBtn">
                🔍 比较SDK与浏览器数据
              </button>
              <button class="btn btn-info" @click="generateReport" :disabled="!systemInitialized" id="genReportBtn">
                📋 生成性能报告
              </button>
              <button class="btn btn-warning" @click="clearAllData" :disabled="!systemInitialized" id="clearDataBtn">
                🗑️ 清空缓存数据
              </button>
            </div>
          </div>

          <div class="card full-width">
            <h3>📈 核心性能指标</h3>
            <div class="metrics-overview">
              <div class="metric-card">
                <div class="metric-label">FCP (First Contentful Paint)</div>
                <div class="metric-value" id="fcpValue">{{ performanceMetrics.fcp.value }}</div>
                <div class="metric-description">首屏内容渲染时间</div>
                <div class="rating-badge" :class="performanceMetrics.fcp.ratingClass" id="fcpRating">{{
                  performanceMetrics.fcp.rating }}</div>
              </div>

              <div class="metric-card">
                <div class="metric-label">LCP (Largest Contentful Paint)</div>
                <div class="metric-value" id="lcpValue">{{ performanceMetrics.lcp.value }}</div>
                <div class="metric-description">最大内容绘制时间</div>
                <div class="rating-badge" :class="performanceMetrics.lcp.ratingClass" id="lcpRating">{{
                  performanceMetrics.lcp.rating }}</div>
              </div>

              <div class="metric-card">
                <div class="metric-label">CLS (Cumulative Layout Shift)</div>
                <div class="metric-value" id="clsValue">{{ performanceMetrics.cls.value }}</div>
                <div class="metric-description">累计布局偏移</div>
                <div class="rating-badge" :class="performanceMetrics.cls.ratingClass" id="clsRating">{{
                  performanceMetrics.cls.rating }}</div>
              </div>

              <div class="metric-card">
                <div class="metric-label">FID (First Input Delay)</div>
                <div class="metric-value" id="fcpValue">{{ performanceMetrics.fid.value }}</div>
                <div class="metric-description">首输入延迟</div>
                <div class="rating-badge" :class="performanceMetrics.fid.ratingClass" id="fcpRating">{{
                  performanceMetrics.fid.rating }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="dashboard">
          <div class="card full-width">
            <h3>🌐 API 监控数据</h3>
            <div class="api-stats">
              <div class="api-stat-card">
                <div class="stat-label">总请求数</div>
                <div class="stat-value">{{ apiStats.total }}</div>
              </div>
              <div class="api-stat-card">
                <div class="stat-label">成功请求</div>
                <div class="stat-value success">{{ apiStats.success }}</div>
              </div>
              <div class="api-stat-card">
                <div class="stat-label">失败请求</div>
                <div class="stat-value error">{{ apiStats.error }}</div>
              </div>
              <div class="api-stat-card">
                <div class="stat-label">平均耗时</div>
                <div class="stat-value">{{ apiStats.avgDuration }}ms</div>
              </div>
            </div>

            <div class="btn-container" style="margin-top: 20px;">
              <button class="btn btn-success" @click="sendGetRequest">
                📥 Axios GET 请求
              </button>
              <button class="btn btn-primary" @click="sendPostRequest">
                📤 Axios POST 请求
              </button>
              <button class="btn btn-warning" @click="sendSlowRequest">
                🐌 慢请求 (2s)
              </button>
              <button class="btn btn-info" @click="refreshApiData">
                🔄 刷新 API 数据
              </button>
            </div>

            <div class="api-list">
              <div class="api-item" v-for="(api, index) in apiList" :key="index" :class="api.success ? 'api-success' : 'api-error'">
                <div class="api-method" :class="'method-' + api.method.toLowerCase()">
                  {{ api.method }}
                </div>
                <div class="api-url" :title="api.url">{{ formatUrl(api.url) }}</div>
                <div class="api-status">{{ api.status }}</div>
                <div class="api-duration">{{ api.duration }}ms</div>
                <div class="api-time">{{ formatTime(api.startTime) }}</div>
              </div>
              <div v-if="apiList.length === 0" class="no-data">暂无 API 请求数据，请点击"模拟 API 请求"按钮</div>
            </div>
          </div>
        </div>

        <div class="dashboard">
          <div class="card full-width">
            <h3>⚡ 实时性能可视化监控</h3>
            <div class="real-time-visualization" ref="visualizationRef" id="visualization">
              <div class="bar-container" v-for="(bar, index) in visualizationBars" :key="index">
                <div class="bar" :style="{ height: bar.height + 'px', background: bar.color }"
                  :id="'bar' + (index + 1)">
                </div>
                <div class="bar-label">{{ bar.label }}</div>
              </div>
            </div>
            <div class="disclaimer-text">* 注：为保证演示动效，此图表为基于部分真实数据的放大模拟展示，核心面板数值为真实 SDK 上报。</div>

            <div class="btn-container">
              <button class="btn btn-success" @click="simulateUserActivity">
                👨‍💻 模拟用户活动
              </button>
              <button class="btn" @click="refreshVisualization">
                🔄 刷新可视化
              </button>
            </div>
          </div>
        </div>

        <div class="dashboard">
          <div class="card full-width">
            <h3>🖥️ 系统控制台输出</h3>
            <div class="console" ref="consoleRef" id="console">
              <div class="console-line system" v-for="(log, index) in consoleLogs" :key="index" :class="log.type">
                [{{ log.time }}] {{ log.message }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer">
        <h3>🎓 实时性能监控系统</h3>
        <p>Web性能监控SDK - 基于真实数据的演示</p>
        <p>performance-demo 项目 | 真实SDK监控</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue';
import axios from 'axios';
import { createReportGenerator, createReportRenderer } from 'web-performance-sdk';
const WebPerformanceSDK = window?.WebPerformanceSDK;

// 定义指标类型，解决 TS 报错
type MetricType = 'fcp' | 'lcp' | 'cls' | 'fid';

// 定义 API 数据类型
interface ApiData {
  id: string;
  method: string;
  url: string;
  status: number;
  statusText: string;
  duration: number;
  success: boolean;
  startTime: number;
  requestHeaders?: Record<string, string>;
  responseHeaders?: Record<string, string>;
}

// 响应式数据
const systemInitialized = ref(true);
const monitoring = ref(false);
const consoleLogs = ref<{ time: string; message: string; type: string }[]>([
  { time: new Date().toLocaleTimeString(), message: '┌─────────────────────────────────────────┐', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '│ Web Performance Monitoring SDK          │', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '│ 真实数据监控演示系统                   │', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '│ 版本: v1.0.1                           │', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '└─────────────────────────────────────────┘', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '欢迎使用真实性能监控系统', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '等待系统初始化...', type: 'system' },
  { time: new Date().toLocaleTimeString(), message: '系统准备就绪，可开始演示', type: 'system' }
]);
const performanceMetrics = ref<Record<MetricType, { value: string | number; rating: string; ratingClass: string }>>({
  fcp: { value: '--', rating: 'Poor', ratingClass: 'rating-poor' },
  lcp: { value: '--', rating: 'Poor', ratingClass: 'rating-poor' },
  cls: { value: '--', rating: 'Poor', ratingClass: 'rating-poor' },
  fid: { value: '--', rating: 'Poor', ratingClass: 'rating-poor' }
});
const visualizationBars = ref([
  { height: 0, color: 'linear-gradient(to top, #3498db, #2ecc71)', label: 'Load Time' },
  { height: 0, color: 'linear-gradient(to top, #3498db, #2ecc71)', label: 'Render Speed' },
  { height: 0, color: 'linear-gradient(to top, #3498db, #2ecc71)', label: 'Resource Load' },
  { height: 0, color: 'linear-gradient(to top, #3498db, #2ecc71)', label: 'Memory Usage' },
  { height: 0, color: 'linear-gradient(to top, #3498db, #2ecc71)', label: 'API Speed' }
]);

// API 数据相关
const apiList = ref<ApiData[]>([]);
const apiStats = ref({
  total: 0,
  success: 0,
  error: 0,
  avgDuration: 0
});

// DOM引用
const consoleRef = ref<HTMLElement | null>(null);
const visualizationRef = ref<HTMLElement | null>(null);

// 计算属性
const systemStatus = computed(() => {
  if (systemInitialized.value) {
    return { text: '✅ SDK 已在 main.ts 中初始化 - 真实监控系统运行中', class: 'status-active' };
  } else {
    return { text: '🚫 SDK 未初始化 - 系统待命', class: 'status-inactive' };
  }
});

// 辅助函数
const getCurrentTime = () => new Date().toLocaleTimeString();
const logMessage = (message: string, type: string = 'system') => {
  const log = { time: getCurrentTime(), message, type };
  consoleLogs.value.push(log);

  if (consoleLogs.value.length > 50) {
    consoleLogs.value.shift();
  }

  nextTick(() => {
    if (consoleRef.value) {
      consoleRef.value!.scrollTop = consoleRef.value!.scrollHeight;
    }
  });
};

// URL 格式化
const formatUrl = (url: string): string => {
  if (url.length > 60) {
    return url.substring(0, 60) + '...';
  }
  return url;
};

// 时间格式化
const formatTime = (timestamp: number): string => {
  return new Date(timestamp).toLocaleTimeString();
};

// 获取 SDK 性能数据
const getSDKPerformanceData = async (): Promise<void> => {
  try {
    const performanceData = await WebPerformanceSDK.getPerformanceData();

    if (performanceData && Array.isArray(performanceData) && performanceData.length > 0) {
      performanceData.forEach(item => {
        switch (item.metricName) {
          case 'FCP':
            const fcpValue = (item.value / 1000).toFixed(2);
            performanceMetrics.value.fcp.value = `${fcpValue}s`;
            updateMetricRating('fcp', parseFloat(fcpValue), 'time');
            logMessage(`📊 SDK提供的FCP数据: ${fcpValue}s`, 'success');
            break;

          case 'LCP':
            const lcpValue = (item.value / 1000).toFixed(2);
            performanceMetrics.value.lcp.value = `${lcpValue}s`;
            updateMetricRating('lcp', parseFloat(lcpValue), 'time');
            logMessage(`📊 SDK提供的LCP数据: ${lcpValue}s`, 'success');
            break;

          case 'CLS':
            const clsValue = item.value.toFixed(3);
            performanceMetrics.value.cls.value = clsValue;
            updateMetricRating('cls', parseFloat(clsValue), 'score');
            logMessage(`📊 SDK提供的CLS数据: ${clsValue}`, 'success');
            break;

          case 'FID':
          case 'INP':
            const fidValue = Math.round(item.value);
            performanceMetrics.value.fid.value = `${fidValue}ms`;
            updateMetricRating('fid', fidValue, 'time');
            logMessage(`📊 SDK提供的${item.metricName}数据: ${fidValue}ms`, 'success');
            break;
        }
      });
    }
  } catch (error) {
    logMessage(`⚠️ 获取SDK性能数据时出错: ${(error as Error).message}`, 'warning');
  }
};

// 获取 SDK API 数据
const getSdkApiData = async (): Promise<void> => {
  try {
    const apiData = await WebPerformanceSDK.getApiData();

    if (apiData && Array.isArray(apiData)) {
      apiList.value = apiData.slice(-10).reverse(); // 只显示最新的10条
      updateApiStats(apiData);
    }
  } catch (error) {
    logMessage(`⚠️ 获取SDK API数据时出错: ${(error as Error).message}`, 'warning');
  }
};

// 更新 API 统计
const updateApiStats = (apiData: any[]): void => {
  const total = apiData.length;
  const successCount = apiData.filter(api => api.success).length;
  const errorCount = total - successCount;
  const avgDuration = total > 0
    ? Math.round(apiData.reduce((sum, api) => sum + api.duration, 0) / total)
    : 0;

  apiStats.value = {
    total,
    success: successCount,
    error: errorCount,
    avgDuration
  };
};

// 刷新 API 数据
const refreshApiData = async (): Promise<void> => {
  logMessage('🔄 正在刷新 API 数据...', 'system');
  await getSdkApiData();
  logMessage(`✅ API 数据已刷新，共 ${apiList.value.length} 条记录`, 'success');
};

// 模拟 API 请求
const sendGetRequest = async (): Promise<void> => {
  logMessage('📥 正在发送 Axios GET 请求...', 'event');

  try {
    const startTime = Date.now();
    const response = await axios.get('http://localhost:3000/api/data', {
      params: {
        timestamp: Date.now(),
        message: 'Hello from GET'
      }
    });
    const duration = Date.now() - startTime;
    logMessage('GET 请求成功! 耗时: ' + duration + 'ms', 'success');
    logMessage('响应数据: ' + JSON.stringify(response.data).substring(0, 100) + '...', 'info');
    await refreshApiData();
  } catch (error) {
    logMessage(`❌ GET 请求失败: ${(error as Error).message}`, 'error');
  }
};

const sendPostRequest = async (): Promise<void> => {
  logMessage('📤 正在发送 Axios POST 请求...', 'event');

  try {
    const startTime = Date.now();
    const response = await axios.post('http://localhost:3000/api/data', {
      username: 'demo_user',
      email: 'demo@example.com',
      timestamp: Date.now()
    });
    const duration = Date.now() - startTime;
    logMessage('POST 请求成功! 耗时: ' + duration + 'ms', 'success');
    logMessage('响应数据: ' + JSON.stringify(response.data).substring(0, 100) + '...', 'info');
    await refreshApiData();
  } catch (error) {
    logMessage(`❌ POST 请求失败: ${(error as Error).message}`, 'error');
  }
};

const sendSlowRequest = async (): Promise<void> => {
  logMessage('🐌 正在发送慢请求 (延迟 2秒)...', 'event');

  try {
    const startTime = Date.now();
    const response = await axios.get('http://localhost:3000/api/slow', {
      params: { delay: 2000 }
    });
    const duration = Date.now() - startTime;
    logMessage(`✅ 慢请求完成! 耗时: ${duration}ms`, 'success');
    await refreshApiData();
  } catch (error) {
    logMessage(`❌ 慢请求失败: ${(error as Error).message}`, 'error');
  }
};

// 比较SDK数据和浏览器原生数据
const compareSDKWithBrowserData = async () => {
  logMessage('🔍 开始比较SDK数据与浏览器原生数据...', 'system');

  try {
    const collectedData = await WebPerformanceSDK.getCollectedData();

    if (collectedData && Array.isArray(collectedData)) {
      logMessage('✅ 已从SDK获取数据进行比较', 'success');

      if (collectedData.length > 0) {
        logMessage(`📊 SDK共收集到 ${collectedData.length} 条数据`, 'success');

        const perfData = collectedData.filter(d => d.type === 'performance');
        if (perfData.length > 0) {
          logMessage(`📊 SDK性能数据: ${perfData.map(d => `${d.metricName}:${d.value}`).join(', ')}`, 'system');
        }

        const apiData = collectedData.filter(d => d.type === 'api');
        if (apiData.length > 0) {
          logMessage(`🌐 SDK API数据: ${apiData.length} 条请求`, 'system');
        }
      }
    }
  } catch (error) {
    logMessage(`⚠️ 获取SDK数据比较时出错: ${(error as Error).message}`, 'warning');
  }

  if ('performance' in window) {
    const paintEntries = performance.getEntriesByType('paint');
    const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');

    if (fcpEntry) {
      logMessage(`🔍 浏览器原生FCP: ${(fcpEntry.startTime / 1000).toFixed(2)}s`, 'system');
    }
  }
};

// 初始化系统
const initializeSystem = () => {
  if (systemInitialized.value) {
    logMessage('系统已就绪，无需重复初始化', 'warning');
    return;
  }

  logMessage('🔧 正在启动性能监控系统...', 'system');

  try {
    logMessage('SDK 系统已就绪', 'success');
    systemInitialized.value = true;
    logMessage('✅ 监控系统已启动！', 'success');

    startSDKDataCollection();
    setTimeout(triggerInitialPerformanceEvents, 2000);
  } catch (error: any) {
    logMessage(`系统启动失败: ${error.message}`, 'error');
  }
};

// 开始定期获取SDK数据
let sdkDataCollectionInterval: NodeJS.Timeout | null = null;
let apiDataCollectionInterval: NodeJS.Timeout | null = null;

const startSDKDataCollection = () => {
  if (sdkDataCollectionInterval) clearInterval(sdkDataCollectionInterval);
  if (apiDataCollectionInterval) clearInterval(apiDataCollectionInterval);

  getSDKPerformanceData();
  getSdkApiData();

  sdkDataCollectionInterval = setInterval(async () => {
    if (systemInitialized.value) {
      await getSDKPerformanceData();
    }
  }, 3000);

  apiDataCollectionInterval = setInterval(async () => {
    if (systemInitialized.value) {
      await getSdkApiData();
    }
  }, 2000);
};

// 触发初始性能事件
const triggerInitialPerformanceEvents = () => {
  logMessage('🎯 触发初始性能指标收集', 'event');
  createArtificialPerformanceEvent();
};

// 开始监控
const startMonitoring = () => {
  if (!systemInitialized.value) {
    logMessage('请先初始化系统', 'error');
    return;
  }

  monitoring.value = true;
  logMessage('▶️ 性能监控已启动', 'success');
  startRealTimeUpdates();
  triggerArtificialPerformanceEvents();

  startSDKDataCollection();
};

// 停止监控
const stopMonitoring = () => {
  monitoring.value = false;
  logMessage('⏹️ 性能监控已停止', 'warning');
  if (artificialEventInterval) {
    clearInterval(artificialEventInterval);
    artificialEventInterval = null;
  }

  if (sdkDataCollectionInterval) {
    clearInterval(sdkDataCollectionInterval);
    sdkDataCollectionInterval = null;
  }
  if (apiDataCollectionInterval) {
    clearInterval(apiDataCollectionInterval);
    apiDataCollectionInterval = null;
  }
};

// 清空所有数据
const clearAllData = async () => {
  logMessage('🗑️ 正在清空所有数据...', 'system');
  try {
    await WebPerformanceSDK.clearData();

    // 尝试直接清除 IndexedDB 中的旧数据（包括所有4张表）
    try {
      const dbNames = ['WebPerformanceDB'];
      for (const dbName of dbNames) {
        const deleteRequest = indexedDB.deleteDatabase(dbName);
        deleteRequest.onsuccess = () => {
          logMessage(`✅ IndexedDB ${dbName} 已清除（包含所有表）`, 'success');
        };
        deleteRequest.onerror = () => {
          logMessage(`⚠️ IndexedDB ${dbName} 清除失败（可能不存在）`, 'warning');
        };
      }
    } catch (e) {
      logMessage('⚠️ IndexedDB 直接清除跳过', 'warning');
    }

    apiList.value = [];
    apiStats.value = { total: 0, success: 0, error: 0, avgDuration: 0 };
    logMessage('✅ 所有数据已清空', 'success');
    logMessage('💡 刷新页面以重新开始', 'system');
  } catch (error) {
    logMessage(`❌ 清空数据失败: ${(error as Error).message}`, 'error');
  }
};

// 生成报告
const generateReport = async () => {
  logMessage('📋 正在生成详细性能分析报告...', 'system');

  try {
    // 获取收集到的数据
    const collectedData = await WebPerformanceSDK.getCollectedData();

    if (!collectedData || collectedData.length === 0) {
      logMessage('⚠️ 暂无数据，请先采集一些数据（点击其他按钮）', 'warning');
      return;
    }

    logMessage(`✅ 获取到 ${collectedData.length} 条数据`, 'success');

    // 使用真实数据生成报告
    generateReportWithData(collectedData);

  } catch (error: any) {
    logMessage(`生成报告时出错: ${error.message}`, 'error');
    logMessage('💡 请尝试点击「清空缓存数据」然后刷新页面', 'system');
  }
};

// 使用数据生成报告
const generateReportWithData = (data: any[]) => {
  logMessage('📊 正在生成报告数据...', 'system');

  try {
    // 创建报告生成器
    const generator = createReportGenerator({ appId: 'performance-demo-app' });

    // 生成报告
    const report = generator.generate(data);

    logMessage('📊 完整性能分析报告已生成！', 'success');
    logMessage(`总体得分: ${report.overallScore} (${report.overallGrade})`, 'success');

    // 创建报告渲染器
    const renderer = createReportRenderer({ title: 'Web 性能分析报告' });

    // 渲染 HTML
    const html = renderer.render(report);

    // 在新窗口打开报告
    const reportWindow = window.open('', '_blank');
    if (reportWindow) {
      reportWindow.document.write(html);
      reportWindow.document.close();
      logMessage('✅ 报告已在新窗口打开！', 'success');
    } else {
      // 如果无法打开新窗口，则下载 HTML 文件
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'performance-report.html';
      a.click();
      URL.revokeObjectURL(url);
      logMessage('✅ 报告已下载！', 'success');
    }

  } catch (error: any) {
    logMessage(`生成报告时出错: ${error.message}`, 'error');
  }
};

// 启动实时更新
let updateInterval: NodeJS.Timeout | null = null;
let performanceInterval: NodeJS.Timeout | null = null;
let artificialEventInterval: NodeJS.Timeout | null = null;

const startRealTimeUpdates = (): void => {
  if (updateInterval) clearInterval(updateInterval);
  if (performanceInterval) clearInterval(performanceInterval);

  updateInterval = setInterval(async (): Promise<void> => {
    if (!monitoring.value) return;

    try {
      const performanceData = await WebPerformanceSDK.getPerformanceData();
      if (performanceData.length > 0) {
        logMessage(`📈 收集到 ${performanceData.length} 条性能数据`, 'success');
        processPerformanceData(performanceData);
        updateVisualization();
      }
    } catch (error) {
      updateVisualization();
    }
  }, 3000);
};

// 触发人工性能事件
const triggerArtificialPerformanceEvents = () => {
  if (artificialEventInterval) {
    clearInterval(artificialEventInterval);
  }

  artificialEventInterval = setInterval(() => {
    if (!monitoring.value) {
      if (artificialEventInterval) {
        clearInterval(artificialEventInterval);
        artificialEventInterval = null;
      }
      return;
    }
    createArtificialPerformanceEvent();
  }, 8000);

  createArtificialPerformanceEvent();
};

// 创建人工性能事件
const createArtificialPerformanceEvent = () => {
  logMessage('🔄 触发人工性能事件', 'event');

  const img = document.createElement('img');
  const svgData = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgNDAwIDQwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzM0OThkYiIvPjxjaXJjbGUgY3g9IjIwMCIgY3k9IjIwMCIgcj0iMTAwIiBmaWxsPSIjMmVjYzcxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPlRDUCBGVUxMIElNQUdFPC90ZXh0Pjwvc3ZnPg==';
  img.src = svgData;
  img.style.position = 'fixed';
  img.style.top = '50%';
  img.style.left = '50%';
  img.style.transform = 'translate(-50%, -50%)';
  img.style.width = '300px';
  img.style.height = '300px';
  img.style.opacity = '0';
  img.style.zIndex = '9999';
  img.id = 'large-content-element';
  document.body.appendChild(img);

  requestAnimationFrame(() => {
    img.style.transition = 'opacity 0.5s ease';
    img.style.opacity = '0.9';
  });

  setTimeout(() => {
    if (document.getElementById('large-content-element')) {
      document.body.removeChild(img);
    }
  }, 2000);

  simulateApiCall();
};

const simulateApiCall = async () => {
  try {
    logMessage('📡 模拟API请求', 'event');
    const resourceLoader = new Image();
    const startTime = Date.now();
    resourceLoader.src = `https://httpbin.org/delay/1?cache_bust=${Date.now()}`;

    resourceLoader.onload = () => {
      const duration = Date.now() - startTime;
      logMessage(`✅ API请求完成，耗时: ${duration}ms`, 'success');
    };

    resourceLoader.onerror = () => {
      const duration = Date.now() - startTime;
      logMessage(`❌ API请求失败，耗时: ${duration}ms`, 'error');
    };
  } catch (e) {
    logMessage(`API调用模拟出错: ${e}`, 'error');
  }
};

// 处理性能数据
const processPerformanceData = (performanceData: any[]) => {
  if (!Array.isArray(performanceData) || performanceData.length === 0) return;

  performanceData.forEach(metric => {
    switch (metric.metricName) {
      case 'FCP':
        const fcpValue = (metric.value / 1000).toFixed(2);
        performanceMetrics.value.fcp.value = `${fcpValue}s`;
        updateMetricRating('fcp', parseFloat(fcpValue), 'time');
        break;
      case 'LCP':
        const lcpValue = (metric.value / 1000).toFixed(2);
        performanceMetrics.value.lcp.value = `${lcpValue}s`;
        updateMetricRating('lcp', parseFloat(lcpValue), 'time');
        break;
      case 'CLS':
        const clsValue = metric.value.toFixed(3);
        performanceMetrics.value.cls.value = clsValue;
        updateMetricRating('cls', parseFloat(clsValue), 'score');
        break;
      case 'FID':
      case 'INP':
        const fidValue = Math.round(metric.value);
        performanceMetrics.value.fid.value = `${fidValue}ms`;
        updateMetricRating('fid', fidValue, 'time');
        break;
    }
  });

  const lastMetric = performanceData[performanceData.length - 1];
  logMessage(`SDK性能数据更新: ${lastMetric.metricName}=${lastMetric.value}`, 'success');
};

// 更新指标评级
const updateMetricRating = (type: MetricType, value: number, metricCategory: string) => {
  if (value === 0) return;

  let rating = 'Poor';
  let ratingClass = 'rating-poor';

  if (metricCategory === 'score') {
    if (value <= 0.1) {
      rating = 'Excellent';
      ratingClass = 'rating-good';
    } else if (value <= 0.25) {
      rating = 'Needs Improvement';
      ratingClass = 'rating-needs-improvement';
    }
  } else {
    if ((type === 'fcp' && value <= 1.8) || (type === 'lcp' && value <= 2.5) || (type === 'fid' && value <= 100)) {
      rating = 'Excellent';
      ratingClass = 'rating-good';
    } else if ((type === 'fcp' && value <= 3.0) || (type === 'lcp' && value <= 4.0) || (type === 'fid' && value <= 300)) {
      rating = 'Needs Improvement';
      ratingClass = 'rating-needs-improvement';
    }
  }

  performanceMetrics.value[type].rating = rating;
  performanceMetrics.value[type].ratingClass = ratingClass;
};

const updateVisualization = () => {
  visualizationBars.value = visualizationBars.value.map((bar, index) => {
    let height;
    if (index === 0 && performanceMetrics.value.lcp.value !== '--') {
      const lcpValue = parseFloat(performanceMetrics.value.lcp.value as string);
      height = Math.min(200, lcpValue * 40);
    } else if (index === 1 && performanceMetrics.value.fcp.value !== '--') {
      const fcpValue = parseFloat(performanceMetrics.value.fcp.value as string);
      height = Math.min(200, fcpValue * 50);
    } else {
      height = Math.random() * 180 + 20;
    }

    const colors = [
      'linear-gradient(to top, #3498db, #2ecc71)',
      'linear-gradient(to top, #e74c3c, #f39c12)',
      'linear-gradient(to top, #9b59b6, #3498db)',
      'linear-gradient(to top, #1abc9c, #2ecc71)',
      'linear-gradient(to top, #f1c40f, #e67e22)'
    ];

    return {
      ...bar,
      height,
      color: colors[index % colors.length]
    };
  });
};

const simulateUserActivity = () => {
  logMessage('👨‍💻 用户活动模拟中...', 'system');
  WebPerformanceSDK.trackEvent('demo_user_interaction', {
    timestamp: Date.now(),
    type: 'button_click_simulation',
    page_section: 'demo_panel'
  });
  logMessage('模拟用户点击交互', 'event');
  logMessage('模拟页面性能事件', 'event');
};

const refreshVisualization = () => {
  logMessage('🔄 实时数据可视化已刷新', 'success');
  updateVisualization();
};

onMounted(() => {
  logMessage('✅ 演示系统已加载完成', 'success');
  logMessage('🔧 SDK已在main.ts中初始化，系统就绪', 'success');

  startSDKDataCollection();
  setTimeout(triggerInitialPerformanceEvents, 2000);
});

onUnmounted(() => {
  if (updateInterval) clearInterval(updateInterval);
  if (performanceInterval) clearInterval(performanceInterval);
  if (artificialEventInterval) clearInterval(artificialEventInterval);
  if (sdkDataCollectionInterval) clearInterval(sdkDataCollectionInterval);
  if (apiDataCollectionInterval) clearInterval(apiDataCollectionInterval);

  const idsToRemove = ['large-content-element', 'shifting-element', 'test-button'];
  idsToRemove.forEach(id => {
    const el = document.getElementById(id);
    if (el && document.body.contains(el)) {
      document.body.removeChild(el);
    }
  });
});
</script>

<style scoped>
.realtime-monitoring-dashboard {
  font-family: 'Microsoft YaHei', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
  color: #333;
  width: 100%;
}

.container {
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.header {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 40px 30px;
  text-align: center;
}

.header h1 {
  font-size: 2.8em;
  margin-bottom: 15px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.header p {
  font-size: 1.3em;
  opacity: 0.9;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 1.1em;
  color: #bdc3c7;
  margin-top: 10px;
}

.content {
  padding: 40px;
}

.dashboard {
  display: grid;
  grid-template-columns: 1fr;
  gap: 25px;
  margin-bottom: 40px;
}

.full-width {
  width: 100%;
  min-width: 0;
}

.card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #e9ecef;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.card h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  border-bottom: 3px solid #3498db;
  padding-bottom: 12px;
  font-size: 1.4em;
}

.metrics-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
  margin: 20px 0;
}

.metric-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: scale(1.02);
}

.metric-value {
  font-size: 2.2em;
  font-weight: bold;
  color: #e74c3c;
  margin: 12px 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.metric-label {
  color: #666;
  font-size: 1em;
  margin-bottom: 8px;
}

.metric-description {
  color: #7f8c8d;
  font-size: 0.85em;
  line-height: 1.4;
}

.api-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin: 20px 0;
}

.api-stat-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  border: 1px solid #e9ecef;
}

.stat-label {
  color: #666;
  font-size: 0.9em;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 2em;
  font-weight: bold;
  color: #3498db;
}

.stat-value.success {
  color: #27ae60;
}

.stat-value.error {
  color: #e74c3c;
}

.api-list {
  margin-top: 20px;
  max-height: 300px;
  overflow-y: auto;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 10px;
}

.api-item {
  display: grid;
  grid-template-columns: 80px 1fr 80px 80px 120px;
  gap: 10px;
  align-items: center;
  padding: 12px 15px;
  margin-bottom: 8px;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #27ae60;
  transition: all 0.2s ease;
}

.api-item:hover {
  transform: translateX(5px);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.api-item.api-error {
  border-left-color: #e74c3c;
}

.api-method {
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 4px;
  text-align: center;
  font-size: 0.85em;
  color: white;
}

.method-get {
  background: #27ae60;
}

.method-post {
  background: #3498db;
}

.method-put {
  background: #f39c12;
}

.method-delete {
  background: #e74c3c;
}

.api-url {
  font-size: 0.9em;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.api-status {
  text-align: center;
  font-weight: bold;
}

.api-duration {
  text-align: center;
  color: #666;
}

.api-time {
  text-align: right;
  color: #999;
  font-size: 0.85em;
}

.no-data {
  text-align: center;
  color: #999;
  padding: 40px;
  font-style: italic;
}

.btn-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin: 30px 0;
}

.btn {
  flex: 1;
  min-width: 120px;
  max-width: 200px;
  margin: 5px;
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  border: none;
  padding: 15px 35px;
  border-radius: 30px;
  cursor: pointer;
  font-size: 1.1em;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(52, 152, 219, 0.4);
  font-weight: 600;
}

.btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(52, 152, 219, 0.6);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0 8px 25px rgba(100, 100, 100, 0.2);
}

.btn-success {
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  box-shadow: 0 8px 25px rgba(46, 204, 113, 0.4);
}

.btn-success:hover:not(:disabled) {
  box-shadow: 0 12px 35px rgba(46, 204, 113, 0.6);
}

.btn-warning {
  background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
  box-shadow: 0 8px 25px rgba(243, 156, 18, 0.4);
}

.btn-info {
  background: linear-gradient(135deg, #1abc9c 0%, #16a085 100%);
  box-shadow: 0 8px 25px rgba(26, 188, 156, 0.4);
}

.btn-danger {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  box-shadow: 0 8px 25px rgba(231, 76, 60, 0.4);
}

.status-indicator {
  padding: 18px;
  border-radius: 12px;
  margin: 20px 0;
  text-align: center;
  font-size: 1.2em;
  font-weight: bold;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.status-active {
  background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
  color: #155724;
  border-color: #c3e6cb;
}

.status-inactive {
  background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
  color: #721c24;
  border-color: #f5c6cb;
}

.console {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 25px;
  border-radius: 12px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  max-height: 300px;
  overflow-y: auto;
  margin: 20px 0;
  font-size: 0.9em;
  border: 1px solid #333;
}

.console-line {
  margin: 5px 0;
  padding: 3px 0;
  line-height: 1.5;
}

.console-line.system {
  color: #569cd6;
}

.console-line.success {
  color: #4ec9b0;
}

.console-line.warning {
  color: #d7ba7d;
}

.console-line.error {
  color: #f44747;
}

.console-line.event {
  color: #ce9178;
}

.real-time-visualization {
  height: 250px;
  background: linear-gradient(45deg, #2c3e50, #34495e);
  border-radius: 15px;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  padding: 30px 20px;
  margin: 30px 0 10px 0;
  position: relative;
  overflow: hidden;
}

.real-time-visualization::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(transparent 50%, rgba(255, 255, 255, 0.1) 50%);
  background-size: 100% 30px;
  pointer-events: none;
}

.bar-container {
  position: relative;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar {
  width: 35px;
  border-radius: 5px 5px 0 0;
  transition: height 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.2);
}

.bar-label {
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 0.8em;
  text-align: center;
}

.rating-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8em;
  font-weight: bold;
  display: inline-block;
  margin-top: 8px;
}

.rating-good {
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
}

.rating-needs-improvement {
  background: linear-gradient(135deg, #f39c12 0%, #f1c40f 100%);
  color: white;
}

.rating-poor {
  background: linear-gradient(135deg, #e74c3c 0%, #e67e22 100%);
  color: white;
}

.disclaimer-text {
  font-size: 0.85em;
  color: #7f8c8d;
  text-align: center;
  margin-bottom: 20px;
  font-style: italic;
}

.pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(52, 152, 219, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(52, 152, 219, 0);
  }
}

.footer {
  text-align: center;
  padding: 30px;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: #ecf0f1;
  border-top: 1px solid #34495e;
}

.footer h3 {
  margin-bottom: 15px;
  color: #3498db;
}

@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
  }

  .header h1 {
    font-size: 2.2em;
  }

  .content {
    padding: 20px;
  }

  .api-item {
    grid-template-columns: 60px 1fr 60px;
    grid-template-rows: auto auto;
  }

  .api-duration, .api-time {
    grid-column: span 3;
    text-align: left;
  }

  .btn {
    padding: 12px 25px;
    font-size: 1em;
    display: block;
    margin: 10px auto;
    width: 90%;
    max-width: 300px;
  }
}
</style>
