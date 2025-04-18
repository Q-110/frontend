<template>
  <el-card>
    <el-row>
      <el-button type="primary" style="width: 100px; height: 40px;" :plain="activeButton !== 'temp'"
        @click="handleButtonClick('temp')">温度</el-button>
      <el-button type="primary" style="width: 100px; height: 40px;" :plain="activeButton !== 'rainfall'"
        @click="handleButtonClick('rainfall')">降水量</el-button>
      <el-button type="primary" style="width: 100px; height: 40px;" :plain="activeButton !== 'waterLevel'"
        @click="handleButtonClick('waterLevel')">上下游水位</el-button>
    </el-row>
  </el-card>
  <el-row :gutter="20">
    <el-col :span="6">
      <el-card class="mt">
        <el-row>
          <el-col :span="8" style="text-align: center;" v-for="(stat, index) in stats" :key="index">
            <div class="stat-item">
              <span class="stat-title">{{ stat.title }}</span>
              <span class="stat-value" :class="{
                'stat-value is-max': stat.title === '最大值',
                'stat-value is-min': stat.title === '最小值',
                'stat-value is-range': stat.title === '变幅',
                'stat-value is-average': stat.title === '平均值',
                'stat-value is-median': stat.title === '中位数'
              }">{{ stat.value }}</span>
            </div>
          </el-col>
        </el-row>
      </el-card>
      <el-card class="mt">
        <el-button type="primary" icon="Plus" style="width: 150px; height: 40px;" @click="handleAdd">新增环境数据</el-button>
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
  <el-card class="mt">
    <el-table :data="tableData" style="width: 100%;" v-loading="loading">
      <el-table-column type="index" label="序号" width="180"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="Temp" label="温度(℃)"></el-table-column>
      <el-table-column prop="RF" label="降雨量(m)"></el-table-column>
      <el-table-column prop="UWL" label="上游水位(m)"></el-table-column>
      <el-table-column prop="DWL" label="下游水位(m)"></el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row)">编辑</el-button>
          <el-popconfirm title="确定删除该条数据吗？" @confirm="handleDelete(scope.row.id)">
            <template #reference>
              <el-button type="danger" size="small">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
      :page-sizes="[10, 20, 30]" layout="total, sizes, prev, pager, next, jumper" :total="totals"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" background />
  </el-card>
  <EnvironmentForm :dialog-visible="visiable" @close="visiable = false" @update="fetchEnvironmentData" />
</template>

<script setup lang="ts">
  import { ref, reactive, onMounted, watch, onUnmounted } from 'vue'
  import * as echarts from 'echarts'
  import { useDark } from '@vueuse/core'
  import type { RowType } from '@/types/environment/environment'
  import { useEnvironmentStore } from '@/store/environment'
  import { ElMessage } from 'element-plus'
  import { deleteApi } from '@/api/environment'
  import EnvironmentForm from './components/EnvironmentForm.vue'

  const stats = reactive([
    { title: '最大值', value: '' },
    { title: '最小值', value: '' },
    { title: '变幅', value: '' },
    { title: '平均值', value: '' },
    { title: '中位数', value: '' },
  ])

  const activeButton = ref('temp')
  const chartRef3 = ref<HTMLElement | null>(null)
  const chartRef4 = ref<HTMLElement | null>(null)
  let radarChart: echarts.ECharts | null = null
  let lineChart: echarts.ECharts | null = null

  const tableData = ref<RowType[] | []>([])
  const totals = ref<number>(0)
  const loading = ref<boolean>(false)
  const pageInfo = reactive({
    page: 1,
    pageSize: 20,
  })
  const searchParams = reactive({
    date: '',
    dateRange: [] as string[],
    pageInfo
  })

  const visiable = ref<boolean>(false)
  const environmentStore = useEnvironmentStore()
  const { setRowData } = environmentStore

  const isDark = useDark()

  // 编辑数据
  const edit = (row: RowType) => {
    setRowData(row)
    visiable.value = true
  }

  // 新增数据
  const handleAdd = () => {
    setRowData({
      date: '',
      Temp: '',
      RF: '',
      UWL: '',
      DWL: ''
    })
    visiable.value = true
  }

  // 删除数据
  const handleDelete = async (id: string) => {
    try {
      const res = await deleteApi(id)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        await fetchEnvironmentData()
      } else {
        ElMessage.error(res.message || '删除失败')
      }
    } catch (error) {
      ElMessage.error('删除请求失败')
    }
  }

  // 处理每页数据量变化
  const handleSizeChange = (newSize: number) => {
    pageInfo.pageSize = newSize
    fetchEnvironmentData()
  }

  // 处理页码变化
  const handleCurrentChange = (newPage: number) => {
    pageInfo.page = newPage
    fetchEnvironmentData()
  }

  // 更新图表
  const updateCharts = async () => {
    const radarOption = await setRadarChart()
    const lineOption = await setLineChart()

    if (radarChart) {
      radarChart.setOption(radarOption)
    }

    // 重新初始化折线图
    if (chartRef4.value) {
      lineChart?.dispose()
      lineChart = echarts.init(chartRef4.value)
      lineChart.setOption(lineOption)
    }
  }

  // 设置雷达图配置
  const setRadarChart = async () => {
    const chartOption: any = {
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
          { name: '最大值', max: 100, min: 0 },
          { name: '最小值', max: 100, min: 0 },
          { name: '变幅', max: 100, min: 0 },
          { name: '平均值', max: 100, min: 0 },
          { name: '中位数', max: 100, min: 0 }
        ]
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {
            type: 'png',
            pixelRatio: 2,
            name: '环境数据',
          }
        }
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: [],
              name: '数据分析',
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

    try {
      const res = await fetch('http://127.0.0.1:8080/api/environment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 999999,
        })
      })
      const data = await res.json()
      let values: number[] = []
      let maxIndicator = 0

      switch (activeButton.value) {
        case 'temp':
          values = data.data.list.map((item: RowType) => Number(item.Temp)).filter((v: number) => !isNaN(v))
          break
        case 'rainfall':
          values = data.data.list.map((item: RowType) => Number(item.RF)).filter((v: number) => !isNaN(v))
          break
        case 'waterLevel':
          const uwlData = data.data.list.map((item: RowType) => Number(item.UWL)).filter((v: number) => !isNaN(v))
          const dwlData = data.data.list.map((item: RowType) => Number(item.DWL)).filter((v: number) => !isNaN(v))
          values = [...uwlData, ...dwlData]
          break
      }

      if (values.length > 0) {
        const max = Math.max(...values)
        const min = Math.min(...values)
        const range = max - min
        const average = values.reduce((a, b) => a + b, 0) / values.length
        const sortedData = [...values].sort((a, b) => a - b)
        const median = values.length % 2 === 0
          ? (sortedData[values.length / 2 - 1] + sortedData[values.length / 2]) / 2
          : sortedData[Math.floor(values.length / 2)]

        maxIndicator = Math.max(max, min, range, average, median) * 1.2
        chartOption.radar.indicator.forEach((item: any) => {
          item.max = maxIndicator
        })

        chartOption.series[0].data[0].value = [max, min, range, average, median]
      }
    } catch (error) {
      console.error('获取雷达图数据失败:', error)
    }

    return chartOption
  }

  // 设置折线图配置
  const setLineChart = async () => {
    const baseLineStyle = {
      width: 2
    }

    const baseSeries = {
      type: 'line',
      smooth: true,
      lineStyle: baseLineStyle
    }

    const chartOption: any = {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        textStyle: {
          color: isDark.value ? '#ffffff' : '#333333'
        },
        data: []
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {
            type: 'png',
            pixelRatio: 2,
            name: '环境数据',
          }
        }
      },
      xAxis: {
        type: 'category',
        data: [],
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
        scale: true,
        axisLabel: {
          formatter: (value: number) => {
            switch (activeButton.value) {
              case 'temp':
                return `${value} ℃`
              case 'rainfall':
                return `${value} m`
              case 'waterLevel':
                return `${value} m`
              default:
                return value
            }
          }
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
      series: []
    }

    try {
      const res = await fetch('http://127.0.0.1:8080/api/environment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 999999,
        })
      })
      const data = await res.json()
      chartOption.xAxis.data = data.data.list.map((item: RowType) => item.date)

      switch (activeButton.value) {
        case 'temp':
          chartOption.legend.data = ['温度']
          chartOption.series = [{
            ...baseSeries,
            name: '温度',
            type: 'line',
            smooth: true,
            Symbol: 'none',
            areaStyle: {
              opacity: 0.5
            },
            data: data.data.list.map((item: RowType) => item.Temp)
          }]
          break
        case 'rainfall':
          chartOption.legend.data = ['降水量']
          chartOption.series = [{
            ...baseSeries,
            name: '降水量',
            type: 'line',
            smooth: true,
            Symbol: 'none',
            areaStyle: {
              opacity: 0.5
            },
            data: data.data.list.map((item: RowType) => item.RF)
          }]
          break
        case 'waterLevel':
          chartOption.legend.data = ['上游水位', '下游水位']

          // 获取水位数据并过滤掉无效值
          const uwlData = data.data.list.map((item: RowType) => Number(item.UWL)).filter((v: number) => !isNaN(v))
          const dwlData = data.data.list.map((item: RowType) => Number(item.DWL)).filter((v: number) => !isNaN(v))

          // 分别计算上下游水位的范围
          const uwlMin = Math.min(...uwlData)
          const uwlMax = Math.max(...uwlData)
          const dwlMin = Math.min(...dwlData)
          const dwlMax = Math.max(...dwlData)

          // 设置Y轴范围
          chartOption.yAxis = [
            {
              name: '上游水位(m)',
              type: 'value',
              position: 'left',
              min: Math.floor(uwlMin),
              max: Math.ceil(uwlMax),
              axisLine: {
                show: true,
                lineStyle: {
                  color: isDark.value ? '#ffffff' : '#5775cf'
                }
              },
              axisLabel: {
                formatter: '{value} m',
                color: isDark.value ? '#ffffff' : '#5775cf'
              },
              nameTextStyle: {
                color: isDark.value ? '#ffffff' : '#5775cf'
              },
              axisLable: {
                lineStyle: {
                  color: isDark.value ? '#ffffff' : '#333333'
                }
              },
            },
            {
              name: '下游水位(m)',
              type: 'value',
              position: 'right',
              min: Math.floor(dwlMin),
              max: Math.ceil(dwlMax),
              axisLine: {
                show: true,
                lineStyle: {
                  color: isDark.value ? '#ffffff' : '#67C23A'
                }
              },
              axisLabel: {
                formatter: '{value} m',
                color: isDark.value ? '#ffffff' : '#67C23A'
              },
              nameTextStyle: {
                color: isDark.value ? '#ffffff' : '#67C23A'
              },
              splitLine: {
                show: false
              }
            }
          ]

          chartOption.series = [
            {
              ...baseSeries,
              name: '上游水位',
              type: 'line',
              smooth: true,
              Symbol: 'none',
              areaStyle: {
                opacity: 0.3
              },
              data: data.data.list.map((item: RowType) => item.UWL),
              yAxisIndex: 0,
              lineStyle: {
                ...baseLineStyle,
                color: isDark.value ? '#5775cf' : '#5775cf'
              },
              itemStyle: {
                color: isDark.value ? '#5775cf' : '#5775cf'
              }
            },
            {
              ...baseSeries,
              type: 'line',
              smooth: true,
              Symbol: 'none',
              areaStyle: {
                opacity: 0.3
              },
              name: '下游水位',
              data: data.data.list.map((item: RowType) => item.DWL),
              yAxisIndex: 1,
              lineStyle: {
                ...baseLineStyle,
                color: isDark.value ? '#67C23A' : '#67C23A'
              },
              itemStyle: {
                color: isDark.value ? '#67C23A' : '#67C23A'
              }
            }
          ]
          break
      }
    } catch (error) {
      console.error('获取折线图数据失败:', error)
    }

    return chartOption
  }

  // 按钮点击事件处理
  const handleButtonClick = async (type: string) => {
    activeButton.value = type
    loading.value = true
    switch (type) {
      case 'temp':
        await fetchTempStats()
        break
      case 'rainfall':
        await fetchRainfallStats()
        break
      case 'waterLevel':
        await fetchWaterLevelStats()
        break
    }
    await updateCharts()
    loading.value = false
  }

  // 组件挂载时初始化图表
  onMounted(async () => {
    if (chartRef3.value) {
      radarChart = echarts.init(chartRef3.value)
    }
    if (chartRef4.value) {
      lineChart = echarts.init(chartRef4.value)
    }

    await fetchTempStats()
    await updateCharts()

    // 监听窗口大小变化
    window.addEventListener('resize', () => {
      radarChart?.resize()
      lineChart?.resize()
    })
  })

  // 组件卸载时清理
  onUnmounted(() => {
    window.removeEventListener('resize', () => {
      radarChart?.resize()
      lineChart?.resize()
    })
    radarChart?.dispose()
    lineChart?.dispose()
  })

  // 获取温度统计数据
  const fetchTempStats = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/environment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 999999,
        })
      })
      const data = await res.json()
      const tempData = data.data.list.map((item: RowType) => Number(item.Temp)).filter((temp: number) => !isNaN(temp))

      if (tempData.length > 0) {
        const max = Math.max(...tempData)
        const min = Math.min(...tempData)
        const range = max - min
        const average = tempData.reduce((a: number, b: number) => a + b, 0) / tempData.length
        const sortedData = [...tempData].sort((a, b) => a - b)
        const median = tempData.length % 2 === 0
          ? (sortedData[tempData.length / 2 - 1] + sortedData[tempData.length / 2]) / 2
          : sortedData[Math.floor(tempData.length / 2)]

        stats[0].value = max.toFixed(2)
        stats[1].value = min.toFixed(2)
        stats[2].value = range.toFixed(2)
        stats[3].value = average.toFixed(2)
        stats[4].value = median.toFixed(2)
      }
    } catch (error) {
      console.error('获取温度统计数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 获取降雨量统计数据
  const fetchRainfallStats = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/environment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 999999,
        })
      })
      const data = await res.json()
      const rainfallData = data.data.list.map((item: RowType) => Number(item.RF)).filter((rf: number) => !isNaN(rf))

      if (rainfallData.length > 0) {
        const max = Math.max(...rainfallData)
        const min = Math.min(...rainfallData)
        const range = max - min
        const average = rainfallData.reduce((a: number, b: number) => a + b, 0) / rainfallData.length
        const sortedData = [...rainfallData].sort((a, b) => a - b)
        const median = rainfallData.length % 2 === 0
          ? (sortedData[rainfallData.length / 2 - 1] + sortedData[rainfallData.length / 2]) / 2
          : sortedData[Math.floor(rainfallData.length / 2)]

        stats[0].value = max.toFixed(2)
        stats[1].value = min.toFixed(2)
        stats[2].value = range.toFixed(2)
        stats[3].value = average.toFixed(2)
        stats[4].value = median.toFixed(2)
      }
    } catch (error) {
      console.error('获取降雨量统计数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 获取水位统计数据
  const fetchWaterLevelStats = async () => {
    loading.value = true
    try {
      const res = await fetch('http://127.0.0.1:8080/api/environment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 999999,
        })
      })
      const data = await res.json()
      const uwlData = data.data.list.map((item: RowType) => Number(item.UWL)).filter((uwl: number) => !isNaN(uwl))
      const dwlData = data.data.list.map((item: RowType) => Number(item.DWL)).filter((dwl: number) => !isNaN(dwl))

      if (uwlData.length > 0 && dwlData.length > 0) {
        const formatWaterLevel = (uwl: number, dwl: number) => `${uwl.toFixed(1)}/${dwl.toFixed(1)}`

        const maxUwl = Math.max(...uwlData)
        const maxDwl = Math.max(...dwlData)
        const minUwl = Math.min(...uwlData)
        const minDwl = Math.min(...dwlData)
        const rangeUwl = maxUwl - minUwl
        const rangeDwl = maxDwl - minDwl
        const avgUwl = uwlData.reduce((a: any, b: any) => a + b, 0) / uwlData.length
        const avgDwl = dwlData.reduce((a: any, b: any) => a + b, 0) / dwlData.length

        const sortedUwl = [...uwlData].sort((a, b) => a - b)
        const sortedDwl = [...dwlData].sort((a, b) => a - b)
        const medianUwl = uwlData.length % 2 === 0
          ? (sortedUwl[uwlData.length / 2 - 1] + sortedUwl[uwlData.length / 2]) / 2
          : sortedUwl[Math.floor(uwlData.length / 2)]
        const medianDwl = dwlData.length % 2 === 0
          ? (sortedDwl[dwlData.length / 2 - 1] + sortedDwl[dwlData.length / 2]) / 2
          : sortedDwl[Math.floor(dwlData.length / 2)]

        stats[0].value = formatWaterLevel(maxUwl, maxDwl)
        stats[1].value = formatWaterLevel(minUwl, minDwl)
        stats[2].value = formatWaterLevel(rangeUwl, rangeDwl)
        stats[3].value = formatWaterLevel(avgUwl, avgDwl)
        stats[4].value = formatWaterLevel(medianUwl, medianDwl)
      }
    } catch (error) {
      console.error('获取水位统计数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 导出 CSV 功能
  const exportCsv = async () => {
    try {
      const chartOption = await setLineChart();
      let csvContent = "\uFEFF"; // 添加 UTF-8 BOM
      let fileName = '';
      const headers = {
        temp: ['时间', '温度(℃)'],
        rainfall: ['时间', '降水量(m)'],
        waterLevel: ['时间', '上游水位(m)', '下游水位(m)']
      };

      const getFormattedDate = (date: string) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}年${month}月${day}日`;
      };

      switch (activeButton.value) {
        case 'temp':
          fileName = `温度${getFormattedDate(chartOption.xAxis.data[0])}至${getFormattedDate(chartOption.xAxis.data[chartOption.xAxis.data.length - 1])}.csv`;
          csvContent += headers.temp.join(',') + '\n';
          csvContent += chartOption.xAxis.data.map((date: string, index: number) => {
            const value = chartOption.series[0].data[index];
            return value !== null && value !== undefined ? `${date},${value}` : null;
          }).filter((line: string | null) => line !== null).join('\n');
          break;

        case 'rainfall':
          fileName = `降水量${getFormattedDate(chartOption.xAxis.data[0])}至${getFormattedDate(chartOption.xAxis.data[chartOption.xAxis.data.length - 1])}.csv`;
          csvContent += headers.rainfall.join(',') + '\n';
          csvContent += chartOption.xAxis.data.map((date: string, index: number) => {
            const value = chartOption.series[0].data[index];
            return value !== null && value !== undefined ? `${date},${value}` : null;
          }).filter((line: string | null) => line !== null).join('\n');
          break;

        case 'waterLevel':
          fileName = `上下游水位${getFormattedDate(chartOption.xAxis.data[0])}至${getFormattedDate(chartOption.xAxis.data[chartOption.xAxis.data.length - 1])}.csv`;
          csvContent += headers.waterLevel.join(',') + '\n';
          csvContent += chartOption.xAxis.data.map((date: string, index: number) => {
            const uwl = chartOption.series[0].data[index];
            const dwl = chartOption.series[1].data[index];
            return uwl !== null && uwl !== undefined && dwl !== null && dwl !== undefined ? `${date},${uwl},${dwl}` : null;
          }).filter((line: string | null) => line !== null).join('\n');
          break;
      }

      const encodedUri = encodeURI(`data:text/csv;charset=utf-8,${csvContent}`);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('导出 CSV 失败:', error);
    }
  }

  // 获取并加载表格数据
  const fetchEnvironmentData = async () => {
    loading.value = true
    const res = await fetch('http://127.0.0.1:8080/api/environment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        page: pageInfo.page || 1,
        pageSize: pageInfo.pageSize || 10,
        date: searchParams.date,
      })
    })
    loading.value = false
    await res.json().then(data => {
      tableData.value = data.data.list
      totals.value = data.data.total
      console.log(data.data)

    })
  }
  fetchEnvironmentData()

  // 监听主题变化
  watch(isDark, () => {
    updateCharts()
  })
</script>

<style scoped>
  .stat-item {
    padding: 8px;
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
