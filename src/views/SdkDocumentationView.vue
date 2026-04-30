<template>
  <div class="sdk-documentation">
    <div class="header">
      <h1>Web性能监控SDK文档</h1>
      <p>深入了解如何使用我们的性能监控解决方案</p>
    </div>

    <div class="content">
      <section class="overview">
        <h2>SDK概述</h2>
        <p>Web性能监控SDK是一个轻量级的JavaScript库，用于监控网页的性能指标。它可以帮助开发者收集关键的用户体验指标，如加载时间、资源性能、交互响应等。</p>

        <div class="features">
          <h3>核心功能</h3>
          <ul>
            <li><strong>Core Web Vitals</strong>: 收集FCP、LCP、CLS、FID等核心指标</li>
            <li><strong>资源监控</strong>: 跟踪CSS、JS、图片等资源的加载性能</li>
            <li><strong>API性能</strong>: 监控API请求的响应时间</li>
            <li><strong>自定义指标</strong>: 允许添加业务相关的自定义性能指标</li>
            <li><strong>错误追踪</strong>: 捕获前端JavaScript错误</li>
          </ul>
        </div>
      </section>

      <section class="installation">
        <h2>安装方法</h2>
        <p>可以通过npm安装:</p>
        <pre><code>npm install web-performance-sdk</code></pre>

        <p>或通过CDN引入:</p>
        <pre><code>&lt;script src="https://cdn.jsdelivr.net/npm/web-performance-sdk/dist/index.min.js"&gt;&lt;/script&gt;</code></pre>
      </section>

      <section class="usage">
        <h2>基本使用</h2>
        <p>在项目中导入并初始化SDK:</p>
        <pre><code>import WebPerformanceSDK from 'web-performance-sdk';

WebPerformanceSDK.init({
  appId: 'your-app-id',
  apiKey: 'your-api-key',
  collectResourceTiming: true,
  collectUserTiming: true,
  collectNavigationTiming: true,
  autoTrackPerformance: true,
  reportUrl: 'https://your-domain.com/api/performance-report'
});</code></pre>
      </section>

      <section class="configuration">
        <h2>配置选项</h2>
        <table class="config-table">
          <thead>
            <tr>
              <th>参数</th>
              <th>类型</th>
              <th>默认值</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>appId</td>
              <td>string</td>
              <td>''</td>
              <td>应用唯一标识符</td>
            </tr>
            <tr>
              <td>apiKey</td>
              <td>string</td>
              <td>''</td>
              <td>用于验证的API密钥</td>
            </tr>
            <tr>
              <td>collectResourceTiming</td>
              <td>boolean</td>
              <td>false</td>
              <td>是否收集资源加载时间</td>
            </tr>
            <tr>
              <td>collectUserTiming</td>
              <td>boolean</td>
              <td>false</td>
              <td>是否收集用户计时API数据</td>
            </tr>
            <tr>
              <td>collectNavigationTiming</td>
              <td>boolean</td>
              <td>false</td>
              <td>是否收集导航时间数据</td>
            </tr>
            <tr>
              <td>autoTrackPerformance</td>
              <td>boolean</td>
              <td>false</td>
              <td>是否自动跟踪性能</td>
            </tr>
            <tr>
              <td>reportUrl</td>
              <td>string</td>
              <td>''</td>
              <td>性能数据上报地址</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="best-practices">
        <h2>最佳实践</h2>
        <ul>
          <li><strong>早期初始化</strong>: 在页面加载的早期阶段初始化SDK</li>
          <li><strong>合理配置</strong>: 根据实际需求开启相应的监控功能</li>
          <li><strong>隐私保护</strong>: 注意避免收集敏感信息</li>
          <li><strong>数据上报频率</strong>: 平衡监控精度和数据量</li>
          <li><strong>错误处理</strong>: 确保SDK异常不会影响主业务流程</li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
// 文档组件不需要额外逻辑
</script>

<style scoped>
.sdk-documentation {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  line-height: 1.6;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
}

.header h1 {
  margin-bottom: 10px;
}

.content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  overflow: hidden;
}

.overview,
.installation,
.usage,
.configuration,
.best-practices {
  padding: 30px;
  border-bottom: 1px solid #eee;
}

.overview h2,
.installation h2,
.usage h2,
.configuration h2,
.best-practices h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.features ul,
.best-practices ul {
  padding-left: 20px;
}

.features li,
.best-practices li {
  margin-bottom: 10px;
}

pre {
  background-color: #2d3748;
  color: #e2e8f0;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 14px;
  line-height: 1.4;
}

.config-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.config-table th,
.config-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.config-table th {
  background-color: #f8f9fa;
  font-weight: bold;
}

.config-table tr:nth-child(even) {
  background-color: #f9f9f9;
}

@media (max-width: 768px) {
  .sdk-documentation {
    padding: 10px;
  }

  .overview,
  .installation,
  .usage,
  .configuration,
  .best-practices {
    padding: 20px;
  }
}
</style>