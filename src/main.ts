import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 导入性能监控SDK
import { sdk as WebPerformanceSDK } from 'web-performance-sdk'


// 初始化性能监控SDK
WebPerformanceSDK.init({
  appId: 'performance-demo-app',
  reportUrl: '/api/performance-report', // 实际项目中应替换为真实的上报地址
  enablePerformance: true,
  enableError: true,
  enableApi: true,
  enableResource: true,
  sampleRate: 1,
  debug: true,
  // 缓存配置 - 有效期1天
  cacheExpireTime: 1 * 24 * 60 * 60 * 1000,
  maxLocalCache: 500,
  enableIndexedDB: true
})

console.log('Web Performance SDK initialized')

// 将SDK实例暴露到全局window对象，以便其他页面可以访问
window['WebPerformanceSDK'] = WebPerformanceSDK
// 同时创建一个备用引用
window['__webPerformanceSDK'] = WebPerformanceSDK
// 以及一个带版本的引用
window['WebPerformanceSDK_v1'] = WebPerformanceSDK

// 添加一个初始化标记
window['__webPerformanceSDKInitialized'] = true

const app = createApp(App)

app.use(router)

app.mount('#app')
