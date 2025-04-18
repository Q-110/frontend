<template>
  <el-card>
    <el-row>
      <el-button type="primary" :plain="selectedType !== '单向测缝计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('单向测缝计')">单向测缝计</el-button>
      <el-button type="primary" :plain="selectedType !== '双向测缝计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('双向测缝计')">双向测缝计</el-button>
      <el-button type="primary" :plain="selectedType !== '三向测缝计'" style="width: 100px; height: 40px;"
        @click="handleTypeClick('三向测缝计')">三向测缝计</el-button>
    </el-row>
  </el-card>
  <el-row :gutter="20">
    <el-col :span="6">
      <el-card class="mt">
        <div class="demo-collapse">
          <el-collapse>
            <el-collapse-item title="测缝计">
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
        <el-button type="success" style="width: 120px; height: 40px; margin-left: 10px;" @click="exportCsv">保存CSV</el-button>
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
  <el-card class="mt" v-if="selectedType === '单向测缝计'">
    <el-table :data="tableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="number" label="设计编号"></el-table-column>
      <el-table-column prop="value" label="开合度(mm)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination 
      class="fr mt mb" 
      v-model:current-page="pageInfo.page" 
      v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" 
      :total="totals"
      layout="total, sizes, prev, pager, next, jumper" 
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      background />
  </el-card>
  
  <el-card class="mt" v-if="selectedType === '双向测缝计'">
    <el-table :data="biTableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="number" label="设计编号"></el-table-column>
      <el-table-column prop="xvalue" label="X方向位移(mm)"></el-table-column>
      <el-table-column prop="zvalue" label="Y方向位移(mm)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination 
      class="fr mt mb" 
      v-model:current-page="pageInfo.page" 
      v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" 
      :total="biTotals"
      layout="total, sizes, prev, pager, next, jumper" 
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      background />
  </el-card>

  <el-card class="mt" v-if="selectedType === '三向测缝计'">
    <el-table :data="triTableData" style="width: 100%;">
      <el-table-column type="index" label="序号" width="200"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="number" label="设计编号"></el-table-column>
      <el-table-column prop="xvalue" label="X方向位移(mm)"></el-table-column>
      <el-table-column prop="yvalue" label="Y方向位移(mm)"></el-table-column>
      <el-table-column prop="zvalue" label="Z方向位移(mm)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination 
      class="fr mt mb" 
      v-model:current-page="pageInfo.page" 
      v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" 
      :total="triTotals"
      layout="total, sizes, prev, pager, next, jumper" 
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      background />
  </el-card>
</template>

<script setup lang="ts">
  import { reactive, ref, computed, onMounted, watch } from 'vue'
  import type { RowType } from '@/types/deformation/uni'
  import { ElMessage } from 'element-plus'
  import * as echarts from 'echarts'
  import { useDark } from '@vueuse/core'

  // 当前选中的测缝计类型
  const selectedType = ref('单向测缝计')
  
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
    date: '',
    state: 0,
    number: 'J3-1',
    dateRange: [] as string[],
    pageInfo
  })

  // 测点数据
  const points = reactive([
    {
      category: "单向测缝计",
      names: ["J3-1", "J3-2", "J7-1", "J7-2", "J9-1", "J10-1", "J10-2", "J10-3", "J11-1", "J11-2", "J12-1", "J12-3", "J17-1", "J20-1", "J20-2", "J21-1", "J21-2"]
    },
    {
      category: "双向测缝计",
      names: ["J2-17-1", "J2-17-2", "J2-24-2", "J2-30-1", "J2-30-2", "J2-8-1", "J2-8-2", "J2-9-1", "J2-9-2"]
    },
    {
      category: "三向测缝计",
      names: ["J3-3-1", "J3-3-2", "J3-3-3", "J3-3-4", "J3-3-5", "J3-3-6", "J3-3-7", "J3-3-8", "J3-3-9", "J3-3-10", "J3-3-11", "J3-3-14", "J3-3-15"]
    }
  ])

  // 统计数据
  const stats = reactive([
    { title: '最大值', value: '' },
    { title: '最小值', value: '' },
    { title: '变幅', value: '' },
    { title: '平均值', value: '' },
    { title: '中位数', value: '' },
  ])

  // 表格数据
  const tableData = ref<RowType[] | []>([])
  const biTableData = ref<RowType[] | []>([])
  const triTableData = ref<RowType[] | []>([])

  // 总数据量
  const totals = ref<number>(0)
  const biTotals = ref<number>(0)
  const triTotals = ref<number>(0)

  // 加载状态
  const loading = ref<boolean>(false)

  // 主题
  const isDark = useDark()

  // 监听主题变化
  watch(isDark, () => {
    updateCharts()
  })

  // 根据当前选中类型过滤测点
  const filteredPoints = computed(() => {
    return points.filter(point => point.category === selectedType.value)
  })

  /**
   * 更新图表数据和显示
   */
  const updateCharts = async () => {
    try {
      // 清空现有图表
      chart3.clear()
      chart4.clear()

      let res
      if (selectedType.value === '单向测缝计') {
        // 获取单向测缝计数据
        res = await fetch('http://127.0.0.1:8080/api/deformation/uni', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            number: searchParams.number,
            state: searchParams.state || undefined,
            page: 1,
            pageSize: 999999
          })
        })
        const allData = await res.json()        

        // 计算统计值的绝对值最大值
        const statsValues = [
          Math.abs(Number(stats[0].value)),
          Math.abs(Number(stats[1].value)),
          Math.abs(Number(stats[2].value)),
          Math.abs(Number(stats[3].value)),
          Math.abs(Number(stats[4].value))
        ]
        const maxValue = Math.max(...statsValues) * 1.2

        // 配置雷达图
        const radarOption = {
          legend: {
            data: ['X方向'],
            left: 'left',
            top: 'top',
            orient: 'vertical',
            textStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            }
          },
          radar: {
            silent: true,
            splitNumber: 4,
            axisLabel: {
              formatter: (value: number) => value.toFixed(4)
            },
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            splitLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            indicator: [
              { name: '最大值', max: maxValue },
              { name: '最小值', max: maxValue },
              { name: '变幅', max: maxValue },
              { name: '平均值', max: maxValue },
              { name: '中位数', max: maxValue }
            ]
          },
          toolbox: {
            show: true,
            feature: {
              saveAsImage: {
                type: 'png',
                pixelRatio: 2,
                name: '变形数据',
              }
            }
          },
          series: [
            {
              name: 'X方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value),
                    Number(stats[1].value),
                    Number(stats[2].value),
                    Number(stats[3].value),
                    Number(stats[4].value)
                  ],
                  itemStyle: {
                    color: isDark.value ? '#67C23A' : '#67C23A'
                  },
                  areaStyle: {
                    color: isDark.value ? 'rgba(103, 194, 58, 0.2)' : 'rgba(103, 194, 58, 0.2)'
                  }
                }
              ]
            }
          ]
        }
        chart3.setOption(radarOption, true)

        // 配置折线图
        const lineOption = {
          legend: {
            data: ['X方向'],
            top: 10,
            textStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            },
          },
          toolbox: {
            show: true,
            feature: {
              saveAsImage: {
                type: 'png',
                pixelRatio: 2,
                name: '变形数据',
              }
            }
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            type: 'category',
            data: allData.data.list.map((item: any) => item.date),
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
            name: '位移(mm)',
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#333333'
              }
            },
            axisLabel: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#333333'
              }
            }
          },
          series: [
            {
              name: 'X方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#409EFF' }, 
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.3, 
                shadowBlur: 10, 
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0, //
                shadowOffsetY: 5 //
              },
              data: allData.data.list.map((item: any) => item.value),
              itemStyle: {
                color: '#409EFF'
              }
            }
          ]
        }
        chart4.setOption(lineOption, true)
      } else if (selectedType.value === '双向测缝计') {
        // 获取双向测缝计数据
        res = await fetch('http://127.0.0.1:8080/api/deformation/bi', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            number: searchParams.number,
            state: searchParams.state || undefined,
            page: 1,
            pageSize: 999999
          })
        })
        const allData = await res.json()
        
        // 计算X和Z方向统计值的绝对值最大值
        const xStats = [
          Math.abs(Number(stats[0].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[1].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[2].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[3].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[4].value.split('\n')[0].split(': ')[1]))
        ]
        const zStats = [
          Math.abs(Number(stats[0].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[1].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[2].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[3].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[4].value.split('\n')[1].split(': ')[1]))
        ]
        const maxValue = Math.max(...xStats, ...zStats) * 1.2

        // 配置雷达图
        const radarOption = {
          legend: {
            data: ['X方向', 'Z方向'],
            left: 'left',
            top: 'top',
            orient: 'vertical',
            textStyle: {
              color: isDark.value ? '#ffffff' : '#333333'
            }
          },
          radar: {
            silent: true,
            splitNumber: 4,
            axisLabel: {
              formatter: (value: number) => value.toFixed(4)
            },
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            splitLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            indicator: [
              { name: '最大值', max: maxValue },
              { name: '最小值', max: maxValue },
              { name: '变幅', max: maxValue },
              { name: '平均值', max: maxValue },
              { name: '中位数', max: maxValue }
            ]
          },
          toolbox: {
            show: true,
            feature: {
              saveAsImage: {
                type: 'png',
                pixelRatio: 2,
                name: '变形数据',
              }
            }
          },
          series: [
            {
              name: 'X方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value.split('\n')[0].split(': ')[1]),
                    Number(stats[1].value.split('\n')[0].split(': ')[1]),
                    Number(stats[2].value.split('\n')[0].split(': ')[1]),
                    Number(stats[3].value.split('\n')[0].split(': ')[1]),
                    Number(stats[4].value.split('\n')[0].split(': ')[1])
                  ],
                  name: 'X方向',
                  itemStyle: {
                    color: isDark.value ? '#67C23A' : '#67C23A'
                  },
                  areaStyle: {
                    color: '#5470c6'
                  }
                }
              ]
            },
            {
              name: 'Z方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value.split('\n')[1].split(': ')[1]),
                    Number(stats[1].value.split('\n')[1].split(': ')[1]),
                    Number(stats[2].value.split('\n')[1].split(': ')[1]),
                    Number(stats[3].value.split('\n')[1].split(': ')[1]),
                    Number(stats[4].value.split('\n')[1].split(': ')[1])
                  ],
                  name: 'Z方向',
                  itemStyle: {
                    color: '#67C23A'
                  },
                  areaStyle: {
                    color: '#67C23A'
                  }
                }
              ]
            }
          ]
        }
        chart3.setOption(radarOption, true)

        // 配置折线图
        const lineOption = {
          legend: {
            data: ['X方向', 'Z方向'],
            top: 10,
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
                name: '变形数据',
              }
            }
          },
          xAxis: {
            type: 'category',
            data: allData.data.list.map((item: any) => item.date),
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
            name: '位移(mm)',
            axisLabel: {
              color: isDark.value ? '#ffffff' : '#333333'
            },
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#333333'
              }
            }
          },
          series: [
            {
              name: 'X方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#409EFF' },
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.1,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0,
                shadowOffsetY: 5
              },
              data: allData.data.list.map((item: any) => item.xvalue),
              itemStyle: {
                color: '#409EFF'
              }
            },
            {
              name: 'Z方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#67C23A' },
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.1,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0,
                shadowOffsetY: 5
              },
              data: allData.data.list.map((item: any) => item.zvalue),
              itemStyle: {
                color: '#67C23A'
              }
            }
          ]
        }
        chart4.setOption(lineOption, true)
      } else if (selectedType.value === '三向测缝计') {
        // 获取三向测缝计数据
        res = await fetch('http://127.0.0.1:8080/api/deformation/tri', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            number: searchParams.number,
            state: searchParams.state || undefined,
            page: 1,
            pageSize: 999999
          })
        })
        const allData = await res.json()
        
        // 计算X、Y和Z方向统计值的绝对值最大值
        const xStats = [
          Math.abs(Number(stats[0].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[1].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[2].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[3].value.split('\n')[0].split(': ')[1])),
          Math.abs(Number(stats[4].value.split('\n')[0].split(': ')[1]))
        ]
        const yStats = [
          Math.abs(Number(stats[0].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[1].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[2].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[3].value.split('\n')[1].split(': ')[1])),
          Math.abs(Number(stats[4].value.split('\n')[1].split(': ')[1]))
        ]
        const zStats = [
          Math.abs(Number(stats[0].value.split('\n')[2].split(': ')[1])),
          Math.abs(Number(stats[1].value.split('\n')[2].split(': ')[1])),
          Math.abs(Number(stats[2].value.split('\n')[2].split(': ')[1])),
          Math.abs(Number(stats[3].value.split('\n')[2].split(': ')[1])),
          Math.abs(Number(stats[4].value.split('\n')[2].split(': ')[1]))
        ]
        const maxValue = Math.max(...xStats, ...yStats, ...zStats) * 1.2

        // 配置雷达图
        const radarOption = {
          legend: {
            data: ['X方向', 'Y方向', 'Z方向'],
            left: 'left',
            top: 'top',
            orient: 'vertical',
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
                name: '变形数据',
              }
            }
          },
          radar: {
            silent: true,
            splitNumber: 4,
            axisLabel: {
              formatter: (value: number) => value.toFixed(2)
            },
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            splitLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#999'
              }
            },
            indicator: [
              { name: '最大值', max: maxValue },
              { name: '最小值', max: maxValue },
              { name: '变幅', max: maxValue },
              { name: '平均值', max: maxValue },
              { name: '中位数', max: maxValue }
            ]
          },
          series: [
            {
              name: 'X方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value.split('\n')[0].split(': ')[1]),
                    Number(stats[1].value.split('\n')[0].split(': ')[1]),
                    Number(stats[2].value.split('\n')[0].split(': ')[1]),
                    Number(stats[3].value.split('\n')[0].split(': ')[1]),
                    Number(stats[4].value.split('\n')[0].split(': ')[1])
                  ],
                  name: 'X方向',
                  itemStyle: {
                    color: isDark.value ? '#5470c6' : '#5470c6'
                  },
                  areaStyle: {
                    color: isDark.value ? '#5470c6' : '#5470c6'
                  }
                }
              ]
            },
            {
              name: 'Y方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value.split('\n')[1].split(': ')[1]),
                    Number(stats[1].value.split('\n')[1].split(': ')[1]),
                    Number(stats[2].value.split('\n')[1].split(': ')[1]),
                    Number(stats[3].value.split('\n')[1].split(': ')[1]),
                    Number(stats[4].value.split('\n')[1].split(': ')[1])
                  ],
                  name: 'Y方向',
                  itemStyle: {
                    color: isDark.value ? '#91cc75' : '#91cc75'
                  },
                  areaStyle: {
                    color: isDark.value ? '#91cc75' : '#91cc75'
                  }
                }
              ]
            },
            {
              name: 'Z方向',
              type: 'radar',
              data: [
                {
                  value: [
                    Number(stats[0].value.split('\n')[2].split(': ')[1]),
                    Number(stats[1].value.split('\n')[2].split(': ')[1]),
                    Number(stats[2].value.split('\n')[2].split(': ')[1]),
                    Number(stats[3].value.split('\n')[2].split(': ')[1]),
                    Number(stats[4].value.split('\n')[2].split(': ')[1])
                  ],
                  name: 'Z方向',
                  itemStyle: {
                    color: isDark.value ? '#fac858' : '#fac858'
                  },
                  areaStyle: {
                    color: isDark.value ? '#fac858' : '#fac858'
                  }
                }
              ]
            }
          ]
        }
        chart3.setOption(radarOption, true)

        // 配置折线图
        const lineOption = {
          legend: {
            data: ['X方向', 'Y方向', 'Z方向'],
            top: 10,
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
                name: '变形数据',
              }
            }
          },
          tooltip: {
            trigger: 'axis'
          },
          xAxis: {
            type: 'category',
            data: allData.data.list.map((item: any) => item.date),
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
            name: '位移(mm)',
            axisLine: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#333333'
              }
            },
            axisLable: {
              lineStyle: {
                color: isDark.value ? '#ffffff' : '#333333'
              }
            }
          },
          series: [
            {
              name: 'X方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#409EFF' },
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.1,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0,
                shadowOffsetY: 5
              },
              data: allData.data.list.map((item: any) => item.xvalue),
              itemStyle: {
                color: '#409EFF'
              }
            },
            {
              name: 'Y方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#E6A23C' },
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.1,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0,
                shadowOffsetY: 5
              },
              data: allData.data.list.map((item: any) => item.yvalue),
              itemStyle: {
                color: '#E6A23C'
              }
            },
            {
              name: 'Z方向',
              type: 'line',
              smooth: true,
              areaStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: '#67C23A' },
                    { offset: 1, color: 'rgba(255, 255, 255, 0)' }
                  ],
                  global: false
                },
                opacity: 0.1,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowOffsetX: 0,
                shadowOffsetY: 5
              },
              data: allData.data.list.map((item: any) => item.zvalue),
              itemStyle: {
                color: '#67C23A'
              }
            }
          ]
        }
        chart4.setOption(lineOption, true)
      }
    } catch (error) {
      console.error('更新图表失败:', error)
    }
  }

  /**
   * 获取单向测缝计数据
   */
  const fetchRevenueDataUni = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/uni', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: pageInfo.page || 1,
          pageSize: pageInfo.pageSize || 10
        })
      })
      const data = await res.json()
      tableData.value = data.data.list
      totals.value = data.data.total
      
      const resAll = await fetch('http://127.0.0.1:8080/api/deformation/uni', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: 1,
          pageSize: 999999
        })
      })
      const allData = await resAll.json()
      const uniData = allData.data.list.map((item: any) => Number(item.value)).filter((rf: number) => !isNaN(rf))

      if (uniData.length > 0) {
        const max = Math.max(...uniData)
        const min = Math.min(...uniData)
        const range = max - min
        const average = uniData.reduce((a: number, b: number) => a + b, 0) / uniData.length
        const sortedData = [...uniData].sort((a, b) => a - b)
        const median = uniData.length % 2 === 0
          ? (sortedData[uniData.length / 2 - 1] + sortedData[uniData.length / 2]) / 2
          : sortedData[Math.floor(uniData.length / 2)]

        stats[0].value = max.toFixed(4)
        stats[1].value = min.toFixed(4)
        stats[2].value = range.toFixed(4)
        stats[3].value = average.toFixed(4)
        stats[4].value = median.toFixed(4)
      }
      
      await updateCharts()
    } catch (error) {
      ElMessage.error('获取数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取双向测缝计数据
   */
  const fetchRevenueDataBi = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/bi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: pageInfo.page || 1,
          pageSize: pageInfo.pageSize || 10
        })
      })
      const data = await res.json()
      biTableData.value = data.data.list
      biTotals.value = data.data.total

      const resAll = await fetch('http://127.0.0.1:8080/api/deformation/bi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: 1,
          pageSize: 999999
        })
      })
      const allData = await resAll.json()
      const xData = allData.data.list.map((item: any) => Number(item.xvalue)).filter((v: number) => !isNaN(v))
      const zData = allData.data.list.map((item: any) => Number(item.zvalue)).filter((v: number) => !isNaN(v))

      if (xData.length > 0 && zData.length > 0) {
        const formatValue = (x: number, z: number) => `X: ${x.toFixed(4)}\nZ: ${z.toFixed(4)}`
        
        const maxX = Math.max(...xData)
        const maxZ = Math.max(...zData)
        const minX = Math.min(...xData)
        const minZ = Math.min(...zData)
        const rangeX = maxX - minX
        const rangeZ = maxZ - minZ
        const avgX = xData.reduce((a: number, b: number) => a + b, 0) / xData.length
        const avgZ = zData.reduce((a: number, b: number) => a + b, 0) / zData.length

        const sortedXData = [...xData].sort((a, b) => a - b)
        const sortedZData = [...zData].sort((a, b) => a - b)
        const medianX = xData.length % 2 === 0
          ? (sortedXData[xData.length / 2 - 1] + sortedXData[xData.length / 2]) / 2
          : sortedXData[Math.floor(xData.length / 2)]
        const medianZ = zData.length % 2 === 0
          ? (sortedZData[zData.length / 2 - 1] + sortedZData[zData.length / 2]) / 2
          : sortedZData[Math.floor(zData.length / 2)]

        stats[0].value = formatValue(maxX, maxZ)
        stats[1].value = formatValue(minX, minZ)
        stats[2].value = formatValue(rangeX, rangeZ)
        stats[3].value = formatValue(avgX, avgZ)
        stats[4].value = formatValue(medianX, medianZ)
      }

      await updateCharts()
    } catch (error) {
      ElMessage.error('获取双向测缝计数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取三向测缝计数据
   */
  const fetchRevenueDataTri = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/tri', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: pageInfo.page || 1,
          pageSize: pageInfo.pageSize || 10
        })
      })
      const data = await res.json()
      triTableData.value = data.data.list
      triTotals.value = data.data.total

      const resAll = await fetch('http://127.0.0.1:8080/api/deformation/tri', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          state: searchParams.state || undefined,
          page: 1,
          pageSize: 999999
        })
      })
      const allData = await resAll.json()
      const xData = allData.data.list.map((item: any) => Number(item.xvalue)).filter((v: number) => !isNaN(v))
      const yData = allData.data.list.map((item: any) => Number(item.yvalue)).filter((v: number) => !isNaN(v))
      const zData = allData.data.list.map((item: any) => Number(item.zvalue)).filter((v: number) => !isNaN(v))

      if (xData.length > 0 && yData.length > 0 && zData.length > 0) {
        const formatValue = (x: number, y: number, z: number) => 
          `X: ${x.toFixed(4)}\nY: ${y.toFixed(4)}\nZ: ${z.toFixed(4)}`
        
        const maxX = Math.max(...xData)
        const maxY = Math.max(...yData)
        const maxZ = Math.max(...zData)
        const minX = Math.min(...xData)
        const minY = Math.min(...yData)
        const minZ = Math.min(...zData)
        const rangeX = maxX - minX
        const rangeY = maxY - minY
        const rangeZ = maxZ - minZ
        const avgX = xData.reduce((a: number, b: number) => a + b, 0) / xData.length
        const avgY = yData.reduce((a: number, b: number) => a + b, 0) / yData.length
        const avgZ = zData.reduce((a: number, b: number) => a + b, 0) / zData.length

        const sortedXData = [...xData].sort((a, b) => a - b)
        const sortedYData = [...yData].sort((a, b) => a - b)
        const sortedZData = [...zData].sort((a, b) => a - b)
        const medianX = xData.length % 2 === 0
          ? (sortedXData[xData.length / 2 - 1] + sortedXData[xData.length / 2]) / 2
          : sortedXData[Math.floor(xData.length / 2)]
        const medianY = yData.length % 2 === 0
          ? (sortedYData[yData.length / 2 - 1] + sortedYData[yData.length / 2]) / 2
          : sortedYData[Math.floor(yData.length / 2)]
        const medianZ = zData.length % 2 === 0
          ? (sortedZData[zData.length / 2 - 1] + sortedZData[zData.length / 2]) / 2
          : sortedZData[Math.floor(zData.length / 2)]

        stats[0].value = formatValue(maxX, maxY, maxZ)
        stats[1].value = formatValue(minX, minY, minZ)
        stats[2].value = formatValue(rangeX, rangeY, rangeZ)
        stats[3].value = formatValue(avgX, avgY, avgZ)
        stats[4].value = formatValue(medianX, medianY, medianZ)
      }

      await updateCharts()
    } catch (error) {
      ElMessage.error('获取三向测缝计数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 点击测缝计类型按钮
   */
  const handleTypeClick = (type: string) => {
    selectedType.value = type
    const firstPoint = points.find(p => p.category === type)
    if (firstPoint && firstPoint.names.length > 0) {
      searchParams.number = firstPoint.names[0]
      if (type === '单向测缝计') {
        fetchRevenueDataUni()
      } else if (type === '双向测缝计') {
        fetchRevenueDataBi()
      } else if (type === '三向测缝计') {
        fetchRevenueDataTri()
      }
    }
  }

  /**
   * 点击测点按钮
   */
  const handlePointClick = (name: string) => {
    searchParams.number = name
    if (selectedType.value === '单向测缝计') {
      fetchRevenueDataUni()
    } else if (selectedType.value === '双向测缝计') {
      fetchRevenueDataBi()
    } else if (selectedType.value === '三向测缝计') {
      fetchRevenueDataTri()
    }
  }

  /**
   * 编辑按钮点击事件
   */
  const handleAdd = () => {
    console.log('新增测点数据')
  }

  const handleEdit = (row: RowType) => {
    console.log('编辑', row)
  }

  const exportCsv = async () => {
    let csvContent = '';
    let fileName = '';

    if (selectedType.value === '单向测缝计') {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/uni', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          page: 1,
          pageSize: 999999
        })
      });
      const data = await res.json();
      const list = data.data.list;

      csvContent = '日期,开合度(mm)\n' + list.map((item: any) => `${item.date},${item.value}`).join('\n');
      fileName = `单向测缝计${searchParams.number}.csv`;
    } else if (selectedType.value === '双向测缝计') {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/bi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          page: 1,
          pageSize: 999999
        })
      });
      const data = await res.json();
      const list = data.data.list;

      csvContent = '日期,X方向位移(mm),Z方向位移(mm)\n' + list.map((item: any) => `${item.date},${item.xvalue},${item.zvalue}`).join('\n');
      fileName = `双向测缝计${searchParams.number}.csv`;
    } else if (selectedType.value === '三向测缝计') {
      const res = await fetch('http://127.0.0.1:8080/api/deformation/tri', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          number: searchParams.number,
          page: 1,
          pageSize: 999999
        })
      });
      const data = await res.json();
      const list = data.data.list;

      csvContent = '日期,X方向位移(mm),Y方向位移(mm),Z方向位移(mm)\n' + list.map((item: any) => `${item.date},${item.xvalue},${item.yvalue},${item.zvalue}`).join('\n');
      fileName = `三向测缝计${searchParams.number}.csv`;
    }

    const encodedUri = encodeURI(`data:text/csv;charset=utf-8,\uFEFF${csvContent}`);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * 分页大小改变事件
   */
  const handleSizeChange = (newSize: number) => {
    pageInfo.pageSize = newSize
    if (selectedType.value === '单向测缝计') {
      fetchRevenueDataUni()
    } else if (selectedType.value === '双向测缝计') {
      fetchRevenueDataBi()
    } else if (selectedType.value === '三向测缝计') {
      fetchRevenueDataTri()
    }
  }

  /**
   * 当前页改变事件
   */
  const handleCurrentChange = (newPage: number) => {
    pageInfo.page = newPage
    if (selectedType.value === '单向测缝计') {
      fetchRevenueDataUni()
    } else if (selectedType.value === '双向测缝计') {
      fetchRevenueDataBi()
    } else if (selectedType.value === '三向测缝计') {
      fetchRevenueDataTri()
    }
  }

  /**
   * 初始化图表
   */
  const initCharts = () => {
    chart3 = echarts.init(chartRef3.value)
    const option3 = {
      radar: {
        silent: true,
        splitNumber: 4,
        axisLabel: {
          formatter: (value: number) => value.toFixed(2)
        },
        axisLine: {
          lineStyle: {
            color: '#999'
          }
        },
        splitLine: {
          lineStyle: {
            color: '#999'
          }
        },
        indicator: [
          { name: '最大值', max: 100 },
          { name: '最小值', max: 100 },
          { name: '变幅', max: 100 },
          { name: '平均值', max: 100 },
          { name: '中位数', max: 100 }
        ]
      },
      series: [{
        type: 'radar',
        data: [
          {
            value: [0, 0, 0, 0, 0],
            name: '位移数据'
          }
        ]
      }]
    }
    chart3.setOption(option3)

    chart4 = echarts.init(chartRef4.value)
    const option4 = {
      xAxis: {
        type: 'category',
        data: []
      },
      yAxis: {
        type: 'value'
      },
      series: []
    }
    chart4.setOption(option4)
  }

  onMounted(() => {
    initCharts()
    fetchRevenueDataUni()
  })
</script>

<style scoped>
  .el-button {
    margin-right: 10px;

    &:hover {
      opacity: 0.8;
    }
  }

  .point-buttons-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;

    .el-button {
      margin: 0;
      width: 50px;
      height: 25px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .stat-container {
    display: flex;
    justify-content: space-around;
    padding: 16px;
  }

  .stat-item {
    text-align: center;
    flex: 1;
  }

  .stat-title {
    display: block;
    margin-bottom: 5px;
    font-size: 16px;
    color: #666;
  }

  .stat-value {
    display: block;
    font-size: 18px;
  }

  .stat-line {
    display: block;
    line-height: 1.5;
    margin-bottom: 4px;
  }

  .stat-title {
    display: block;
    margin-bottom: 5px;
    font-size: 16px;
    color: #666;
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
</style>
