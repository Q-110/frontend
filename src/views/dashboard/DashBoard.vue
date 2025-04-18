<template>
  <el-row :gutter="20">
    <el-col :span="18">
      <el-card>
        <template #header>
          <div class="card-header">
            <h1>常用功能</h1>
          </div>
        </template>
        <div class="quick">
          <div class="quick-item" @click="goDataManage">
            <img :src="data" alt="">
            <p>数据管理</p>
          </div>
          <div class="quick-item" @click="goAlarm">
            <img :src="alarm" alt="">
            <p>报警看板</p>
          </div>
          <div class="quick-item" @click="goRouters">
            <img :src="setting" alt="">
            <p>路由管理</p>
          </div>
          <div class="quick-item" @click="goChat">
            <img :src="personal" alt="">
            <p>AI聊天</p>
          </div>
        </div>
      </el-card>
      <el-card class="mt">
        <template #header>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div class="card-header">
              <h1>渗透压力数据</h1>
            </div>
            <div>
              <el-button type="primary" @click="exportCsv">保存为CSV</el-button>
            </div>
          </div>
        </template>
        <el-row>
          <el-col :span="24">
            <div ref="chartRef" style="width: 100%; height: 400px;"></div>
          </el-col>
        </el-row>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card>
        <div class="title">
          <p>更新时间: {{ currentTime }}</p>
          <el-icon color="#86909c" style="margin-left: 5px; cursor: pointer;" @click="updateTime">
            <Refresh />
          </el-icon>
        </div>
      </el-card>
      <el-card class="mt">
        <template #header>
          <div class="card-header">
            <h1>渗压计使用状态</h1>
          </div>
        </template>
        <el-row>
          <el-col :span="24">
            <div ref="chartRef2" style="width: 100%; height: 240px;"></div>
          </el-col>
        </el-row>
      </el-card>
      <el-card class="mt">
        <template #header>
          <div class="card-header">
            <h1>故障报警</h1> 
          </div>
        </template>
        <el-row>
          <el-col :span="24">
            <el-timeline style="max-width: 600px">
              <el-timeline-item timestamp="2012/5/16" placement="top" type="danger">
                <el-card>
                  <h4>PB-6测点异常, 无法测出结果</h4>
                </el-card>
              </el-timeline-item>
              <el-timeline-item timestamp="2010/10/31" placement="top" type="warning">
                <el-card>
                  <h4>PC-5测点异常, 无法测出结果</h4>
                </el-card>
              </el-timeline-item>
            </el-timeline>
          </el-col>
        </el-row>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
  import { Refresh } from '@element-plus/icons-vue'
  import { ref, reactive, watch } from 'vue'
  import { useDark } from '@vueuse/core'
  import data from '@/assets/data.png'
  import alarm from '@/assets/alarm.png'
  import setting from '@/assets/setting.png'
  import personal from '@/assets/personal.png'
  import router from '@/router'
  import { useTabsStore } from '@/store/tabs'
  import { useChart } from '@/hooks/useChart'

  const currentTime = ref('')
  const tabsStore = useTabsStore()
  const { addTab, setCurrentTab } = tabsStore
  const chartRef = ref(null)
  const chartRef2 = ref(null)
  const isDark = useDark()

  // 监听主题变化
  watch(isDark, () => {
    setChartsData()
    setChartsData2()
  })

  // 更新时间的方法
  const updateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = now.getHours();
    const minute = now.getMinutes();
    currentTime.value = `${year}/${month}/${day} ${hour}:${minute}`;
  };
  updateTime()

  // 路由跳转方法
  const goDataManage = () => {
    router.push('/monitor/historydata');
    addTab('历史数据管理', '/monitor/historydata', 'Document');
    setCurrentTab('历史数据管理', '/monitor/historydata');
  };
  const goAlarm = () => {
    router.push('/alarmmanagement/alarmdashboard');
    addTab('报警管理', '/alarmmanagement/alarmdashboard', 'DataAnalysis');
    setCurrentTab('报警管理', '/alarmmanagement/alarmdashboard');
  };
  const goRouters = () => {
    router.push('/systermmanage/routers');
    addTab('路由管理', '/systermmanage/routers', 'Key');
    setCurrentTab('路由管理', '/systermmanage/routers');
  };
  const goChat = () => {
    router.push('/chatbox/chat');
    addTab('AI聊天机器人', '/chatbox/chat', 'ChatDotSquare');
    setCurrentTab('AI聊天机器人', '/chatbox/chat');
  };

  // 渗透压力数据
  const setChartsData = async () => { 
    const chartOptions: any = reactive({
      tooltip: {
        trigger: 'axis',
        formatter: function(params:any) {
          // 遍历所有参数，找到当前时间点非空的数据
          for (const param of params) {
            if (param.value !== null && param.value !== undefined && !isNaN(param.value)) {
              return param.name + '<br/>' + 
                     '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background-color:' + param.color + ';margin-right:5px;"></span>' + 
                     param.seriesName + ': ' + 
                     parseFloat(param.value).toFixed(4) + ' kPa';
            }
          }
          return '';
        }
      },
      legend: {
        data: ['渗透压力数据', 'seq_len', 'label_len', '预测数据'],
        textStyle: {
          fontSize: 18,
          fontWeight: 'bold',
          color: isDark.value ? '#ffffff' : '#333333'
        },
        lineStyle: {
          width: 3
        }, 
        itemGap: 80,
        itemWidth: 80,
        itemHeight: 10,
        padding: [5, 10, 5, 10]
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {
            type: 'png',
            pixelRatio: 2,
            name: '渗透压力数据',
          }
        },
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
        axisTick: {
          show: true,
        },
        axisLabel: {
          formatter: '{value} kPa',
          fontSize: 14,
          margin: 12,
          color: isDark.value ? '#ffffff' : '#333333'
        },
        axisLine: {
          lineStyle: {
            color: isDark.value ? '#ffffff' : '#333333'
          }
        },
        splitLine: {
          lineStyle: {
            color: isDark.value ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
          }
        }
      },
      series: [
        {
          name: '渗透压力数据',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: [],
          lineStyle: {
            width: 2,
            color: 'rgba(24, 113, 179, 1)',
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0, color: 'rgba(24, 113, 179, 0.5)'
              }, {
                offset: 1, color: 'rgba(24, 144, 255, 0.0000001)'
              }],
              global: false
            },
          }
        },
        {
          name: 'seq_len',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: [],
          lineStyle: {
            width: 2,
            color: 'rgba(26, 86, 129, 1)'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0, color: 'rgba(26, 86, 129, 0.5)'
              }, {
                offset: 1, color: 'rgba(26, 86, 129, 0.0000001)'
              }],
              global: false
            },
          }
        },
        {
          name: 'label_len',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: [],
          lineStyle: {
            width: 2,
            color: 'rgba(28, 54, 75, 1)'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0, color: 'rgba(28, 54, 75, 0.5)'
              }, {
                offset: 1, color: 'rgba(28, 54, 75, 0.0000001)'
              }],
              global: false
            },
            opacity: 0.8, // 设置透明度
            shadowBlur: 10, // 阴影模糊大小
            shadowColor: 'rgba(0, 0, 0, 0.1)', // 阴影颜色
            shadowOffsetX: 0, // 阴影 X 偏移
            shadowOffsetY: 5 // 阴影 Y 偏移
          }
        },
        {
          name: '预测数据',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: [],
          lineStyle: {
            width: 3, // 更粗的线条以突出显示
            color: 'rgba(250, 140, 22, 1)'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                offset: 0, color: 'rgba(250, 140, 22, 0.5)' // 渐变起始颜色
              }, {
                offset: 1, color: 'rgba(250, 140, 22, 0.00000000001)' // 更明显的背景颜色，带透明度
              }],
              global: false
            },
            opacity: 0.8, // 设置透明度
            shadowBlur: 15, // 更大的阴影模糊大小
            shadowColor: 'rgba(0, 0, 0, 0.2)', // 更深的阴影颜色
            shadowOffsetX: 0, // 阴影 X 偏移
            shadowOffsetY: 5 // 阴影 Y 偏移
          }
        }
      ]
    })
    const res = await fetch('http://127.0.0.1:8080/api/predict')
    await res.json().then(data => {
      
      const osValues = data.data.map((item: any) => item.OS)
      const minValue = Math.min(...osValues)
      const maxValue = Math.max(...osValues)

      // 使用时期作为x轴数据
      const dates = data.data.map((item: any) => item.date)
      chartOptions.xAxis.data = dates

      // 初始化所有系列的数据为空数组
      chartOptions.series[0].data = []
      chartOptions.series[1].data = []
      chartOptions.series[2].data = []
      chartOptions.series[3].data = []

      // 设置各个区间的数据
      const totalLength = dates.length
      // 从后往前设置数据
      // 预测数据：最后20个点
      for (let i = totalLength - 20; i < totalLength; i++) {
        chartOptions.series[3].data[i] = osValues[i]
      }
      // label_len数据：倒数第21到第68个点
      for (let i = totalLength - 68; i < totalLength - 20; i++) {
        chartOptions.series[2].data[i] = osValues[i]
      }
      // seq_len数据：倒数第69到第164个点
      for (let i = totalLength - 164; i < totalLength - 68; i++) {
        chartOptions.series[1].data[i] = osValues[i]
      }
      // 历史数据：剩余点
      for (let i = 0; i < totalLength - 164; i++) {
        chartOptions.series[0].data[i] = osValues[i]
      }

      // 设置y轴的最大最小值
      chartOptions.yAxis.min = (minValue-0.0001).toFixed(4)
      chartOptions.yAxis.max = (maxValue+0.0001).toFixed(4)
    })
    return chartOptions
  }

  // 渗压计使用状态数据
  const setChartsData2 = async () => {
    const chartOptions: any = reactive({
      tooltip: {
        trigger: 'item',
        textStyle: {
          fontSize: 16
        }
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        textStyle: {
          fontSize: 14,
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
      series: [
        {
          name: '渗压计状态',
          type: 'pie',
          radius: ['35%', '80%'],
          data: [],
          itemStyle: {
            color: function (params: any) {
              var colorList = ['#5C7BD9', '#d62728'];
              return colorList[params.dataIndex];
            }
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            },
            label: {
              fontSize: 20
            }
          },
          label: {
            fontSize: 16
          }
        }
      ]
    })
    const res = await fetch('http://127.0.0.1:8080/api/equipment')
    await res.json().then(data => {
      chartOptions.series[0].data = data.data
    })
    return chartOptions
  }

  const exportCsv = async () => {
    const chartOptions = await setChartsData();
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
    link.setAttribute("download", "渗透压力数据.csv");
    document.body.appendChild(link); // Required for FF

    link.click();
  }

  useChart(chartRef, setChartsData)
  useChart(chartRef2, setChartsData2)
</script>

<style scoped>
  .title {
    display: flex;
    font-size: 20px;
    font-weight: bold;
    text-align: center;
    align-items: flex-end;
  }

  .title p {
    color: var(--el-text-color-regular);
  }

  .quick {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 20px 0;
  }

  .quick-item {
    text-align: center;
    padding: 15px;
    border-radius: 8px;
    background-color: var(--el-fill-color-blank);
    transition: all 0.3s ease;
    cursor: pointer;
    flex: 1;
    margin: 0 10px;
  }

  .quick-item:hover {
    background-color: var(--el-fill-color-light);
    transform: translateY(-5px);
  }

  .quick-item img {
    width: 50px;
    height: 50px;
    margin-bottom: 10px;
  }

  .quick-item p {
    font-size: 16px;
    color: var(--el-text-color-primary);
    margin: 0;
  }

  .mt {
    margin-top: 20px;
  }

  .card-header {
    h1 {
      font-size: 18px;
      margin: 0;
      color: var(--el-text-color-primary);
    }
  }
</style>