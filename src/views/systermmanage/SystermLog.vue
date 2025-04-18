<template>
  <div class="systerm-log">
    <el-card class="log-card">
      <template #header>
        <div class="card-header">
          <span>系统日志</span>
        </div>
      </template>
      <div class="search-container">
        <el-input
          v-model="searchQuery"
          placeholder="用户名搜索"
          class="search-input"
          :prefix-icon="Search"
          clearable
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
      </div>
      <el-table :data="filteredLogList" border>
        <el-table-column prop="username" label="用户名" min-width="120" />
        <el-table-column prop="ip" label="IP地址" min-width="140" />
        <el-table-column prop="browser" label="浏览器" min-width="100" />
        <el-table-column prop="requestTime" label="请求耗时(ms)" min-width="120" />
        <el-table-column prop="date" label="访问日期" min-width="160" />
        <el-table-column prop="status" label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '成功' ? 'success' : 'danger'" size="small">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="访问路径" min-width="180" show-overflow-tooltip />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'

// 生成随机IP地址
const generateRandomIP = () => {
  return Array(4).fill(0).map(() => Math.floor(Math.random() * 256)).join('.')
}

// 生成随机请求时间
const generateRandomTime = () => {
  return Math.floor(Math.random() * 1000) + 100
}

// 生成随机日期（最近30天内）
const generateRandomDate = () => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * 30))
  return date.toISOString().split('T')[0]
}

const browsers = ['Chrome', 'Firefox', 'Edge', 'Safari']
const usernames = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十']
const paths = [
  '/dashboard',
  '/monitor/environment',
  '/monitor/deformation',
  '/alarmmanagement/alarmdashboard',
  '/systermmanage/setting',
  '/forecast/resultshow',
  '/personal/perinformation'
]

const logList = ref(Array(20).fill(null).map((_, index) => ({
  id: index + 1,
  username: usernames[Math.floor(Math.random() * usernames.length)],
  ip: generateRandomIP(),
  browser: browsers[Math.floor(Math.random() * browsers.length)],
  requestTime: generateRandomTime(),
  date: generateRandomDate(),
  status: Math.random() > 0.1 ? '成功' : '失败',
  path: paths[Math.floor(Math.random() * paths.length)]
})))

const searchQuery = ref('')

const filteredLogList = computed(() => {
  return logList.value.filter(item => 
    item.username.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    item.ip.includes(searchQuery.value)
  )
})

const handleSearch = () => {
  // 搜索逻辑已通过计算属性实现
}
</script>

<style scoped>
.systerm-log {
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}

.log-card {
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-light);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: var(--el-text-color-primary);
}

:deep(.el-card__header) {
  border-bottom: 1px solid var(--el-border-color-light);
  padding: 15px 20px;
}

:deep(.el-table) {
  --el-table-border-color: var(--el-border-color-lighter);
  --el-table-header-bg-color: var(--el-fill-color-light);
  --el-table-row-hover-bg-color: var(--el-fill-color);
}

.search-container {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  margin-bottom: 8px;
  background-color: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light);
}

.search-input {
  width: 300px;
  margin-right: 12px;
}

:deep(.el-input__wrapper) {
  background-color: var(--el-fill-color-blank);
  border-radius: 4px;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--el-border-color-hover) inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--el-color-primary) inset;
}
</style>