import { createRouter, createWebHistory } from 'vue-router'
import RealtimeMonitoringView from '../views/RealtimeMonitoringView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'realtime-monitoring',
      // 实时监控演示页面 - 设为首页
      component: RealtimeMonitoringView,
    },
    {
      path: '/realtime-monitoring',
      name: 'realtime-monitoring-alt',
      // 实时监控演示页面
      component: RealtimeMonitoringView,
    },
  ],
})

export default router
