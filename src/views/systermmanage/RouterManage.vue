<template>
  <div class="router-manage">
    <el-card class="router-card">
      <template #header>
        <div class="card-header">
          <span>路由管理</span>
        </div>
      </template>
      <div class="search-container">
        <el-input
          v-model="searchQuery"
          placeholder="路径搜索"
          class="search-input"
          :prefix-icon="Search"
          clearable
          @keyup.enter="handleSearch"
        />
        <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
      </div>
      <el-table :data="filteredRouterList" border>
        <el-table-column prop="id" label="ID" min-width="60" />
        <el-table-column prop="path" label="路径" min-width="180" />
        <el-table-column prop="group" label="分组" min-width="120" />
        <el-table-column prop="description" label="描述" min-width="160" show-overflow-tooltip />
        <el-table-column prop="icon" label="图标" min-width="80">
          <template #default="scope">
            <el-icon>
              <component :is="scope.row.icon" />
            </el-icon>
          </template>
        </el-table-column>
        <el-table-column prop="method" label="请求方式" min-width="120">
          <template #default="scope">
            <div class="method-tags">
              <template v-if="Array.isArray(scope.row.method)">
                <el-tag 
                  v-for="method in scope.row.method" 
                  :key="method"
                  :type="getMethodType(method)"
                  size="small"
                  class="method-tag"
                >
                  {{ method }}
                </el-tag>
              </template>
              <el-tag 
                v-else 
                :type="getMethodType(scope.row.method)"
                size="small"
              >
                {{ scope.row.method }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'

const routerList = ref([
  { id: 1, path: '/dashboard', group: '基础功能', description: '数据看板页面', icon: 'DataBoard', method: 'GET' },
  { id: 2, path: '/monitor/osmoticpressure', group: '监测数据', description: '渗透压力数据管理', icon: 'DataLine', method: ['GET', 'POST'] },
  { id: 3, path: '/monitor/environment', group: '监测数据', description: '环境数据管理', icon: 'DataLine', method: ['GET', 'POST'] },
  { id: 4, path: '/monitor/deformation', group: '监测数据', description: '变形监测数据管理', icon: 'DataLine', method: ['GET', 'POST'] },
  { id: 5, path: '/monitor/stressstrain', group: '监测数据', description: '应力应变监测管理', icon: 'DataLine', method: ['GET', 'POST'] },
  { id: 6, path: '/monitor/historydata', group: '监测数据', description: '历史数据管理', icon: 'Document', method: ['GET', 'POST'] },
  { id: 7, path: '/alarmmanagement/alarmdashboard', group: '报警管理', description: '实时报警看板', icon: 'DataAnalysis', method: 'GET' },
  { id: 8, path: '/alarmmanagement/historyrecord', group: '报警管理', description: '历史报警记录', icon: 'Tickets', method: ['GET', 'POST'] },
  { id: 9, path: '/alarmmanagement/rulesetting', group: '报警管理', description: '报警规则设置', icon: 'SetUp', method: ['GET', 'POST'] },
  { id: 10, path: '/alarmmanagement/processorder', group: '报警管理', description: '报警处理工单', icon: 'Finished', method: ['GET', 'POST'] },
  { id: 11, path: '/systermmanage/setting', group: '系统设置', description: '系统基础设置', icon: 'Setting', method: ['GET', 'POST'] },
  { id: 12, path: '/systermmanage/routers', group: '系统设置', description: '路由管理配置', icon: 'Key', method: ['GET', 'POST'] },
  { id: 13, path: '/systermmanage/log', group: '系统设置', description: '系统日志记录', icon: 'DocumentCopy', method: 'GET' },
  { id: 14, path: '/forecast/resultshow', group: '预测功能', description: '预测结果展示', icon: 'TrendCharts', method: 'GET' },
  { id: 15, path: '/forecast/resultanalysis', group: '预测功能', description: '预测结果分析', icon: 'DataLine', method: ['GET', 'POST'] },
  { id: 16, path: '/forecast/resultexport', group: '预测功能', description: '预测结果导出', icon: 'Upload', method: ['GET', 'POST'] },
  { id: 17, path: '/personal/user', group: '个人中心', description: '个人信息管理', icon: 'UserFilled', method: ['GET', 'POST'] },
])

const searchQuery = ref('')

const filteredRouterList = computed(() => {
  return routerList.value.filter(item => item.path.includes(searchQuery.value))
})

const getMethodType = (method: string) => {
  const typeMap: Record<string, string> = {
    'GET': 'success',
    'POST': 'primary',
    'PUT': 'warning',
    'DELETE': 'danger'
  }
  return typeMap[method] || ''
}

const handleSearch = () => {
  // 搜索逻辑
}
</script>

<style scoped>
.router-manage {
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
}

.router-card {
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

.el-icon {
  vertical-align: middle;
  font-size: 18px;
}

.method-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.method-tag {
  margin: 2px 0;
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