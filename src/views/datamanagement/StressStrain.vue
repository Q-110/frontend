<template>
  <el-card>
    <el-row>
      <el-button type="primary" :plain="selectedType !== '主坝钢筋计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('主坝钢筋计')">主坝钢筋计</el-button>
      <el-button type="primary" :plain="selectedType !== '主坝应变计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('主坝应变计')">主坝应变计</el-button>
      <el-button type="primary" :plain="selectedType !== '主坝无应力计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('主坝无应力计')">主坝无应力计</el-button>
    </el-row>
  </el-card>
  <el-row :gutter="20">
    <el-col :span="6">
      <el-card class="mt">
        <div class="demo-collapse">
          <el-collapse>
            <el-collapse-item title="测点">
              <el-table :data="filteredPoints" style="width: 100%;">
                <el-table-column prop="category" label="分类" width="60"></el-table-column>
                <el-table-column prop="name" label="设计编号" width="280">
                  <template #default="{ row }">
                    <div class="point-buttons-container">
                      <el-button v-for="(name, index) in row.names" :key="index"
                        :type="searchParams.number === name ? 'primary' : 'default'" size="small"
                        @click="handlePointClick(name)">
                        {{ name }}
                      </el-button>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
            </el-collapse-item>
          </el-collapse>
        </div>
        <div class="stat-container">
          <div v-for="(stat, index) in stats" :key="index" class="stat-item">
            <span class="stat-title">{{ stat.title }}</span>
            <div class="stat-value" :class="{
              'stat-value is-max': stat.title === '最大值',
              'stat-value is-min': stat.title === '最小值',
              'stat-value is-range': stat.title === '变幅',
              'stat-value is-average': stat.title === '平均值',
              'stat-value is-median': stat.title === '中位数'
            }">
              <div v-for="(line, i) in stat.value.split('\n')" :key="i" class="stat-line">
                {{ line }}
              </div>
            </div>
          </div>
        </div>
      </el-card>
      <el-card class="mt">
        <el-button type="primary" icon="Plus" style="width: 150px; height: 40px;" @click="handleAdd">新增测点数据</el-button>
        <el-button type="success" style="width: 120px; height: 40px; margin-left: 10px;"
          @click="exportCsv">保存CSV</el-button>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card class="mt">
        <div ref="chartRef3" style="width: 100%; height: 275px;"></div>
      </el-card>
    </el-col>
    <el-col :span="12">
      <el-card class="mt">
        <div ref="chartRef4" style="width: 100%; height: 275px;"></div>
      </el-card>
    </el-col>
  </el-row>
  <el-card class="mt" v-if="selectedType === '主坝钢筋计'">
    <el-table :data="rgstressTableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="point" label="测点"></el-table-column>
      <el-table-column prop="temp" label="温度(℃)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="RGstress" label="应力(MPa)"></el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="">
          <el-button type="primary" size="small" @click="handleEdit()">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" :total="rgstressTotals" layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" background />
  </el-card>

  <el-card class="mt" v-if="selectedType === '主坝应变计'">
    <el-table :data="sgstrainTableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="point" label="测点"></el-table-column>
      <el-table-column prop="temp" label="温度(℃)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="SGstrain" label="应变(με)"></el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="">
          <el-button type="primary" size="small" @click="handleEdit()">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" :total="sgstrainTotals" layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" background />
  </el-card>

  <el-card class="mt" v-if="selectedType === '主坝无应力计'">
    <el-table :data="sfgstressTableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="point" label="测点"></el-table-column>
      <el-table-column prop="temp" label="温度(℃)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="SFGstress" label="应变(με)"></el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="">
          <el-button type="primary" size="small" @click="handleEdit()">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" :total="sfgstressTotals" layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" background />
  </el-card>
</template>

<script setup lang="ts">
  import { reactive, ref, computed, onMounted, watch } from 'vue'
  import type { StressStrainType } from '@/types/stressstrain/index'
  import { ElMessage } from 'element-plus'
  import * as echarts from 'echarts'
  import { useDark } from '@vueuse/core'

  // 当前选中的类型
  const selectedType = ref('主坝钢筋计')
  
  // 图表DOM引用
  const chartRef3 = ref()
  const chartRef4 = ref()
  let chart3: echarts.ECharts
  let chart4: echarts.ECharts

  // 分页信息
  const pageInfo = reactive({
    page: 1,
    pageSize: 20,
  })

  // 搜索参数
  const searchParams = reactive({
    number: ''
  })

  // 测点数据
  const points = reactive([
    {
      category: "主坝钢筋计",
      names: ["R-MBX-1", "R-MBX-2", "R-MBX-3", "R-MBX-4", "R-MBX-5", "R-MBX-6", "R-MBX-7", "R-MBX-8", "R-MBX-9"]
    },
    {
      category: "主坝应变计",
      names: ["S2A-1-1", "S2A-1-2", "S2A-2-1", "S2A-2-2", "S2B-1-1", "S2B-1-2"]
    },
    {
      category: "主坝无应力计",
      names: ["NA-1", "NA-2", "NA-3", "NB-1", "NB-2", "NB-3"]
    }
  ])

  // 根据选中的类型过滤测点
  const filteredPoints = computed(() => {
    return points.filter(point => point.category === selectedType.value)
  })

  // 统计数据
  const stats = reactive([
    { title: '最大值', value: '' },
    { title: '最小值', value: '' },
    { title: '变幅', value: '' },
    { title: '平均值', value: '' },
    { title: '中位数', value: '' }
  ])

  // 表格数据
  const rgstressTableData = ref<StressStrainType[]>([])
  const sgstrainTableData = ref<StressStrainType[]>([])
  const sfgstressTableData = ref<StressStrainType[]>([])
  const rgstressTotals = ref(0)
  const sgstrainTotals = ref(0)
  const sfgstressTotals = ref(0)

  // 加载状态
  const loading = ref(false)

  // 主题
  const isDark = useDark()

  // 监听主题变化
  watch(isDark, () => {
    updateCharts()
  })

  // 更新图表
  const updateCharts = async () => {
    let tableData: StressStrainType[] = []
    let dataField = ''

    if (selectedType.value === '主坝钢筋计') {
      tableData = rgstressTableData.value
      dataField = 'RGstress'
    } else if (selectedType.value === '主坝应变计') {
      tableData = sgstrainTableData.value
      dataField = 'SGstrain'
    } else if (selectedType.value === '主坝无应力计') {
      tableData = sfgstressTableData.value
      dataField = 'SFGstress'
    }

    // 计算统计值
    const values = tableData.map(item => (item as any)[dataField]).filter(v => v !== undefined && v !== null)
    if (values.length > 0) {
      const maxValue = Math.max(...values)
      const minValue = Math.min(...values)
      const rangeValue = maxValue - minValue
      const averageValue = values.reduce((acc, cur) => acc + cur, 0) / values.length
      const sortedValues = [...values].sort((a, b) => a - b)
      const medianValue = sortedValues[Math.floor(sortedValues.length / 2)]

      stats[0].value = maxValue.toFixed(4)
      stats[1].value = minValue.toFixed(4)
      stats[2].value = rangeValue.toFixed(4)
      stats[3].value = averageValue.toFixed(4)
      stats[4].value = medianValue.toFixed(4)

      // 更新雷达图
      const option3 = {
        radar: {
          indicator: [
            { name: '最大值', max: Math.ceil(maxValue) },
            { name: '最小值', max: Math.ceil(maxValue) },
            { name: '变幅', max: Math.ceil(maxValue) },
            { name: '平均值', max: Math.ceil(maxValue) },
            { name: '中位数', max: Math.ceil(maxValue) }
          ]
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {
              type: 'png',
              pixelRatio: 2,
              name: '应力/应变分析'
            }
          }
        },
        series: [{
          type: 'radar',
          data: [{
            value: [maxValue, minValue, rangeValue, averageValue, medianValue],
            name: '应力/应变分析',
            itemStyle: {
              color: '#67C23A'
            },
            areaStyle: {
              color: 'rgba(103, 194, 58, 0.5)'
            }
          }]
        }]
      }

      // 更新折线图
      const option4 = reactive({
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          textStyle: {
            color: isDark.value ? '#ffffff' : '#333333'
          }
        },
        toolbox: {
          show: true,
          feature: {
            saveAsImage: {
              type: 'png',
              pixelRatio: 2,
              name: '应力/应变分析'
            }
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: tableData.map(item => item.date),
          axisLabel: {
            color: isDark.value ? '#ffffff' : '#333333'
          },
          axisLine: {
            lineStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            }
          }
        },
        yAxis: {
          type: 'value',
          name: selectedType.value === '主坝钢筋计' ? '应力(MPa)' : '应变(με)',
          axisLabel: {
            color: isDark.value ? '#ffffff' : '#333333'
          },
          axisLine: {
            lineStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            }
          },
          axisLable: {
            lineStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            }
          },
        },
        series: [
          {
            name: selectedType.value === '主坝钢筋计' ? '应力' : '应变',
            type: 'line',
            data: values,
            smooth: true,
            lineStyle: {
              width: 3,
              color: isDark.value ? '#1890ff' : '#1890ff'
            },
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: isDark.value ? '#1890ff' : '#1890ff' },
                  { offset: 1, color: isDark.value ? 'rgba(24, 144, 255, 0.1)' : 'rgba(24, 144, 255, 0.1)' }
                ],
                global: false
              },
              opacity: 0.8
            }
          }
        ]
      })

      chart3?.setOption(option3)
      chart4?.setOption(option4)
    }
  }

  // 获取主坝钢筋计数据
  const fetchRevenueDataRgstress = async () => {
    try {
      loading.value = true
      const res = await fetch('http://127.0.0.1:8080/api/rgstress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          point: searchParams.number,
          page: pageInfo.page,
          pageSize: 99999
        })
      })
      const data = await res.json()
      if (data.code === 200) {
        rgstressTableData.value = data.data.list
        rgstressTotals.value = data.data.total
        updateCharts()
      } else {
        ElMessage.error(data.message || '获取数据失败')
      }
    } catch (error) {
      ElMessage.error('获取数据失败')
    } finally {
      loading.value = false
    }
  }

  // 获取主坝应变计数据
  const fetchRevenueDataSgstrain = async () => {
    try {
      loading.value = true
      const res = await fetch('http://127.0.0.1:8080/api/sgstrain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          point: searchParams.number,
          page: pageInfo.page,
          pageSize: 99999
        })
      })
      const data = await res.json()
      if (data.code === 200) {
        sgstrainTableData.value = data.data.list
        sgstrainTotals.value = data.data.total
        updateCharts()
      } else {
        ElMessage.error(data.message || '获取数据失败')
      }
    } catch (error) {
      ElMessage.error('获取数据失败')
    } finally {
      loading.value = false
    }
  }

  // 获取主坝无应力计数据
  const fetchRevenueDataSfgstress = async () => {
    try {
      loading.value = true
      const res = await fetch('http://127.0.0.1:8080/api/sfgstress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          point: searchParams.number,
          page: pageInfo.page,
          pageSize: 99999
        })
      })
      const data = await res.json()
      if (data.code === 200) {
        sfgstressTableData.value = data.data.list
        sfgstressTotals.value = data.data.total
        updateCharts()
      } else {
        ElMessage.error(data.message || '获取数据失败')
      }
    } catch (error) {
      ElMessage.error('获取数据失败')
    } finally {
      loading.value = false
    }
  }

  // 点击类型按钮
  const handleTypeClick = (type: string) => {
    selectedType.value = type
    const firstPoint = points.find(point => point.category === type)?.names[0]
    if (firstPoint) {
      searchParams.number = firstPoint
    }
    if (type === '主坝钢筋计') {
      fetchRevenueDataRgstress()
    } else if (type === '主坝应变计') {
      fetchRevenueDataSgstrain()
    } else if (type === '主坝无应力计') {
      fetchRevenueDataSfgstress()
    }
  }

  // 点击测点按钮
  const handlePointClick = (name: string) => {
    searchParams.number = name
    if (selectedType.value === '主坝钢筋计') {
      fetchRevenueDataRgstress()
    } else if (selectedType.value === '主坝应变计') {
      fetchRevenueDataSgstrain()
    } else if (selectedType.value === '主坝无应力计') {
      fetchRevenueDataSfgstress()
    }
  }

  // 分页大小改变事件
  const handleSizeChange = (newSize: number) => {
    pageInfo.pageSize = newSize
    if (selectedType.value === '主坝钢筋计') {
      fetchRevenueDataRgstress()
    } else if (selectedType.value === '主坝应变计') {
      fetchRevenueDataSgstrain()
    } else if (selectedType.value === '主坝无应力计') {
      fetchRevenueDataSfgstress()
    }
  }

  // 当前页改变事件
  const handleCurrentChange = (newPage: number) => {
    pageInfo.page = newPage
    if (selectedType.value === '主坝钢筋计') {
      fetchRevenueDataRgstress()
    } else if (selectedType.value === '主坝应变计') {
      fetchRevenueDataSgstrain()
    } else if (selectedType.value === '主坝无应力计') {
      fetchRevenueDataSfgstress()
    }
  }

  // 新增数据
  const handleAdd = () => {
    // 新增功能
  }

  // 编辑数据
  const handleEdit = () => {
    // 编辑功能
  }

  // 导出CSV
  const exportCsv = () => {
    // TODO: 实现导出功能
  }

  // 初始化图表
  const initCharts = () => {
    if (chartRef3.value) {
      chart3 = echarts.init(chartRef3.value)
    }
    if (chartRef4.value) {
      chart4 = echarts.init(chartRef4.value)
    }
    updateCharts()
  }

  onMounted(() => {
    initCharts()
    // 设置默认选中的测点
    if (points[0]?.names?.length > 0) {
      searchParams.number = points[0].names[0]
    }
    fetchRevenueDataRgstress()
  })
</script>

<style scoped>
  .mt {
    margin-top: 20px;
  }

  .mb {
    margin-bottom: 20px;
  }

  .fr {
    float: right;
  }

  .point-buttons-container {
    display: grid;
    flex-wrap: wrap;
    grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
    gap: 8px;

    .el-button {
      margin: 0;
      width: 100%;
      height: 25px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .stat-container {
    margin-top: 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 10px;
  }

  .stat-item {
    text-align: center;
  }

  .stat-title {
    display: block;
    font-size: 16px;
    color: #606266;
    margin-bottom: 5px;
  }

  .stat-value {
    font-size: 20px;
    font-weight: bold;
  }

  .stat-value.is-max {
    color: #F56C6C;
  }

  .stat-value.is-min {
    color: #67C23A;
  }

  .stat-value.is-range {
    color: #E6A23C;
  }

  .stat-value.is-average {
    color: #409EFF;
  }

  .stat-value.is-median {
    color: #909399;
  }

  .stat-line {
    line-height: 1.4;
  }
</style>
