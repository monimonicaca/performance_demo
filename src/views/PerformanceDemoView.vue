<template>
  <div class="performance-demo">
    <div class="header">
      <h1>Web性能监控SDK演示</h1>
      <p>此页面展示如何使用我们的Web性能监控SDK</p>
    </div>

    <div class="demo-section">
      <h2>基本功能演示</h2>

      <div class="controls">
        <button @click="startMonitoring" class="btn btn-primary">启动性能监控</button>
        <button @click="stopMonitoring" class="btn btn-secondary">停止性能监控</button>
        <button @click="collectMetrics" class="btn btn-info">手动收集指标</button>
        <button @click="simulatePerformanceEvent" class="btn btn-warning">模拟性能事件</button>
      </div>

      <div class="metrics-display">
        <h3>实时性能数据</h3>
        <div v-if="metrics.length === 0" class="no-data">
          暂无性能数据，请启动监控或手动收集指标
        </div>
        <div v-else class="metrics-list">
          <div v-for="(metric, index) in metrics" :key="index" class="metric-item">
            <strong>{{ metric.name }}</strong>: {{ metric.value }} {{ metric.unit }}
            <span class="timestamp">({{ metric.timestamp }})</span>
          </div>
        </div>
      </div>

      <div class="performance-visualization">
        <h3>性能可视化</h3>
        <div class="loading-simulation" v-if="showSimulatedLoad">
          <h4>模拟页面加载...</h4>
          <div class="loader">Loading...</div>
        </div>
      </div>
    </div>

    <div class="sdk-features">
      <h2>SDK功能特点</h2>
      <ul>
        <li>页面加载时间监测 (FCP, LCP, FID, CLS)</li>
        <li>资源加载性能监控</li>
        <li>API请求耗时跟踪</li>
        <li>内存使用情况监控</li>
        <li>自定义性能指标收集</li>
        <li>性能数据实时上报</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// 导入性能监控SDK
import { sdk as WebPerformanceSDK } from 'web-performance-sdk';

// 响应式数据
const metrics = ref<any[]>([]);
const monitoring = ref(false);
const showSimulatedLoad = ref(false);

// 启动性能监控
const startMonitoring = () => {
  if (!monitoring.value) {
    // 初始化SDK并开始监控
    WebPerformanceSDK.init({
      appId: 'demo-app',
      reportUrl: '/api/performance-report', // 模拟上报地址
      enablePerformance: true,
      enableError: true,
      enableApi: true,
      enableResource: true,
      sampleRate: 1,
      debug: true
    });

    monitoring.value = true;
    console.log('性能监控已启动');

    // 添加一些示例数据
    addSampleMetric('监控状态', '运行中', '');
  }
};

// 停止性能监控
const stopMonitoring = () => {
  WebPerformanceSDK.destroy();
  monitoring.value = false;
  console.log('性能监控已停止');
  addSampleMetric('监控状态', '已停止', '');
};

// 手动收集性能指标
const collectMetrics = async () => {
  // 收集基本性能指标
  try {
    const performanceData = await WebPerformanceSDK.getPerformanceData();
    console.log('已收集的性能数据:', performanceData);

    // 添加示例数据（实际应用中会从SDK获取真实数据）
    addSampleMetric('FCP', (Math.random() * 2 + 0.5).toFixed(2), '秒');
    addSampleMetric('LCP', (Math.random() * 4 + 1).toFixed(2), '秒');
    addSampleMetric('CLS', (Math.random() * 0.1).toFixed(3), '');
    addSampleMetric('FID', (Math.random() * 100).toFixed(0), '毫秒');
    addSampleMetric('首次资源加载', (Math.random() * 3).toFixed(2), '秒');
  } catch (error) {
    console.error('获取收集的数据失败:', error);
  }

  console.log('性能指标已收集');
};

// 模拟性能事件
const simulatePerformanceEvent = () => {
  showSimulatedLoad.value = true;

  // 模拟页面加载过程
  setTimeout(() => {
    addSampleMetric('模拟加载时间', (Math.random() * 2 + 0.5).toFixed(2), '秒');
    showSimulatedLoad.value = false;

    // 追踪自定义事件
    WebPerformanceSDK.trackEvent('simulated_load_complete', {
      duration: (Math.random() * 2 + 0.5).toFixed(2),
      timestamp: new Date().toISOString()
    });
  }, 2000);
};

// 添加样本指标
const addSampleMetric = (name: string, value: string, unit: string) => {
  const timestamp = new Date().toLocaleTimeString();
  metrics.value.push({
    name,
    value,
    unit,
    timestamp
  });

  // 限制最大显示数量
  if (metrics.value.length > 20) {
    metrics.value.shift();
  }
};

onMounted(() => {
  console.log('性能监控演示页面已加载');
});

onUnmounted(() => {
  if (monitoring.value) {
    WebPerformanceSDK.destroy();
  }
});
</script>

<style scoped>
.performance-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.header h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.demo-section {
  margin-bottom: 30px;
}

.controls {
  margin: 20px 0;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
}

.btn-secondary {
  background-color: #95a5a6;
  color: white;
}

.btn-secondary:hover {
  background-color: #7f8c8d;
}

.btn-info {
  background-color: #1abc9c;
  color: white;
}

.btn-info:hover {
  background-color: #16a085;
}

.btn-warning {
  background-color: #f39c12;
  color: white;
}

.btn-warning:hover {
  background-color: #e67e22;
}

.metrics-display {
  margin: 20px 0;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.metrics-list {
  margin-top: 15px;
}

.metric-item {
  padding: 8px;
  margin: 5px 0;
  background-color: white;
  border-radius: 4px;
  border-left: 4px solid #3498db;
}

.timestamp {
  float: right;
  color: #7f8c8d;
  font-size: 0.9em;
}

.no-data {
  color: #7f8c8d;
  font-style: italic;
  padding: 10px;
}

.performance-visualization {
  margin: 20px 0;
  padding: 20px;
  background-color: #ecf0f1;
  border-radius: 8px;
}

.loader {
  display: inline-block;
  width: 40px;
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top-color: #3498db;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.sdk-features {
  margin-top: 30px;
  padding: 20px;
  background-color: #e8f4fc;
  border-radius: 8px;
}

.sdk-features ul {
  columns: 2;
  column-gap: 30px;
  margin: 0;
  padding-left: 20px;
}

.sdk-features li {
  margin-bottom: 10px;
  line-height: 1.5;
}
</style>