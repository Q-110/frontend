<template>
  <div class="history-data-container">
    <el-card>
      <!-- 数据类型标签页 -->
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <!-- 渗透压力数据 -->
        <el-tab-pane label="渗透压力数据" name="osmoticPressure">
          <div class="filter-section">
            <el-col :span="6">
              <template v-if="select === 'name'">
                <el-input v-model.trim="searchKeyword" placeholder="请输入测点" style="width: 66%">
                  <template #append>
                    <el-select v-model="select" style="width: 115px">
                      <el-option label="按测点查询" value="name" />
                      <el-option label="按时间查询" value="time" />
                    </el-select>
                  </template>
                </el-input>
              </template>
              <template v-else>
                <el-date-picker v-model="dateRange" type="daterange" range-separator="至" start-placeholder="开始日期"
                  end-placeholder="结束日期" style="width: 66%" value-format="YYYY-MM-DD">
                </el-date-picker>
                <el-select v-model="select" style="width: 115px">
                  <el-option label="按测点查询" value="name" />
                  <el-option label="按时间查询" value="time" />
                </el-select>
              </template>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleSearch">搜索</el-button>
              <el-button @click="resetSearchParams">重置</el-button>
              <el-button type="success" @click="exportData" :disabled="selectedData.length === 0">导出</el-button>
            </el-col>
          </div>
          <el-table :data="tableData" v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="60" />
            <el-table-column prop="date" label="测值时间" min-width="160" />
            <el-table-column prop="number" label="测点编号" min-width="120" />

            <el-table-column prop="frequency" label="频率(HZ)" min-width="100" />
            <el-table-column prop="resistance" label="电阻值(Ω)" min-width="100" />
            <el-table-column prop="temperature" label="温度(°C)" min-width="100" />
            <el-table-column prop="uwl" label="上游水位(m)" min-width="120" />
            <el-table-column prop="dwl" label="下游水位(m)" min-width="120" />
            <el-table-column prop="state" label="仪器状态" min-width="100">
              <template #default="{ row }">
                <el-tag v-if="row.state === 1" type="success">正常</el-tag>
                <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
                <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="pressure" label="渗透压力(kPa)" min-width="120" />
            <el-table-column label="操作" min-width="120">
              <template #default="">
                <el-button type="primary" size="small" @click="edit()">编辑</el-button>
                <el-popconfirm title="确定删除该条数据吗？" @confirm="handleDelete()">
                  <template #reference>
                    <el-button type="danger" size="small">删除</el-button>
                  </template>
                </el-popconfirm>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 环境数据 -->
        <el-tab-pane label="环境数据" name="environment">
          <div class="filter-section">
            <el-col :span="8">
              <el-radio-group v-model="envDataType" @change="handleEnvDataTypeChange">
                <el-radio-button label="temp">温度</el-radio-button>
                <el-radio-button label="rainfall">降水量</el-radio-button>
                <el-radio-button label="waterLevel">上下游水位</el-radio-button>
              </el-radio-group>
            </el-col>
            <el-col :span="10">
              <el-date-picker v-model="envDateRange" type="daterange" range-separator="至" 
                start-placeholder="开始日期" end-placeholder="结束日期" 
                style="width: 380px" value-format="YYYY-MM-DD">
              </el-date-picker>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleEnvSearch">搜索</el-button>
              <el-button @click="resetEnvSearchParams">重置</el-button>
              <el-button type="success" @click="exportData" :disabled="selectedData.length === 0">导出</el-button>
            </el-col>
          </div>
          <el-table :data="tableData" v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="60" />
            <el-table-column prop="date" label="测值时间" min-width="160" />
            <el-table-column prop="Temp" label="温度(℃)" min-width="100" v-if="envDataType === 'temp'" />
            <el-table-column prop="RF" label="降雨量(m)" min-width="100" v-if="envDataType === 'rainfall'" />
            <el-table-column prop="UWL" label="上游水位(m)" min-width="120" v-if="envDataType === 'waterLevel'" />
            <el-table-column prop="DWL" label="下游水位(m)" min-width="120" v-if="envDataType === 'waterLevel'" />
            <el-table-column label="操作" min-width="120">
              <template #default="">
                <el-button type="primary" size="small" @click="edit()">编辑</el-button>
                <el-popconfirm title="确定删除该条数据吗？" @confirm="handleDelete()">
                  <template #reference>
                    <el-button type="danger" size="small">删除</el-button>
                  </template>
                </el-popconfirm>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 变形数据 -->
        <el-tab-pane label="变形数据" name="deformation">
          <div class="filter-section">
            <el-col :span="6">
              <el-radio-group v-model="deformationType" @change="handleDeformationTypeChange">
                <el-radio-button label="uni">单向测缝计</el-radio-button>
                <el-radio-button label="bi">双向测缝计</el-radio-button>
                <el-radio-button label="tri">三向测缝计</el-radio-button>
              </el-radio-group>
            </el-col>
            <el-col :span="12">
              <template v-if="deformSelect === 'name'">
                <el-input v-model.trim="deformSearchKeyword" placeholder="请输入测点" style="width: 66%">
                  <template #append>
                    <el-select v-model="deformSelect" style="width: 115px">
                      <el-option label="按测点查询" value="name" />
                      <el-option label="按时间查询" value="time" />
                    </el-select>
                  </template>
                </el-input>
              </template>
              <template v-else>
                <el-date-picker v-model="deformDateRange" type="daterange" range-separator="至" 
                  start-placeholder="开始日期" end-placeholder="结束日期" 
                  style="width: 66%" value-format="YYYY-MM-DD">
                </el-date-picker>
                <el-select v-model="deformSelect" style="width: 115px">
                  <el-option label="按测点查询" value="name" />
                  <el-option label="按时间查询" value="time" />
                </el-select>
              </template>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleDeformSearch">搜索</el-button>
              <el-button @click="resetDeformSearchParams">重置</el-button>
              <el-button type="success" @click="exportData" :disabled="selectedData.length === 0">导出</el-button>
            </el-col>
          </div>
          <el-table :data="tableData" v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="60" />
            <el-table-column prop="date" label="测值时间" min-width="160" />
            <el-table-column prop="number" label="设计编号" min-width="120" />
            <template v-if="deformationType === 'uni'">
              <el-table-column prop="value" label="开合度(mm)" min-width="120" />
            </template>
            <template v-else-if="deformationType === 'bi'">
              <el-table-column prop="xvalue" label="X方向位移(mm)" min-width="120" />
              <el-table-column prop="zvalue" label="Y方向位移(mm)" min-width="120" />
            </template>
            <template v-else-if="deformationType === 'tri'">
              <el-table-column prop="xvalue" label="X方向位移(mm)" min-width="120" />
              <el-table-column prop="yvalue" label="Y方向位移(mm)" min-width="120" />
              <el-table-column prop="zvalue" label="Z方向位移(mm)" min-width="120" />
            </template>
            <el-table-column prop="state" label="仪器状态" min-width="100">
              <template #default="{ row }">
                <el-tag v-if="row.state === 1" type="success">正常</el-tag>
                <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
                <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" min-width="120">
              <template #default="">
                <el-button type="primary" size="small" @click="edit()">编辑</el-button>
                <el-popconfirm title="确定删除该条数据吗？" @confirm="handleDelete()">
                  <template #reference>
                    <el-button type="danger" size="small">删除</el-button>
                  </template>
                </el-popconfirm>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 应力应变数据 -->
        <el-tab-pane label="应力应变数据" name="stressStrain">
          <div class="filter-section">
            <el-col :span="6">
              <el-radio-group v-model="stressStrainType" @change="handleStressStrainTypeChange">
                <el-radio-button label="rgstress">主坝钢筋计</el-radio-button>
                <el-radio-button label="sgstrain">主坝应变计</el-radio-button>
                <el-radio-button label="sfgstress">主坝无应力计</el-radio-button>
              </el-radio-group>
            </el-col>
            <el-col :span="12">
              <template v-if="stressSelect === 'name'">
                <el-input v-model.trim="stressSearchKeyword" placeholder="请输入测点" style="width: 66%">
                  <template #append>
                    <el-select v-model="stressSelect" style="width: 115px">
                      <el-option label="按测点查询" value="name" />
                      <el-option label="按时间查询" value="time" />
                    </el-select>
                  </template>
                </el-input>
              </template>
              <template v-else>
                <el-date-picker v-model="stressDateRange" type="daterange" range-separator="至" 
                  start-placeholder="开始日期" end-placeholder="结束日期" 
                  style="width: 66%" value-format="YYYY-MM-DD">
                </el-date-picker>
                <el-select v-model="stressSelect" style="width: 115px">
                  <el-option label="按测点查询" value="name" />
                  <el-option label="按时间查询" value="time" />
                </el-select>
              </template>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="handleStressSearch">搜索</el-button>
              <el-button @click="resetStressSearchParams">重置</el-button>
              <el-button type="success" @click="exportData" :disabled="selectedData.length === 0">导出</el-button>
            </el-col>
          </div>
          <el-table :data="tableData" v-loading="loading" style="width: 100%" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" />
            <el-table-column type="index" label="序号" min-width="60" />
            <el-table-column prop="date" label="测值时间" min-width="160" />
            <el-table-column prop="point" label="测点" min-width="120" />
            <el-table-column prop="temp" label="温度(℃)" min-width="100" />
            <template v-if="stressStrainType === 'rgstress'">
              <el-table-column prop="RGstress" label="应力(MPa)" min-width="120" />
            </template>
            <template v-else-if="stressStrainType === 'sgstrain'">
              <el-table-column prop="SGstrain" label="应变(με)" min-width="120" />
            </template>
            <template v-else-if="stressStrainType === 'sfgstress'">
              <el-table-column prop="SFGstress" label="应变(με)" min-width="120" />
            </template>
            <el-table-column prop="state" label="仪器状态" min-width="100">
              <template #default="{ row }">
                <el-tag v-if="row.state === 1" type="success">正常</el-tag>
                <el-tag v-else-if="row.state === 2" type="warning">异常</el-tag>
                <el-tag v-else-if="row.state === 3" type="danger">故障</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" min-width="120">
              <template #default="">
                <el-button type="primary" size="small" @click="edit()">编辑</el-button>
                <el-popconfirm title="确定删除该条数据吗？" @confirm="handleDelete()">
                  <template #reference>
                    <el-button type="danger" size="small">删除</el-button>
                  </template>
                </el-popconfirm>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
          :page-sizes="[10, 20, 50, 100]" layout="total, sizes, prev, pager, next, jumper" :total="pageInfo.total"
          @size-change="handleSizeChange" @current-change="handleCurrentChange" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive, watch, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import * as XLSX from 'xlsx'
  import { saveAs } from 'file-saver'

  interface HistoryDataItem {
    id?: string
    date: string
    [key: string]: any
  }

  // 状态管理
  const activeTab = ref('osmoticPressure')
  const envDataType = ref('temp')
  const deformationType = ref('uni')
  const stressStrainType = ref('rgstress')
  const tableData = ref<HistoryDataItem[]>([])
  const loading = ref(false)
  const dateRange = ref([])
  const searchKeyword = ref('')
  const searchParams = reactive({
    date: '',
    dateRange: [],
    number: '',
    state: 0,
    point: ''
  })
  const pageInfo = reactive({
    page: 1,
    pageSize: 20,
    total: 0
  })
  const select = ref('name')
  const envDateRange = ref<string[]>([])
  const deformSelect = ref('name')
  const deformSearchKeyword = ref('')
  const deformDateRange = ref<string[]>([])
  const stressSelect = ref('name')
  const stressSearchKeyword = ref('')
  const stressDateRange = ref<string[]>([])
  const selectedData = ref<any[]>([])

  // 监听数据类型变化
  watch([activeTab, envDataType, deformationType, stressStrainType], () => {
    fetchData()
  })

  // 事件处理函数
  const handleTabClick = () => {
    resetSearchParams()
    fetchData()
  }

  const handleEnvDataTypeChange = () => {
    resetSearchParams()
    fetchData()
  }

  const handleDeformationTypeChange = () => {
    resetSearchParams()
    fetchData()
  }

  const handleStressStrainTypeChange = () => {
    resetSearchParams()
    fetchData()
  }

  const handleSearch = () => {
    if (select.value === 'name') {
      searchParams.number = searchKeyword.value
      searchParams.dateRange = []
    } else {
      searchParams.number = ''
      searchParams.dateRange = dateRange.value
    }
    fetchData()
    ElMessage.success('搜索成功!')
  };

  const handleSizeChange = (size: number) => {
    pageInfo.pageSize = size
    fetchData()
  }

  const handleCurrentChange = (page: number) => {
    pageInfo.page = page
    fetchData()
  }

  const edit = () => {
    console.log('编辑数据:')
  }

  const handleDelete = async () => {
    try {
      ElMessage.success('删除成功')
      fetchData()
    } catch (error) {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }

  // 重置搜索参数
  const resetSearchParams = () => {
    searchKeyword.value = ''
    dateRange.value = []
    select.value = 'name'
    searchParams.number = ''
    searchParams.dateRange = []
    fetchData()
  };

  // 环境数据搜索处理函数
  const handleEnvSearch = () => {
    // searchParams.dateRange = envDateRange.value
    // fetchData()
  }

  // 重置环境数据搜索参数
  const resetEnvSearchParams = () => {
    envDateRange.value = []
    searchParams.dateRange = []
    fetchData()
  }

  // 变形数据搜索处理函数
  const handleDeformSearch = () => {
    // if (deformSelect.value === 'name') {
    //   searchParams.number = deformSearchKeyword.value
    //   searchParams.dateRange = []
    // } else {
    //   searchParams.number = ''
    //   searchParams.dateRange = deformDateRange.value
    // }
    fetchData()
  }

  // 重置变形数据搜索参数
  const resetDeformSearchParams = () => {
    deformSearchKeyword.value = ''
    deformDateRange.value = []
    deformSelect.value = 'name'
    searchParams.number = ''
    searchParams.dateRange = []
    fetchData()
  }

  // 应力应变数据搜索处理函数
  const handleStressSearch = () => {
    // if (stressSelect.value === 'name') {
    //   searchParams.number = stressSearchKeyword.value
    //   searchParams.dateRange = []
    // } else {
    //   searchParams.number = ''
    //   searchParams.dateRange = stressDateRange.value
    // }
    fetchData()
  }

  // 重置应力应变数据搜索参数
  const resetStressSearchParams = () => {
    stressSearchKeyword.value = ''
    stressDateRange.value = []
    stressSelect.value = 'name'
    searchParams.number = ''
    searchParams.dateRange = []
    fetchData()
  }

  // 获取数据
  const fetchData = async () => {
    loading.value = true
    tableData.value = []

    try {
      let res
      let apiEndpoint = ''
      let requestBody = {}

      switch (activeTab.value) {
        case 'osmoticPressure':
          apiEndpoint = 'http://127.0.0.1:8080/api/osList'
          requestBody = {
            page: pageInfo.page,
            pageSize: pageInfo.pageSize,
            date: searchParams.date
          }
          break
        case 'environment':
          apiEndpoint = `http://127.0.0.1:8080/api/environment`
          requestBody = {
            page: pageInfo.page,
            pageSize: pageInfo.pageSize,
            date: searchParams.date
          }
          break
        case 'deformation':
          apiEndpoint = `http://127.0.0.1:8080/api/deformation/${deformationType.value}`
          requestBody = {
            number: searchParams.number,
            state: searchParams.state || undefined,
            page: pageInfo.page,
            pageSize: pageInfo.pageSize
          }
          break
        case 'stressStrain':
          apiEndpoint = `http://127.0.0.1:8080/api/${stressStrainType.value}`
          requestBody = {
            point: searchParams.point,
            page: pageInfo.page,
            pageSize: pageInfo.pageSize
          }
          break
      }

      if (apiEndpoint) {
        try {
          res = await fetch(apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
          })
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`)
          }
          const data = await res.json()
          if (data.code === 200) {
            tableData.value = data.data.list
            pageInfo.total = data.data.total
          } else {
            ElMessage.error(data.message || '获取数据失败')
          }
        } catch (error) {
          console.error('API 请求错误:', error)
          ElMessage.error('获取数据失败')
        }
      }
    } catch (error) {
      console.error('获取数据时发生错误:', error)
      ElMessage.error('获取数据时发生错误')
    } finally {
      loading.value = false
    }
  }

  // 在组件挂载时加载数据
  onMounted(() => {
    fetchData()
  })

  // 选择相关函数
  const handleSelectionChange = (val: any[]) => {
    selectedData.value = val
  }

  // 导出数据
  const exportData = () => {
    if (selectedData.value.length === 0) {
      ElMessage.warning('请先选择要导出的数据')
      return
    }

    // 根据不同的标签页处理数据
    let exportFileName = '历史数据'
    let dataToExport = selectedData.value.map(item => {
      let processedItem: any = {}
      
      switch (activeTab.value) {
        case 'osmoticPressure':
          exportFileName = '渗透压力数据'
          processedItem = {
            '测值时间': item.date,
            '测点编号': item.number,
            '频率(HZ)': item.frequency,
            '电阻值(Ω)': item.resistance,
            '温度(°C)': item.temperature,
            '上游水位(m)': item.uwl,
            '下游水位(m)': item.dwl,
            '仪器状态': item.state === 1 ? '正常' : item.state === 2 ? '异常' : '故障',
            '渗透压力(kPa)': item.pressure
          }
          break
        case 'environment':
          exportFileName = '环境数据'
          if (envDataType.value === 'temp') {
            processedItem = {
              '测值时间': item.date,
              '温度(℃)': item.Temp
            }
          } else if (envDataType.value === 'rainfall') {
            processedItem = {
              '测值时间': item.date,
              '降雨量(m)': item.RF
            }
          } else {
            processedItem = {
              '测值时间': item.date,
              '上游水位(m)': item.UWL,
              '下游水位(m)': item.DWL
            }
          }
          break
        case 'deformation':
          exportFileName = '变形数据'
          processedItem = {
            '测值时间': item.date,
            '设计编号': item.number,
            '仪器状态': item.state === 1 ? '正常' : item.state === 2 ? '异常' : '故障'
          }
          if (deformationType.value === 'uni') {
            processedItem['开合度(mm)'] = item.value
          } else if (deformationType.value === 'bi') {
            processedItem['X方向位移(mm)'] = item.xvalue
            processedItem['Y方向位移(mm)'] = item.zvalue
          } else {
            processedItem['X方向位移(mm)'] = item.xvalue
            processedItem['Y方向位移(mm)'] = item.yvalue
            processedItem['Z方向位移(mm)'] = item.zvalue
          }
          break
        case 'stressStrain':
          exportFileName = '应力应变数据'
          processedItem = {
            '测值时间': item.date,
            '测点': item.point,
            '设计编号': item.number,
            '仪器状态': item.state === 1 ? '正常' : item.state === 2 ? '异常' : '故障'
          }
          if (stressStrainType.value === 'rgstress') {
            processedItem['应力(MPa)'] = item.RGstress
          } else if (stressStrainType.value === 'sgstrain') {
            processedItem['应变(με)'] = item.SGstrain
          } else {
            processedItem['应变(με)'] = item.SFGstress
          }
          break
      }
      return processedItem
    })

    // 创建工作簿和工作表
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(dataToExport)
    XLSX.utils.book_append_sheet(wb, ws, exportFileName)

    // 生成Excel文件并下载
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
    const blob = new Blob([wbout], { type: 'application/octet-stream' })
    saveAs(blob, `${exportFileName}_${new Date().toLocaleDateString()}.xlsx`)

    ElMessage.success('导出成功')
  }
</script>

<style scoped>
  .history-data-container {
    padding: 0px;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .filter-section {
    margin-bottom: 20px;
    display: flex;
    gap: 10px;
  }

  .sub-tabs {
    margin-bottom: 20px;
  }

  .pagination-container {
    margin-top: 20px;
    text-align: right;
  }

  .el-table {
    margin-top: 20px;
  }

  .mt {
    margin-top: 20px;
  }

  .mb {
    margin-bottom: 20px;
  }

  .fr {
    float: right;
  }
</style>
