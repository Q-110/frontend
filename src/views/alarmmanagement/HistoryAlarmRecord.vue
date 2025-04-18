<template>
  <div class="history-alarm-record">
    <!-- 统计信息区域 -->
    <el-row :gutter="15" class="statistics-section">
      <el-col :span="3" v-for="(item, index) in statisticsItems" :key="index">
        <el-card shadow="hover" class="statistic-card">
          <div class="statistic-item">
            <div class="statistic-icon" :class="item.type">
              <el-icon>
                <component :is="item.icon" />
              </el-icon>
            </div>
            <div class="statistic-info">
              <div class="statistic-content">
                <span class="statistic-title">{{ item.title }}</span>
                <span class="statistic-value">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 搜索区域 -->
    <el-row class="search-section">
      <el-col :span="24">
        <el-card class="search-card">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="日期范围">
                <el-date-picker v-model="searchParams.dateRange" type="daterange" range-separator="至"
                  start-placeholder="开始日期" end-placeholder="结束日期" style="width: 100%" value-format="YYYY-MM-DD"
                  :shortcuts="dateShortcuts" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="设计编号">
                <el-autocomplete v-model="searchParams.sensorId" :fetch-suggestions="querySearchAsync"
                  placeholder="请输入设计编号" style="width: 100%" :trigger-on-focus="true" @select="handleSelect" clearable>
                  <template #default="{ item }">
                    <div class="suggestion-item">
                      <span>{{ item.value }}</span>
                      <el-tag size="small" type="success" effect="light">渗压计</el-tag>
                    </div>
                  </template>
                </el-autocomplete>
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="报警等级">
                <el-select v-model="searchParams.alarmLevel" placeholder="报警等级" style="width: 100%">
                  <el-option label="全部" value="all" />
                  <el-option label="警告" value="2" />
                  <el-option label="危险" value="3" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="处理状态">
                <el-select v-model="searchParams.processStatus" placeholder="处理状态" style="width: 100%">
                  <el-option label="全部" value="all" />
                  <el-option label="未处理" value="0" />
                  <el-option label="已处理" value="1" />
                  <el-option label="处理中" value="2" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6" class="button-col">
              <el-button type="primary" @click="handleSearch">查询</el-button>
              <el-button @click="handleReset">重置</el-button>
              <el-button type="success" @click="exportData">导出</el-button>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <!-- 表格区域 -->
    <el-row class="table-section">
      <el-col :span="24">
        <el-card>
          <el-table :data="tableData" border style="width: 100%; height: 600px;" @sort-change="handleSortChange">
            <el-table-column prop="timestamp" label="接警时间" sortable="custom" width="180">
              <template #default="scope">
                {{ new Date(scope.row.timestamp).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit'
                }).replace(/\//g, '-') }}
              </template>
            </el-table-column>
            <el-table-column prop="sensorId" label="设计编号" width="120" />
            <el-table-column prop="location" label="位置" min-width="120" />
            <el-table-column prop="alarmLevel" label="报警等级" width="100">
              <template #default="scope">
                <el-tag :type="getStatusType(scope.row.alarmLevel)" effect="light">
                  {{ getAlarmLevelText(scope.row.alarmLevel) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="value" label="当前值" width="100">
              <template #default="scope">
                {{ scope.row.value || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="predictedValue" label="预测值" width="100">
              <template #default="scope">
                <span :style="{ color: scope.row.predictedValue > scope.row.threshold ? '#F56C6C' : '' }">
                  {{ scope.row.predictedValue }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="threshold" label="阈值" width="100" />
            <el-table-column prop="processStatus" label="处理状态" width="100">
              <template #default="scope">
                <el-tag v-if="scope.row.processStatus === '0'" type="info">未处理</el-tag>
                <el-tag v-else-if="scope.row.processStatus === '1'" type="success">已处理</el-tag>
                <el-tag v-else-if="scope.row.processStatus === '2'" type="warning">处理中</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="processor" label="处理人" width="120" />
            <el-table-column prop="processComment" label="处理备注" min-width="200" />
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="scope">
                <el-button v-if="scope.row.processStatus !== '1'" type="primary" size="small"
                  @click="handleProcess(scope.row)">
                  处理
                </el-button>
                <el-button type="info" size="small" @click="viewDetail(scope.row)">
                  详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <el-row class="pagination-row" justify="end">
            <el-col :span="24">
              <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :total="total"
                :page-sizes="[10, 20, 50, 100]" background layout="sizes, prev, pager, next, total"
                @size-change="(val) => pageSize = val" @current-change="(val) => currentPage = val" />
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <!-- 导出对话框 -->
    <el-dialog v-model="exportDialog.visible" title="导出数据" width="600px">
      <el-form label-width="120px">
        <el-form-item label="时间范围">
          <el-select v-model="exportDialog.timeRange" placeholder="请选择时间范围" style="width: 100%">
            <el-option v-for="range in exportTimeRanges" :key="range.text" :label="range.text" :value="range.text" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="exportDialog.timeRange === '自定义时间范围'" label="自定义时间范围">
          <el-date-picker v-model="exportDialog.customTimeRange" type="daterange" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期" style="width: 100%" value-format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="报警等级">
          <el-select v-model="exportDialog.alarmLevel" placeholder="请选择报警等级" clearable style="width: 100%">
            <el-option label="全部" value="all" />
            <el-option label="警告" value="2" />
            <el-option label="危险" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="测点选择">
          <div class="point-selection">
            <div class="point-selection__header">
              <el-button type="primary" link @click="selectAllPoints">全选</el-button>
              <el-button type="primary" link @click="unselectAllPoints">取消全选</el-button>
            </div>
            <div class="point-selection__content">
              <el-checkbox-group v-model="exportDialog.selectedPoints">
                <el-checkbox v-for="point in sensorList" :key="point.value" :label="point.value" class="point-checkbox">
                  {{ point.value }}
                  <el-tag size="small" type="success" effect="light" class="point-tag">渗压计</el-tag>
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="处理状态">
          <el-select v-model="exportDialog.processStatus" placeholder="请选择处理状态" clearable style="width: 100%">
            <el-option label="全部" value="all" />
            <el-option label="未处理" value="0" />
            <el-option label="已处理" value="1" />
            <el-option label="处理中" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="导出格式">
          <el-radio-group v-model="exportDialog.format">
            <el-radio-button label="csv">CSV</el-radio-button>
            <el-radio-button label="excel">Excel</el-radio-button>
            <el-radio-button label="json">JSON</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="exportDialog.visible = false">取消</el-button>
          <el-button type="primary" :disabled="!isExportFormValid" @click="handleExportData">导出</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
  import { ref, reactive, computed, onMounted } from 'vue';
  import { ElMessage } from 'element-plus';
  import {
    Warning,
    Check,
    Loading,
    Timer,
    DataLine,
    Bell,
    Histogram,
    TrendCharts,
    Download
  } from '@element-plus/icons-vue';

  const searchParams = reactive({
    dateRange: [],
    sensorId: '',
    alarmLevel: '',
    processStatus: '',
  });

  const tableData = ref([]);
  const currentPage = ref(1);
  const pageSize = ref(10);
  const total = ref(0);
  const statistics = reactive({
    totalAlarms: 0,
    accuracy: 0,
    processed: 0,
    processing: 0,
    unprocessed: 0,
    avgResponseTime: 'N/A',
  });

  const statisticsItems = ref([
    {
      title: '总报警数',
      value: '27',
      icon: 'Bell',
      type: 'total'
    },
    {
      title: '已处理',
      value: '10',
      icon: 'Check',
      type: 'success'
    },
    {
      title: '处理中',
      value: '10',
      icon: 'Loading',
      type: 'processing'
    },
    {
      title: '未处理',
      value: '7',
      icon: 'Warning',
      type: 'warning'
    },
    {
      title: '预测准确率',
      value: '92%',
      icon: 'DataLine',
      type: 'info'
    },
    {
      title: '响应时间',
      value: '1.5h',
      icon: 'Timer',
      type: 'info'
    },
    {
      title: '危险等级',
      value: '3',
      icon: 'Histogram',
      type: 'danger'
    },
    {
      title: '预警趋势',
      value: '↑',
      icon: 'TrendCharts',
      type: 'warning'
    }
  ]);

  // 日期快捷选项
  const dateShortcuts = [
    {
      text: '最近一周',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
        return [start, end];
      },
    },
    {
      text: '最近一个月',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
        return [start, end];
      },
    },
    {
      text: '最近三个月',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
        return [start, end];
      },
    }
  ];

  // 获取传感器列表
  const sensorList = ref([]);

  // 从表格数据中提取唯一的传感器ID
  const updateSensorList = () => {
    const uniqueSensors = new Map();
    mockTableData.value.tableData.forEach(item => {
      if (!uniqueSensors.has(item.sensorId)) {
        uniqueSensors.set(item.sensorId, {
          value: item.sensorId
        });
      }
    });
    sensorList.value = Array.from(uniqueSensors.values());
  };

  // 异步搜索建议
  const querySearchAsync = (queryString, cb) => {
    const results = queryString
      ? sensorList.value.filter(sensor =>
        sensor.value.toLowerCase().includes(queryString.toLowerCase())
      )
      : sensorList.value;

    setTimeout(() => {
      cb(results);
    }, 200);
  };

  // 选择建议项
  const handleSelect = (item) => {
    searchParams.sensorId = item.value;
  };

  const handleSearch = () => {
    performFetch();
    ElMessage.success('查询成功！');
  };

  const handleReset = () => {
    searchParams.dateRange = [];
    searchParams.sensorId = '';
    searchParams.alarmLevel = '';
    searchParams.processStatus = '';
    performFetch();
    ElMessage.success('重置成功！');
  };

  const handleSortChange = (column) => {
    performFetch();
  };

  const handleProcess = (row) => {
    ElMessage.success('好的，马上开始干活！');
  };

  const viewDetail = (row) => {
    ElMessage.warning('详细信息见表格！');
  };

  const mockTableData = ref(null);

  const generateMockData = () => {
    if (mockTableData.value) {
      return mockTableData.value;
    }

    const baseTime = new Date().getTime();
    const sensorData = [
      { id: 'P5', location: '主坝上游面板', threshold: 0.3, value: 0.3122 },
      { id: 'PE-1', location: '主坝下游坡面', threshold: 0.2, value: 0.1560 },
      { id: 'P6', location: '坝体中部', threshold: 0.3, value: 0.2507 },
      { id: 'PB-5', location: '坝体底部', threshold: 0.3, value: 0.2525 },
      { id: 'P4', location: '主坝上游面板', threshold: 0.002, value: 0.0012 },
      { id: 'PA-4', location: '坝体中部', threshold: 0.015, value: 0.0109 },
      { id: 'P3', location: '主坝下游坡面', threshold: 0.001, value: 0.0001 },
      { id: 'P7', location: '坝体底部', threshold: 0.001, value: 0.0005 },
      { id: 'PC-7', location: '主坝上游面板', threshold: 0.07, value: 0.0605 },
      { id: 'P2', location: '坝体中部', threshold: 0.001, value: 0.0001 }
    ];

    const data = Array.from({ length: 27 }, (_, index) => {
      const adjustedIndex = index < 5 ? index : (index < 5 ? index : index + 3);
      const sensorInfo = sensorData[adjustedIndex % sensorData.length];
      const threshold = sensorInfo.threshold;
      const baseValue = sensorInfo.value;

      // 使用固定的时间间隔（24小时）和固定的分钟、秒数
      const timestamp = baseTime - ((adjustedIndex * 24 * 3600000) + (30 * 60000) + (30 * 1000));

      const isPredictionOnly = index < 5;

      // 使用固定的预测值和实际值偏移
      const predictedValue = baseValue * (1 + (adjustedIndex % 2 ? 0.25 : -0.15));
      const value = isPredictionOnly ? null : baseValue * (1 + (adjustedIndex % 2 ? 0.2 : -0.1));

      // 根据预测值与阈值的比例确定报警等级
      const ratio = predictedValue / threshold;
      const alarmLevel = ratio > 1.2 || (adjustedIndex % 3 === 0) ? 3 : 2;

      const processStatus = index < 7 ? '0' : (index < 17 ? '2' : '1');
      const processor = processStatus === '1' ? ['张工', '李工', '王工'][index % 3] : '';

      let processComment = '';
      if (processStatus === '1') {
        processComment = [
          '已进行现场检查，渗压计运行正常，为误报警',
          '现场排查发现渗压计数据异常，已进行校准，实际渗压值在安全范围内',
          '检测到局部渗压异常升高，已进行加固处理，持续监测中',
          '渗压计设备故障导致数据异常，已更换设备并重新校准',
          '现场检查无明显渗压异常，可能是由于降雨导致短期波动，已恢复正常'
        ][index % 5];
      } else if (processStatus === '2') {
        processComment = [
          '正在进行现场渗压检查和数据验证',
          '正在分析历史渗压数据，评估变化趋势',
          '等待专家确认渗压异常原因',
          '正在制定渗压控制方案'
        ][index % 4];
      }

      return {
        timestamp,
        sensorId: sensorInfo.id,
        location: sensorInfo.location,
        alarmLevel,
        value: value === null ? null : Number(value.toFixed(4)),
        predictedValue: Number(predictedValue.toFixed(4)),
        threshold: Number(threshold.toFixed(4)),
        processStatus,
        processor,
        processComment
      };
    });

    mockTableData.value = {
      tableData: data,
      totalAlarms: 27,
      accuracy: 92,
      processed: 10,
      processing: 10,
      unprocessed: 7,
      avgResponseTime: '1.5小时'
    };

    return mockTableData.value;
  };

  const performFetch = async () => {
    try {
      const response = await fetchData();
      // 这里假设fetchData返回一个包含数据的对象
      tableData.value = response.tableData;
      statistics.totalAlarms = response.totalAlarms;
      statistics.accuracy = response.accuracy;
      statistics.processed = response.processed;
      statistics.processing = response.processing;
      statistics.unprocessed = response.unprocessed;
      statistics.avgResponseTime = response.avgResponseTime;
      total.value = response.total;
      updateSensorList();
    } catch (error) {
      ElMessage.error(`数据获取失败: ${error.message}`);
    }
  };

  const fetchData = async () => {
    // 使用固定的模拟数据
    const mockData = generateMockData();

    // 根据搜索条件过滤数据
    const filteredData = {
      ...mockData,
      tableData: mockData.tableData.filter(item => {
        if (searchParams.dateRange && searchParams.dateRange.length === 2) {
          const startDate = new Date(searchParams.dateRange[0]).getTime();
          const endDate = new Date(searchParams.dateRange[1]).getTime() + 24 * 3600000 - 1; // 包含结束日期的全天
          if (item.timestamp < startDate || item.timestamp > endDate) {
            return false;
          }
        }

        if (searchParams.sensorId && !item.sensorId.includes(searchParams.sensorId)) {
          return false;
        }

        if (searchParams.alarmLevel && item.alarmLevel.toString() !== searchParams.alarmLevel) {
          return false;
        }

        if (searchParams.processStatus && item.processStatus !== searchParams.processStatus) {
          return false;
        }

        return true;
      })
    };

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(filteredData);
      }, 500);
    });
  };

  const getStatusType = (status) => {
    switch (status) {
      case 2:
        return 'warning';
      case 3:
        return 'danger';
      default:
        return 'info';
    }
  };

  const getAlarmLevelText = (level) => {
    switch (level) {
      case 2:
        return '警告';
      case 3:
        return '危险';
      default:
        return '未知';
    }
  };

  // 导出相关
  const exportDialog = reactive({
    visible: false,
    timeRange: '',
    customTimeRange: [],
    selectedPoints: [],
    format: 'excel',
    alarmLevel: '',
    processStatus: ''
  });

  const exportTimeRanges = [
    {
      text: '最近一周',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(start.getDate() - 7);
        return [start, end];
      }
    },
    {
      text: '最近一个月',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 1);
        return [start, end];
      }
    },
    {
      text: '最近三个月',
      value: () => {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 3);
        return [start, end];
      }
    },
    {
      text: '自定义时间范围',
      value: 'custom'
    }
  ];

  const isExportFormValid = computed(() => {
    if (!exportDialog.timeRange) return false;
    if (exportDialog.timeRange === '自定义时间范围' && (!exportDialog.customTimeRange || exportDialog.customTimeRange.length !== 2)) return false;
    return exportDialog.selectedPoints.length > 0;
  });

  const selectAllPoints = () => {
    exportDialog.selectedPoints = sensorList.value.map(sensor => sensor.value);
  };

  const unselectAllPoints = () => {
    exportDialog.selectedPoints = [];
  };

  const exportData = () => {
    exportDialog.visible = true;
    exportDialog.timeRange = '';
    exportDialog.customTimeRange = [];
    exportDialog.selectedPoints = [];
  };

  const handleExportData = async () => {
    try {
      // 获取当前筛选条件下的数据
      const currentData = generateMockData();
      let exportData = currentData.tableData || [];

      // 根据导出对话框中的条件进行筛选
      if (exportDialog.alarmLevel && exportDialog.alarmLevel !== 'all') {
        exportData = exportData.filter(item => item.alarmLevel.toString() === exportDialog.alarmLevel);
      }

      if (exportDialog.processStatus && exportDialog.processStatus !== 'all') {
        exportData = exportData.filter(item => item.processStatus === exportDialog.processStatus);
      }

      // 检查数据是否为空
      if (!exportData || exportData.length === 0) {
        ElMessage.warning('没有可导出的数据');
        return;
      }

      // 格式化数据用于导出
      const formattedData = exportData.map(item => {
        const date = new Date(item.timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return {
          接警时间: `${year}-${month}-${day}`,
          设计编号: item.sensorId,
          位置: item.location,
          报警等级: getAlarmLevelText(item.alarmLevel),
          当前值: item.value,
          预测值: item.predictedValue,
          阈值: item.threshold,
          处理状态: item.processStatus === '0' ? '未处理' :
            item.processStatus === '1' ? '已处理' :
              item.processStatus === '2' ? '处理中' : '',
          处理人: item.processor || '',
          处理备注: item.processComment || ''
        };
      });

      // 根据选择的格式导出
      switch (exportDialog.format) {
        case 'csv':
          exportToCsv(formattedData);
          break;
        case 'excel':
          await exportToExcel(formattedData);
          break;
        case 'json':
          exportToJson(formattedData);
          break;
        default:
          ElMessage.warning('请选择导出格式');
          return;
      }

      exportDialog.visible = false;
      ElMessage.success('导出成功');
    } catch (error) {
      console.error('Export failed:', error);
      ElMessage.error('导出失败：' + error.message);
    }
  };

  const exportToCsv = (data) => {
    const BOM = '\uFEFF';
    const headers = Object.keys(data[0]);
    const csvContent = BOM + headers.join(',') + '\n' +
      data.map(row =>
        headers.map(header => {
          const cell = row[header] === null || row[header] === undefined ? '' : row[header];
          return `"${cell.toString().replace(/"/g, '""')}"`
        }).join(',')
      ).join('\n');

    downloadFile(csvContent, 'alarm_data.csv', 'text/csv;charset=utf-8');
  };

  const exportToExcel = async (data) => {
    try {
      // 使用 xlsx 库导出 Excel
      const XLSX = await import('xlsx');
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Alarm Data');
      XLSX.writeFile(wb, 'alarm_data.xlsx');
    } catch (error) {
      ElMessage.error('导出Excel失败，请确保已安装xlsx依赖');
      console.error('Export to Excel failed:', error);
    }
  };

  const exportToJson = (data) => {
    const jsonContent = JSON.stringify(data, null, 2);
    downloadFile(jsonContent, 'alarm_data.json', 'application/json');
  };

  // 通用下载文件函数
  const downloadFile = (content, fileName, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSizeChange = (val) => {
    pageSize.value = val;
    currentPage.value = 1;
    performFetch();
  };

  const handleCurrentChange = (val) => {
    currentPage.value = val;
    performFetch();
  };

  onMounted(() => {
    performFetch();
  });
</script>

<style scoped>
  .history-alarm-record {
    padding: 20px;
    background-color: var(--el-bg-color);
    min-height: 100%;
  }

  .statistics-section {
    margin-bottom: 15px;
    padding: 0 10px;
    display: flex;
    justify-content: space-between;
  }

  .statistic-card {
    transition: all 0.3s ease;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
  }

  .statistic-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--el-color-primary), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .statistic-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .statistic-card:hover::before {
    opacity: 1;
  }

  .statistic-item {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    gap: 12px;
    width: 100%;
    height: 100%;
  }

  .statistic-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    font-size: 18px;
    flex-shrink: 0;
    transition: all 0.3s ease;
  }

  .statistic-card:hover .statistic-icon {
    transform: scale(1.1);
  }

  .statistic-info {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .statistic-content {
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }

  .statistic-title {
    font-size: 13px;
    color: var(--el-text-color-regular);
    line-height: 1.2;
    transition: color 0.3s ease;
  }

  .statistic-value {
    font-size: 16px;
    font-weight: bold;
    color: var(--el-text-color-primary);
    line-height: 1.2;
    transition: color 0.3s ease;
  }

  .statistic-card:hover .statistic-value {
    background: linear-gradient(45deg, var(--el-color-primary), var(--el-color-success));
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
  }

  .statistic-icon.total {
    background: linear-gradient(135deg, #e6f2ff 0%, #cce5ff 100%);
    color: #409eff;
  }

  .statistic-icon.success {
    background: linear-gradient(135deg, #e7f6e7 0%, #d0ecd0 100%);
    color: #67c23a;
  }

  .statistic-icon.processing {
    background: linear-gradient(135deg, #e6f2ff 0%, #cce5ff 100%);
    color: #409eff;
  }

  .statistic-icon.warning {
    background: linear-gradient(135deg, #fdf6ec 0%, #faecd8 100%);
    color: #e6a23c;
  }

  .statistic-icon.info {
    background: linear-gradient(135deg, #f4f4f5 0%, #e9e9eb 100%);
    color: #909399;
  }

  .statistic-icon.danger {
    background: linear-gradient(135deg, #fef0f0 0%, #fdd6d6 100%);
    color: #f56c6c;
  }

  :root[class~="dark"] .statistic-card {
    background-color: var(--el-bg-color-overlay);
    border: 1px solid var(--el-border-color-darker);
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  }

  :root[class~="dark"] .statistic-card:hover {
    border-color: var(--el-color-primary);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  }

  :root[class~="dark"] .statistic-icon.total {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.15) 0%, rgba(64, 158, 255, 0.25) 100%);
  }

  :root[class~="dark"] .statistic-icon.success {
    background: linear-gradient(135deg, rgba(103, 194, 58, 0.15) 0%, rgba(103, 194, 58, 0.25) 100%);
  }

  :root[class~="dark"] .statistic-icon.processing {
    background: linear-gradient(135deg, rgba(64, 158, 255, 0.15) 0%, rgba(64, 158, 255, 0.25) 100%);
  }

  :root[class~="dark"] .statistic-icon.warning {
    background: linear-gradient(135deg, rgba(230, 162, 60, 0.15) 0%, rgba(230, 162, 60, 0.25) 100%);
  }

  :root[class~="dark"] .statistic-icon.info {
    background: linear-gradient(135deg, rgba(144, 147, 153, 0.15) 0%, rgba(144, 147, 153, 0.25) 100%);
  }

  :root[class~="dark"] .statistic-icon.danger {
    background: linear-gradient(135deg, rgba(245, 108, 108, 0.15) 0%, rgba(245, 108, 108, 0.25) 100%);
  }

  .search-section {
    margin-bottom: 20px;
  }

  .search-card {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  }

  .button-col {
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
  }

  .table-section {
    margin-bottom: 20px;
  }

  .pagination-row {
    margin-top: 20px;
  }

  .pagination {
    text-align: right;
  }

  :deep(.el-form-item) {
    margin-bottom: 18px;
  }

  :deep(.el-card__body) {
    padding: 20px;
  }

  :deep(.el-table) {
    border-radius: 4px;
  }

  :deep(.el-form-item__label) {
    font-weight: 500;
  }

  .suggestion-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 0;
  }

  .suggestion-item :deep(.el-tag) {
    margin-left: 8px;
    font-size: 12px;
    height: 20px;
    line-height: 18px;
  }

  :root[class~="dark"] .suggestion-item :deep(.el-tag) {
    border-color: var(--el-border-color-light);
  }

  .suggestion-item__type {
    font-size: 12px;
    color: var(--el-text-color-secondary);
    margin-left: 8px;
  }

  :root[class~="dark"] .suggestion-item__type {
    color: var(--el-text-color-regular);
  }

  .point-selection {
    padding: 10px;
    border: 1px solid var(--el-border-color-light);
    border-radius: 4px;
  }

  .point-selection__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }

  .point-selection__content {
    padding: 10px;
    border: 1px solid var(--el-border-color-light);
    border-radius: 4px;
    display: grid
  }

  .point-checkbox {
    /* display: block; */
    margin-bottom: 10px;
  }

  .point-tag {
    margin-left: 8px;
  }
</style>
