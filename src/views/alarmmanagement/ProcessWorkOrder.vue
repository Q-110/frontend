<template>
  <div class="work-order-page">
    <!-- 工单列表视图 -->
    <el-card class="list-card">
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="待处理" name="pending">
          <el-table :data="filteredList" stripe style="width: 100%">
            <el-table-column prop="id" label="工单编号" width="150" />
            <el-table-column prop="alarm" label="关联报警" />
            <el-table-column prop="assignee" label="负责人" width="120" />
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column prop="updateTime" label="状态更新时间" width="180" />
            <el-table-column prop="priority" label="优先级" width="100">
              <template #default="scope">
                <el-tag :type="getPriorityType(scope.row.priority)">
                  {{ scope.row.priority }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="alarmLevel" label="报警级别" width="100">
              <template #default="scope">
                <el-tag :type="getAlarmLevelType(scope.row.alarmLevel)">
                  {{ scope.row.alarmLevel }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="工单描述" min-width="200" />
            <el-table-column prop="progress" label="处理进度" width="120" />
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showDetail(scope.row)">查看详情</el-button>
                <el-button type="warning" size="small" @click="editWorkOrder(scope.row)">编辑</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination style="margin-top: 20px;" layout="prev, pager, next" :total="total"
            v-model:current-page="currentPage" @current-change="handlePageChange" />
        </el-tab-pane>
        <el-tab-pane label="处理中" name="processing">
          <el-table :data="filteredList" stripe style="width: 100%">
            <el-table-column prop="id" label="工单编号" width="150" />
            <el-table-column prop="alarm" label="关联报警" />
            <el-table-column prop="assignee" label="负责人" width="120" />
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column prop="updateTime" label="状态更新时间" width="180" />
            <el-table-column prop="priority" label="优先级" width="100">
              <template #default="scope">
                <el-tag :type="getPriorityType(scope.row.priority)">
                  {{ scope.row.priority }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="alarmLevel" label="报警级别" width="100">
              <template #default="scope">
                <el-tag :type="getAlarmLevelType(scope.row.alarmLevel)">
                  {{ scope.row.alarmLevel }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="工单描述" min-width="200" />
            <el-table-column prop="progress" label="处理进度" width="120" />
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showDetail(scope.row)">查看详情</el-button>
                <el-button type="warning" size="small" @click="editWorkOrder(scope.row)">编辑</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination style="margin-top: 20px;" layout="prev, pager, next" :total="total"
            v-model:current-page="currentPage" @current-change="handlePageChange" />
        </el-tab-pane>
        <el-tab-pane label="已完成" name="completed">
          <el-table :data="filteredList" stripe style="width: 100%">
            <el-table-column prop="id" label="工单编号" width="150" />
            <el-table-column prop="alarm" label="关联报警" />
            <el-table-column prop="assignee" label="负责人" width="120" />
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column prop="updateTime" label="状态更新时间" width="180" />
            <el-table-column prop="priority" label="优先级" width="100">
              <template #default="scope">
                <el-tag :type="getPriorityType(scope.row.priority)">
                  {{ scope.row.priority }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="alarmLevel" label="报警级别" width="100">
              <template #default="scope">
                <el-tag :type="getAlarmLevelType(scope.row.alarmLevel)">
                  {{ scope.row.alarmLevel }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="工单描述" min-width="200" />
            <el-table-column prop="progress" label="处理进度" width="120" />
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showDetail(scope.row)">查看详情</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination style="margin-top: 20px;" layout="prev, pager, next" :total="total"
            v-model:current-page="currentPage" @current-change="handlePageChange" />
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 工单详情视图 -->
    <el-dialog title="工单详情" v-model="detailVisible" width="70%">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card shadow="hover">
            <h3>基本信息</h3>
            <p>工单编号: {{ selectedWorkOrder.id }}</p>
            <p>关联报警: {{ selectedWorkOrder.alarm }}</p>
            <p>负责人: {{ selectedWorkOrder.assignee }}</p>
            <p>创建时间: {{ selectedWorkOrder.createTime }}</p>
            <p>状态更新时间: {{ selectedWorkOrder.updateTime }}</p>
            <p>优先级: {{ selectedWorkOrder.priority }}</p>
            <p>报警级别: {{ selectedWorkOrder.alarmLevel }}</p>
            <p>工单描述: {{ selectedWorkOrder.description }}</p>
            <p>处理进度: {{ selectedWorkOrder.progress }}</p>
          </el-card>
          <el-card shadow="hover" style="margin-top: 20px;">
            <h3>处置步骤记录</h3>
            <el-timeline>
              <el-timeline-item v-for="step in steps" :key="step.id" :timestamp="step.time" placement="top">
                {{ step.operator }} - {{ step.remark }}
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card shadow="hover">
            <h3>附件上传</h3>
            <el-upload action="/api/upload" multiple :file-list="fileList" list-type="picture-card"
              :on-preview="handlePreview">
              <el-button type="primary">点击上传</el-button>
            </el-upload>
          </el-card>
          <el-card shadow="hover" style="margin-top: 20px;">
            <h3>传感器历史趋势</h3>
            <div ref="chart" style="width: 100%; height: 300px;"></div>
          </el-card>
        </el-col>
      </el-row>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
  import * as echarts from 'echarts';

  export default {
    data() {
      return {
        activeTab: 'pending',
        workOrders: [
          // 待处理（20条）
          { id: 'WO001', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'pending', updateTime: '2025-02-22 10:00', createTime: '2025-02-20 10:00', alarmLevel: '严重', description: '压力传感器读数持续超标，需紧急处理。', progress: '未开始' },
          { id: 'WO002', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'pending', updateTime: '2025-02-22 11:00', createTime: '2025-02-20 11:00', alarmLevel: '一般', description: '检测到渗漏信号，需检查管道。', progress: '未开始' },
          { id: 'WO003', alarm: '温度异常', assignee: '王五', priority: '中', status: 'pending', updateTime: '2025-02-22 09:30', createTime: '2025-02-20 09:30', alarmLevel: '轻微', description: '温度略高于正常值，需观察。', progress: '未开始' },
          { id: 'WO004', alarm: '流量不足', assignee: '赵六', priority: '紧急', status: 'pending', updateTime: '2025-02-22 08:00', createTime: '2025-02-20 08:00', alarmLevel: '严重', description: '流量骤降，可能存在堵塞。', progress: '未开始' },
          { id: 'WO005', alarm: '电压不稳', assignee: '孙七', priority: '高', status: 'pending', updateTime: '2025-02-22 07:00', createTime: '2025-02-20 07:00', alarmLevel: '一般', description: '电压波动超出范围。', progress: '未开始' },
          { id: 'WO006', alarm: '水位异常', assignee: '周八', priority: '中', status: 'pending', updateTime: '2025-02-22 06:00', createTime: '2025-02-20 06:00', alarmLevel: '轻微', description: '水位略有下降，需确认。', progress: '未开始' },
          { id: 'WO007', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'pending', updateTime: '2025-02-22 05:00', createTime: '2025-02-20 05:00', alarmLevel: '严重', description: '压力超标严重，需立即处理。', progress: '未开始' },
          { id: 'WO008', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'pending', updateTime: '2025-02-22 04:00', createTime: '2025-02-20 04:00', alarmLevel: '一般', description: '渗漏信号持续存在。', progress: '未开始' },
          { id: 'WO009', alarm: '温度异常', assignee: '王五', priority: '中', status: 'pending', updateTime: '2025-02-22 03:00', createTime: '2025-02-20 03:00', alarmLevel: '轻微', description: '温度异常波动。', progress: '未开始' },
          { id: 'WO010', alarm: '流量不足', assignee: '赵六', priority: '紧急', status: 'pending', updateTime: '2025-02-22 02:00', createTime: '2025-02-20 02:00', alarmLevel: '严重', description: '流量显著下降。', progress: '未开始' },
          { id: 'WO011', alarm: '电压不稳', assignee: '孙七', priority: '高', status: 'pending', updateTime: '2025-02-22 01:00', createTime: '2025-02-20 01:00', alarmLevel: '一般', description: '电压不稳定，需检查电源。', progress: '未开始' },
          { id: 'WO012', alarm: '水位异常', assignee: '周八', priority: '中', status: 'pending', updateTime: '2025-02-22 00:00', createTime: '2025-02-20 00:00', alarmLevel: '轻微', description: '水位异常偏低。', progress: '未开始' },
          { id: 'WO013', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'pending', updateTime: '2025-02-21 23:00', createTime: '2025-02-19 23:00', alarmLevel: '严重', description: '压力异常高，需紧急处理。', progress: '未开始' },
          { id: 'WO014', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'pending', updateTime: '2025-02-21 22:00', createTime: '2025-02-19 22:00', alarmLevel: '一般', description: '渗漏信号反复出现。', progress: '未开始' },
          { id: 'WO015', alarm: '温度异常', assignee: '王五', priority: '中', status: 'pending', updateTime: '2025-02-21 21:00', createTime: '2025-02-19 21:00', alarmLevel: '轻微', description: '温度略有异常。', progress: '未开始' },
          { id: 'WO016', alarm: '流量不足', assignee: '赵六', priority: '紧急', status: 'pending', updateTime: '2025-02-21 20:00', createTime: '2025-02-19 20:00', alarmLevel: '严重', description: '流量严重不足。', progress: '未开始' },
          { id: 'WO017', alarm: '电压不稳', assignee: '孙七', priority: '高', status: 'pending', updateTime: '2025-02-21 19:00', createTime: '2025-02-19 19:00', alarmLevel: '一般', description: '电压波动频繁。', progress: '未开始' },
          { id: 'WO018', alarm: '水位异常', assignee: '周八', priority: '中', status: 'pending', updateTime: '2025-02-21 18:00', createTime: '2025-02-19 18:00', alarmLevel: '轻微', description: '水位下降趋势明显。', progress: '未开始' },
          { id: 'WO019', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'pending', updateTime: '2025-02-21 17:00', createTime: '2025-02-19 17:00', alarmLevel: '严重', description: '压力超标，需立即处理。', progress: '未开始' },
          { id: 'WO020', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'pending', updateTime: '2025-02-21 16:00', createTime: '2025-02-19 16:00', alarmLevel: '一般', description: '渗漏问题待确认。', progress: '未开始' },

          // 处理中（30条，部分数据省略）
          { id: 'WO021', alarm: '温度异常', assignee: '王五', priority: '中', status: 'processing', updateTime: '2025-02-22 09:30', createTime: '2025-02-20 09:30', alarmLevel: '轻微', description: '温度异常，正在排查。', progress: '进行中' },
          { id: 'WO022', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'processing', updateTime: '2025-02-22 08:00', createTime: '2025-02-20 08:00', alarmLevel: '严重', description: '压力超标处理中。', progress: '进行中' },
          { id: 'WO023', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'processing', updateTime: '2025-02-22 07:00', createTime: '2025-02-20 07:00', alarmLevel: '一般', description: '渗漏检查进行中。', progress: '进行中' },

          // 已完成（10条）
          { id: 'WO051', alarm: '流量不足', assignee: '赵六', priority: '紧急', status: 'completed', updateTime: '2025-02-22 08:00', createTime: '2025-02-20 08:00', alarmLevel: '严重', description: '流量不足，已修复。', progress: '已完成' },
          { id: 'WO052', alarm: '电压不稳', assignee: '孙七', priority: '高', status: 'completed', updateTime: '2025-02-22 07:00', createTime: '2025-02-20 07:00', alarmLevel: '一般', description: '电压问题已解决。', progress: '已完成' },
          { id: 'WO053', alarm: '水位异常', assignee: '周八', priority: '中', status: 'completed', updateTime: '2025-02-22 06:00', createTime: '2025-02-20 06:00', alarmLevel: '轻微', description: '水位恢复正常。', progress: '已完成' },
          { id: 'WO054', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'completed', updateTime: '2025-02-22 05:00', createTime: '2025-02-20 05:00', alarmLevel: '严重', description: '压力超标已处理。', progress: '已完成' },
          { id: 'WO055', alarm: '渗漏异常', assignee: '李四', priority: '高', status: 'completed', updateTime: '2025-02-22 04:00', createTime: '2025-02-20 04:00', alarmLevel: '一般', description: '渗漏问题已修复。', progress: '已完成' },
          { id: 'WO056', alarm: '温度异常', assignee: '王五', priority: '中', status: 'completed', updateTime: '2025-02-22 03:00', createTime: '2025-02-20 03:00', alarmLevel: '轻微', description: '温度异常已纠正。', progress: '已完成' },
          { id: 'WO057', alarm: '流量不足', assignee: '赵六', priority: '紧急', status: 'completed', updateTime: '2025-02-22 02:00', createTime: '2025-02-20 02:00', alarmLevel: '严重', description: '流量恢复正常。', progress: '已完成' },
          { id: 'WO058', alarm: '电压不稳', assignee: '孙七', priority: '高', status: 'completed', updateTime: '2025-02-22 01:00', createTime: '2025-02-20 01:00', alarmLevel: '一般', description: '电压稳定。', progress: '已完成' },
          { id: 'WO059', alarm: '水位异常', assignee: '周八', priority: '中', status: 'completed', updateTime: '2025-02-22 00:00', createTime: '2025-02-20 00:00', alarmLevel: '轻微', description: '水位问题已解决。', progress: '已完成' },
          { id: 'WO060', alarm: '压力超标', assignee: '张三', priority: '紧急', status: 'completed', updateTime: '2025-02-21 23:00', createTime: '2025-02-19 23:00', alarmLevel: '严重', description: '压力恢复正常。', progress: '已完成' }
        ],
        currentPage: 1,
        pageSize: 20,
        total: 0,
        detailVisible: false,
        selectedWorkOrder: {},
        steps: [
          { id: 1, time: '2025-02-22 09:00', operator: '张三', remark: '现场检查完成' },
          { id: 2, time: '2025-02-22 10:00', operator: '李四', remark: '更换传感器' }
        ],
        fileList: []
      };
    },
    computed: {
      filteredList() {
        const list = this.workOrders.filter(order => order.status === this.activeTab);
        this.total = list.length;
        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        return list.slice(start, end);
      }
    },
    watch: {
      detailVisible(newVal) {
        if (newVal) {
          this.$nextTick(() => {
            this.initChart();
          });
        }
      }
    },
    methods: {
      handleTabClick(tab) {
        this.currentPage = 1; // 切换标签时重置分页
      },
      handlePageChange(page) {
        this.currentPage = page;
      },
      showDetail(row) {
        this.selectedWorkOrder = row;
        this.detailVisible = true;
      },
      editWorkOrder(row) {
        this.$message.info(`编辑工单: ${row.id}`);
      },
      getPriorityType(priority) {
        switch (priority) {
          case '紧急': return 'danger';
          case '高': return 'warning';
          case '中': return 'info';
          default: return '';
        }
      },
      getAlarmLevelType(level) {
        switch (level) {
          case '严重': return 'danger';
          case '一般': return 'warning';
          case '轻微': return 'info';
          default: return '';
        }
      },
      initChart() {
        const chart = echarts.init(this.$refs.chart);
        chart.setOption({
          title: { text: '传感器历史趋势' },
          xAxis: { type: 'time' },
          yAxis: { type: 'value' },
          series: [{
            data: [
              ['2025-02-20', 0.0018],
              ['2025-02-21', 0.0020],
              ['2025-02-23', 0.0023]
              ['2025-02-24', 0.0021]
            ],
            type: 'line',
            smooth: true
          }]
        });
      },
      handlePreview(file) {
        this.$message.success(`预览文件: ${file.name}`);
      }
    }
  };
</script>

<style scoped>
  .work-order-page {
    height: 100%;
    padding: 20px;
  }

  .list-card {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
  }

  .el-card {
    margin-bottom: 20px;
    border-radius: 8px;
  }

  h3 {
    color: #409EFF;
    margin-bottom: 15px;
    font-size: 18px;
  }

  .el-table {
    border-radius: 4px;
    overflow: hidden;
  }

  .el-button {
    transition: all 0.3s;
  }

  .el-button:hover {
    transform: translateY(-2px);
  }

  .el-timeline-item {
    padding-bottom: 10px;
  }

  .el-upload {
    text-align: left;
  }
</style>