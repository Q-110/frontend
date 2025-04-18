<template>
  <div class="global-alarm">
    <!-- 告警弹窗将在组件挂载时自动显示 -->
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { ElMessageBox } from 'element-plus'
import { Timer, CaretTop, CaretBottom, Remove } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useTabsStore } from '@/store/tabs'
import { useUserStore } from '@/store/auth'
import axios from 'axios'

const router = useRouter()
const tabsStore = useTabsStore()
const userStore = useUserStore()
const { addTab, setCurrentTab } = tabsStore

// 传感器阈值配置
const sensorThresholds = {
  'P1': { warning: 0.0020, danger: 0.0030 },
  'PD-1': { warning: 0, danger: 0.002 },
  'P2': { warning: -0.001, danger: 0.000 },
  'P3': { warning: -0.001, danger: 0.001 },
  'PA-4': { warning: 0.012, danger: 0.20 },
  'P4': { warning: 0.013, danger: 0.22 },
  'PE-1': { warning: 0.210, danger: 0.260 },
  'P5': { warning: 0.2860, danger: 0.2980 },
  'PB-5': { warning: 0.2750, danger: 0.2850 },
  'P6': { warning: 0.2650, danger: 0.2760 },
  'P7': { warning: 0.001, danger: 0.010 },
  'PC-7': { warning: 0.080, danger: 0.120 },
  'P8': { warning: 0, danger: 0.002 },
  'P9': { warning: 0, danger: 0.002 },
  'P10': { warning: 0.0030, danger: 0.0040 }
}

// 实时数据
const realTimeData = ref([
  // {
  //   timestamp: new Date().getTime(),
  //   sensorId: 'P1',
  //   value: 0.0018,
  //   location: '大坝上游坝面',
  //   depth: '15m',
  //   trend: 'down',
  //   changeRate: -0.0001,
  //   lastUpdate: new Date().getTime() - 300000
  // },
  // {
  //   timestamp: new Date().getTime(),
  //   sensorId: 'PD-1',
  //   value: 0.0012,
  //   location: '大坝上游坝面',
  //   depth: '15m',
  //   trend: 'up',
  //   changeRate: +0.0001,
  //   lastUpdate: new Date().getTime() - 300000
  // },
  // {
  //   timestamp: new Date().getTime() - 1000,
  //   sensorId: 'P2',
  //   value: 0.0001,
  //   location: '大坝中部坝面',
  //   depth: '20m',
  //   trend: 'up',
  //   changeRate: +0.0001,
  //   lastUpdate: new Date().getTime() - 600000
  // },
  // {
  //   timestamp: new Date().getTime() - 2000,
  //   sensorId: 'P3',
  //   value: 0.0001,
  //   location: '大坝下游坝面',
  //   depth: '25m',
  //   trend: 'down',
  //   changeRate: -0.00001,
  //   lastUpdate: new Date().getTime() - 900000
  // },
  { 
    timestamp: new Date().getTime() - 2000, 
    sensorId: 'PA-4', 
    value: 0.0109,
    location: '大坝下游坝面',
    depth: '25m',
    trend: 'up',
    changeRate: +0.0002,
    lastUpdate: new Date().getTime() - 900000
  }
])

// 发送告警通知（邮件和钉钉）
const sendAlarmNotification = async (warningData) => {
  try {
    const notificationData = {
      to: ['2691068922@qq.com', '2351576630@qq.com'],
      subject: '大坝监测系统 - 数据告警提醒',
      content: warningData.map(data => {
        const trendIcon = data.trend === 'up' ? '↑' : data.trend === 'down' ? '↓' : '→'
        const changeRateText = data.changeRate > 0 ? `+${data.changeRate}` : `${data.changeRate}`
        return `
          传感器: ${data.sensorId}
          位置: ${data.location}
          状态: ${data.statusText}
          当前值: ${data.value} KPa
          变化趋势: ${trendIcon} ${changeRateText} KPa/d
          ----------------------------------------
        `
      }).join('\n')
    }

    await axios.post('http://localhost:3000/api/send-notification', notificationData)
    console.log('告警通知发送成功')
  } catch (error) {
    console.error('告警通知发送失败:', error)
  }
}

// 获取传感器状态
function getSensorStatus(sensorId, value) {
  const threshold = sensorThresholds[sensorId]
  if (value >= threshold.danger) {
    return {
      status: 'danger',
      statusText: '危险',
      valueColor: '#F56C6C'
    }
  } else if (value >= threshold.warning) {
    return {
      status: 'warning',
      statusText: '警告',
      valueColor: '#E6A23C'
    }
  } else {
    return {
      status: 'success',
      statusText: '正常',
      valueColor: '#67C23A'
    }
  }
}

// 处理跳转到告警仪表盘
const handleNavigateToAlarmDashboard = () => {
  router.push('/alarmmanagement/alarmdashboard')
  addTab("告警仪表盘", '/alarmmanagement/alarmdashboard', 'Tickets')
  setCurrentTab('告警仪表盘','/alarmmanagement/alarmdashboard')
  ElMessageBox.close()
}

// 检查告警状态并显示弹窗
const checkAlarmStatus = () => {
  const warningData = []

  realTimeData.value.forEach(data => {
    const sensorStatus = getSensorStatus(data.sensorId, data.value)
    if (sensorStatus.status === 'warning' || sensorStatus.status === 'danger') {
      warningData.push({
        sensorId: data.sensorId,
        value: data.value,
        location: data.location,
        trend: data.trend,
        changeRate: data.changeRate,
        status: sensorStatus.status,
        statusText: sensorStatus.statusText,
        valueColor: sensorStatus.valueColor
      })
    }
  })

  if (warningData.length > 0) {
    // 发送告警通知（邮件和钉钉）
    sendAlarmNotification(warningData)

    const warningMessage = warningData.map(data => {
      const trendIcon = data.trend === 'up' ? '↑' : data.trend === 'down' ? '↓' : '→'
      const changeRateText = data.changeRate > 0 ? `+${data.changeRate}` : `${data.changeRate}`
      return `
      <div class="warning-item" style="border: 2px solid ${data.valueColor}40;">
        <div class="warning-item-header" style="background-color: ${data.valueColor}10;">
          <div class="warning-icon" style="background-color: ${data.valueColor}">
            <i class="el-icon-warning"></i>
          </div>
          <div class="header-content">
            <div class="sensor-name">传感器 ${data.sensorId}</div>
            <div class="sensor-location">${data.location}</div>
          </div>
          <div class="status-badge" style="background-color: ${data.valueColor}">
            ${data.statusText}
          </div>
        </div>
        <div class="warning-item-content">
          <div class="info-row">
            <span class="info-label">当前值:</span>
            <span class="info-value" style="color: ${data.valueColor}; font-weight: bold;">
              ${data.value} KPa
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">变化趋势:</span>
            <span class="info-value">
              <span class="trend-icon" style="color: ${data.trend === 'up' ? '#F56C6C' : data.trend === 'down' ? '#E6A23C' : '#909399'}">${trendIcon}</span>
              <span class="change-rate">${changeRateText} KPa/d</span>
            </span>
          </div>
        </div>
      </div>`
    }).join('')

    ElMessageBox.alert(
      `<div class="warning-container">
        <div class="warning-header">
          <div class="warning-title">
            <i class="el-icon-warning" style="font-size: 36px; color: #F56C6C;"></i>
            <span style="font-size: 24px;">⚠️ 数据告警提醒</span>
          </div>
          <div class="warning-subtitle">请立即关注以下传感器数据异常情况</div>
        </div>
        <div class="warning-items-container">
          ${warningMessage}
        </div>
      </div>`,
      '',
      {
        dangerouslyUseHTMLString: true,
        showCancelButton: true,
        confirmButtonText: '立即处理',
        cancelButtonText: '我知道了',
        confirmButtonClass: 'process-button',
        cancelButtonClass: 'custom-confirm-button',
        customClass: {
          container: 'custom-message-box',
          message: 'custom-message'
        },
        distinguishCancelAndClose: true,
        callback: (action) => {
          if (action === 'confirm') {
            handleNavigateToAlarmDashboard()
          }
        }
      }
    )
  }
}

// 组件挂载时检查告警状态
onMounted(() => {
  if (userStore.token) {
    setTimeout(() => {
      checkAlarmStatus()
    }, 1000)
  }
})

// 监听用户登录状态
watch(() => userStore.token, (newToken) => {
  if (newToken) {
    setTimeout(() => {
      checkAlarmStatus()
    }, 1000)
  }
})
</script>

<style>
.warning-container {
  padding: 20px;
}

.warning-header {
  margin-bottom: 25px;
  text-align: center;
}

.warning-items-container {
  display: grid;
  gap: 15px;
}

.warning-item {
  width: 350px;
  height: auto;
  border-radius: 8px;
  overflow: hidden;
  background: var(--el-bg-color);
  box-shadow: var(--el-box-shadow-light);
  transition: all 0.3s ease;
}

.warning-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--el-box-shadow);
}

.warning-item-header {
  padding: 12px 15px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-content {
  flex: 1;
}

.warning-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.warning-icon i {
  color: white;
  font-size: 18px;
}

.sensor-name {
  font-weight: bold;
  font-size: 16px;
  color: var(--el-text-color-primary);
  margin-bottom: 4px;
}

.sensor-location {
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 4px;
  color: white;
  font-size: 13px;
}

.warning-item-content {
  padding: 15px;
  background: var(--el-bg-color-overlay);
}

.info-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.info-row:last-child {
  margin-bottom: 0;
}

.info-label {
  color: var(--el-text-color-regular);
  width: 80px;
  font-size: 14px;
}

.info-value {
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.trend-icon {
  font-size: 18px;
  font-weight: bold;
}

.change-rate {
  color: var(--el-text-color-regular);
}

:deep(.custom-message-box) {
  width: 800px;
  max-width: 95%;
  border-radius: 8px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color);
}

:deep(.custom-message) {
  max-height: 400px;
  overflow-y: auto;
  padding-right: 10px;
  color: var(--el-text-color-primary);
}

:deep(.custom-message)::-webkit-scrollbar {
  width: 6px;
}

:deep(.custom-message)::-webkit-scrollbar-thumb {
  background-color: var(--el-text-color-disabled);
  border-radius: 3px;
}

:deep(.process-button) {
  background-color: #F56C6C !important;
  border-color: #F56C6C !important;
  color: white !important;
  padding: 12px 24px !important;
  font-size: 14px !important;
  border-radius: 4px !important;
}

:deep(.process-button):hover {
  background-color: #f78989 !important;
  border-color: #f78989 !important;
}

:deep(.custom-confirm-button) {
  background-color: #409EFF !important;
  border-color: #409EFF !important;
  color: white !important;
  padding: 12px 24px !important;
  font-size: 14px !important;
  border-radius: 4px !important;
}

:deep(.custom-confirm-button):hover {
  background-color: #79bbff !important;
  border-color: #79bbff !important;
}

:deep(.el-message-box__btns) {
  display: flex;
  flex-direction: row-reverse;
  gap: 12px;
}

:deep(.el-message-box__btns button:nth-child(2)) {
  margin-left: 0;
}

:deep(.el-message-box__header) {
  display: none;
}
</style>
