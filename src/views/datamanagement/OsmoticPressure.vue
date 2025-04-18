<template>
  <el-card>
    <el-row :gutter="20">
      <el-col :span="6">
        <template v-if="select === 'name'">
          <el-input v-model.trim="searchParams.number" placeholder="请输入测点编号">
            <template #append>
              <el-select v-model="select" style="width: 115px">
                <el-option label="按测点查询" value="name" />
                <el-option label="按时间查询" value="time" />
              </el-select>
            </template>
          </el-input>
        </template>
        <template v-else>
          <el-date-picker v-model="searchParams.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期" style="width: 66%" value-format="YYYY-MM-DD">
          </el-date-picker>
          <el-select v-model="select" style="width: 115px">
            <el-option label="按测点查询" value="name" />
            <el-option label="按时间查询" value="time" />
          </el-select>
        </template>
      </el-col>
      <el-col :span="6">
        <el-select v-model="searchParams.state" placeholder="渗压计状态">
          <el-option label="全部" :value="0" />
          <el-option label="正常" :value="1" />
          <el-option label="异常" :value="2" />
        </el-select>
      </el-col>
      <el-col :span="6">
        <el-button type="primary" @click="fetchRevenueData()">查询</el-button>
        <el-button @click="resetSearchParams()">重置</el-button>
      </el-col>
    </el-row>
  </el-card>
  <el-row :gutter="20">
    <el-col :span="6">
      <el-card class="mt">
        <div class="demo-collapse">
          <el-collapse>
            <el-collapse-item title="主坝测点">
              <el-table :data="points" style="width: 100%;">
                <el-table-column prop="category" label="分类" width="80"></el-table-column>
                <el-table-column prop="name" label="设计编号" width="280">
                  <template #default="{ row }">
                    <div style="display: flex; flex-wrap: wrap; gap: 3px;">
                      <el-button v-for="(name, index) in row.names" :key="index"
                        :type="searchParams.number === name ? 'primary' : 'default'"
                        :class="{'is-active': searchParams.number === name}" size="small"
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
  <el-card class="mt">
    <el-table :data="tableData" style="width: 100%;" v-loading="loading">
      <el-table-column type="index" label="序号" width="60"></el-table-column>
      <el-table-column prop="date" label="测值时间"></el-table-column>
      <el-table-column prop="number" label="设计编号"></el-table-column>
      <el-table-column prop="pressure" label="渗透压力(kPa)"></el-table-column>
      <el-table-column prop="frequency" label="频率(HZ)"></el-table-column>
      <el-table-column prop="resistance" label="电阻值(Ω)"></el-table-column>
      <el-table-column prop="state" label="仪器状态">
        <template #default="{ row }">
          <el-tag v-if="row.state === 1" type="success">正常</el-tag>
          <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
          <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="temperature" label="温度(°C)"></el-table-column>
      <el-table-column prop="uwl" label="上游水位(m)"></el-table-column>
      <el-table-column prop="dwl" label="下游水位(m)"></el-table-column>
      <el-table-column label="操作">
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
  <OsmoticPressureForm :dialog-visible="visiable" @close="visiable=false" @update="fetchRevenueData" />
</template>

<script setup lang="ts">
  import { ref, reactive, onMounted, watch } from 'vue'
  import * as echarts from 'echarts'
  import { useDark } from '@vueuse/core'
  import OsmoticPressureForm from './components/OsmoticPressureForm.vue'
  import type { RowType } from '@/types/ospressure'
  import { useOspressureStore } from '@/store/ospressure'
  import { ElMessage } from 'element-plus'
  import { deleteApi } from '@/api/ospressure'
  import { useRoute } from 'vue-router'

  const select = ref('name')
  const chartRef3 = ref<HTMLElement | null>(null)
  const chartRef4 = ref<HTMLElement | null>(null)
  let radarChart: echarts.ECharts | null = null
  let lineChart: echarts.ECharts | null = null
  const isDark = useDark()

  const route = useRoute();
  const pageInfo = reactive({
    page: 1,
    pageSize: 20,
  })
  const searchParams = reactive({
    number: route.query.sensorId as string || 'P1',
    startTime: '',
    endTime: '',
    state: 0,
    dateRange: [] as string[],
    pageInfo
  })

  const tableData = ref<RowType[] | []>([])
  const totals = ref<number>(0)
  const loading = ref<boolean>(false)

  const points = reactive([
    {
      category: "原始测点",
      names: ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"]
    },
    {
      category: "新增测点",
      names: ["PA-4", "PB-5", "PC-7", "PD-1", "PE-1"]
    },
  ])
  const stats = reactive([
    { title: '最大值', value: '' },
    { title: '最小值', value: '' },
    { title: '变幅', value: '' },
    { title: '平均值', value: '' },
    { title: '中位数', value: '' },
  ]);

  const fetchRevenueData = async () => {
    loading.value = true
    const res = await fetch('http://127.0.0.1:8080/api/osList', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        number: select.value === 'name' ? searchParams.number : undefined,
        startDate: select.value === 'time' ? searchParams.dateRange[0] : undefined,
        endDate: select.value === 'time' ? searchParams.dateRange[1] : undefined,
        state: searchParams.state || undefined,
        page: pageInfo.page || 1,
        pageSize: pageInfo.pageSize || 10
      })
    })
    await updateCharts();
    loading.value = false
    await res.json().then(data => {
      tableData.value = data.data.list    
      totals.value = data.data.total

    })
    ElMessage.success('查询成功！')
  }

  // 监听路由参数变化
  watch(() => route.query.sensorId, (newSensorId) => {
    if (newSensorId) {
      searchParams.number = newSensorId as string;
      fetchRevenueData();
    }
  }, { immediate: true });

  // 监听主题变化
  watch(isDark, () => {
    updateCharts()
  })

  onMounted(() => {
    if (chartRef3.value) {
      radarChart = echarts.init(chartRef3.value);
    }
    if (chartRef4.value) {
      lineChart = echarts.init(chartRef4.value);
    }
    fetchRevenueData()
  });
  const updateCharts = async () => {
    // 生成新的配置
    const radarOption = await setRadarChart();
    const lineOption = await setChartsData2();

    // 更新雷达图
    if (radarChart) {
      radarChart.setOption(radarOption);
    }

    // 更新折线图
    if (lineChart) {
      lineChart.setOption(lineOption);
    }
  };
  const setRadarChart = async () => {
    const chartOption: any = reactive({
      radar: {
        silent: true,
        // shape: 'circle',
        splitNumber: 4,
        axisLabel: {
          formatter: (value: number) => {
            return value.toFixed(4)
          }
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
          { name: '最大值', max: '', min: ''},
          { name: '最小值', max: '', min: '' },
          { name: '变幅', max: '', min: '' },
          { name: '平均值', max: '', min: '' },
          { name: '中位数', max: '', min: '' },
        ]
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {
            type: 'png',
            pixelRatio: 2,
            name: '渗压分析',
          }
        }
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: [],
              name: '渗压分析',
              itemStyle: {
                color: '#67C23A'
              },
              areaStyle: {
                color: 'rgba(103, 194, 58, 0.5)'
              }
            }
          ]
        }
      ]
    })
    const res = await fetch("http://127.0.0.1:8080/api/allos")
    await res.json().then(data => {
      
      const slicedData = data.data.filter((item: any) => item.number === searchParams.number)
      const addValue = Math.abs(Math.max(...slicedData.map((item: any) => item.pressure))) > Math.abs(Math.min(...slicedData.map((item: any) => item.pressure))) ? Math.abs(Math.max(...slicedData.map((item: any) => item.pressure))) : Math.abs(Math.min(...slicedData.map((item: any) => item.pressure)))
      const maxValue = Math.max(...slicedData.map((item: any) => item.pressure)) + addValue
      const minValue = Math.min(...slicedData.map((item: any) => item.pressure)) + addValue
      const rangeValue = parseFloat((maxValue - minValue).toFixed(4))
      const averageValue = parseFloat((slicedData.reduce((acc: number, cur: any) => acc + cur.pressure, 0) / slicedData.length).toFixed(4)) + addValue
      const medianValue = slicedData[Math.floor(slicedData.length / 2)].pressure + addValue

      const real_max = Math.max(...slicedData.map((item: any) => item.pressure))
      const real_min = Math.min(...slicedData.map((item: any) => item.pressure))
      const real_range = parseFloat((real_max - real_min).toFixed(4))
      const real_average = parseFloat((slicedData.reduce((acc: number, cur: any) => acc + cur.pressure, 0) / slicedData.length).toFixed(4))
      const real_median = slicedData[Math.floor(slicedData.length / 2)].pressure

      for (let i = 0; i < chartOption.radar.indicator.length; i++) {
        chartOption.radar.indicator[i].max = Math.max(maxValue, minValue, averageValue, medianValue)
        const values = [real_max, real_min, real_range, real_average, real_median]
        stats[i].value = values[i].toFixed(4)
      }
      
      chartOption.series[0].data[0].value = [maxValue, minValue, rangeValue, averageValue, medianValue]
    })
    
    return chartOption
  }

  const setChartsData2 = async () => {
    const chartOptions: any = reactive({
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
            name: '渗压计状态',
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
        name: '',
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
        axisLabel: {
          formatter: '{value} kPa',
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
        scale: true,
      },
      series: [
        {
          name: '',
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: isDark.value ? '#5c7bd9' : '#5c7bd9' },
                { offset: 1, color: isDark.value ? 'rgba(92, 123, 217, 0.1)' : 'rgba(255, 255, 255, 0)' }
              ],
              global: false
            },
            opacity: 0.5,
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.1)',
            shadowOffsetX: 0,
            shadowOffsetY: 5
          },
          data: [],
          type: 'line',
          smooth: true,
          lineStyle: {
            width: 3,
            color: isDark.value ? '#5c7bd9' : '#5c7bd9'
          }
        }
      ]
    })
    const res = await fetch('http://127.0.0.1:8080/api/allos')
    await res.json().then(data => { 
      const slicedData = data.data.filter((item: any) => item.number === searchParams.number)
      chartOptions.xAxis.data = slicedData.map((item: any) => item.date)
      chartOptions.series[0].data = slicedData.map((item: any) => item.pressure)
    })
    return chartOptions
  }

  const handleSizeChange = (newSize: number) => {
    pageInfo.pageSize = newSize;
    fetchRevenueData();
  };

  const handleCurrentChange = (newPage: number) => {
    pageInfo.page = newPage;
    fetchRevenueData();
  };

  const handlePointClick = (name: string) => {
    searchParams.number = name
    fetchRevenueData()
  };

  const visiable = ref<boolean>(false)
  const ospressureStore = useOspressureStore()
  const { setRowData } = ospressureStore
  const edit = (row: RowType) => {
    setRowData(row)
    visiable.value = true
  }
  const handleAdd = () => {
    setRowData({
      date: '',
      number: '',
      pressure: '',
      frequency: '',
      resistance: '',
      state: 1,
      temperature: '',
      uwl: '',
      dwl: ''
    })
    visiable.value = true
  }

  const exportCsv = async () => {
    const chartOptions = await setChartsData2();
    const csvContent = "data:text/csv;charset=utf-8," 
      + (chartOptions.series as any[]).map((series: { data: number[] }) => {
        return series.data
          .map((value: number, index: number) => {
            if (value !== null && value !== undefined) {
              return `${(chartOptions.xAxis as { data: string[] }).data[index]},${value}`;
            }
            return null;
          })
          .filter((line: string | null) => line !== null)
          .join("\n");
      }).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    const getFormattedDate = (date: string) => {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}年${month}月${day}日`;
    };

    const startDate = (chartOptions.xAxis as { data: string[] }).data[0];
    const endDate = (chartOptions.xAxis as { data: string[] }).data[(chartOptions.xAxis as { data: string[] }).data.length - 1];
    const fileName = `${searchParams.number}测点${getFormattedDate(startDate)}至${getFormattedDate(endDate)}渗透压力数据.csv`;

    link.setAttribute("download", fileName);
    document.body.appendChild(link);

    link.click();
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteApi(id)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        await fetchRevenueData()
      } else {
        ElMessage.error(res.message || '删除失败')
      }
    } catch (error) {
      ElMessage.error('删除请求失败')
    }
  }

  const resetSearchParams = () => {
    searchParams.number = 'P1'
    searchParams.state = 0
    searchParams.dateRange = []
    fetchRevenueData()
    ElMessage.success('重置成功！')
  }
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

  .el-collapse-item .el-button {
    margin: 2px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      transform: scale(1.1);
    }
  }

  .el-button--primary.is-active {
    background: #409eff;
    border-color: #409eff;
    color: #fff;
  }


</style>
