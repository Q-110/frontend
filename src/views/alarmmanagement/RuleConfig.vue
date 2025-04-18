<template>
  <div class="rule-config-container">
    <el-row :gutter="20" class="main-row">
      <!-- 左侧规则分类 -->
      <el-col :span="8">
        <el-card class="tree-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <h1>规则分类</h1>
            </div>
          </template>
          <div class="tree-content">
            <div v-for="(category, index) in treeData" :key="index" class="category-group">
              <div class="category-title" @click="toggleCategory(index)">
                <el-icon :class="{ 'rotate-icon': expandedCategories[index] }">
                  <ArrowRight />
                </el-icon>
                <span>{{ category.label }}</span>
              </div>
              <div v-show="expandedCategories[index]" class="location-list">
                <div v-for="(location, locIndex) in category.children" :key="locIndex" class="location-item"
                  :class="{ 'active': selectedLocation === location.label }" @click="selectLocation(location)">
                  <div class="location-info">
                    <span class="location-name">{{ location.label }}</span>
                    <span class="rule-status"
                      :class="getStatusClass(location.rules?.length > 0 ? location.rules[0].status : '未配置')">
                      {{ location.rules?.length > 0 ? location.rules[0].status : '未配置' }}
                    </span>
                  </div>
                  <el-tag v-if="location.rules?.length > 0" size="small" class="rule-tag">
                    {{ location.name }}
                  </el-tag>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 中间当前规则 -->
      <el-col :span="8">
        <el-card class="current-rule-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <h1>当前规则</h1>
            </div>
          </template>
          <div class="current-rule-content">
            <div v-if="currentRules.length > 0" class="rule-details">
              <div class="rule-list">
                <div v-for="(rule, index) in currentRules" :key="index" class="rule-item"
                  :class="{ 'active': selectedRuleIndex === index }" @click="selectRule(index)">
                  <div class="rule-header">
                    <h2>{{ rule.name || '未命名规则' }}</h2>
                    <el-tag :type="rule.status === '启用' ? 'success' : 'danger'" effect="dark">
                      {{ rule.status }}
                    </el-tag>
                  </div>
                  <el-descriptions :column="1" size="small" border>
                    <el-descriptions-item label="阈值类型">
                      {{ rule.thresholdType === 'static' ? '静态阈值' : '动态阈值' }}
                    </el-descriptions-item>
                    <el-descriptions-item v-if="rule.thresholdType === 'static'" label="阈值">
                      {{ rule.staticThreshold }} kPa
                    </el-descriptions-item>
                    <el-descriptions-item v-if="rule.thresholdType === 'dynamic'" label="百分位">
                      {{ rule.percentile }}
                    </el-descriptions-item>
                    <el-descriptions-item v-if="rule.thresholdType === 'dynamic'" label="时间范围">
                      {{ rule.timeRange === '7d' ? '过去7天' : '过去30天' }}
                    </el-descriptions-item>
                    <el-descriptions-item label="连续超限">
                      {{ rule.continuousCheck ? `${rule.continuousTimes} 次` : '未启用' }}
                    </el-descriptions-item>
                    <el-descriptions-item label="相邻差异">
                      {{ rule.adjacentCheck ? `${rule.adjacentDiff} kPa` : '未启用' }}
                    </el-descriptions-item>
                    <el-descriptions-item label="触发条件">
                      {{ rule.triggerDescription || '无描述' }}
                    </el-descriptions-item>
                    <el-descriptions-item label="创建时间">
                      {{ rule.createdAt || '未知' }}
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </div>
            </div>
            <div v-else class="no-rule">
              <el-empty description="未配置规则" :image-size="120" />
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧规则编辑区 -->
      <el-col :span="8">
        <el-card class="editor-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <h1>规则编辑</h1>
            </div>
          </template>
          <div class="editor-content">
            <el-form :model="ruleForm" ref="ruleFormRef" label-width="120px" class="rule-form">
              <el-form-item label="规则名称" prop="name" :rules="[{ required: true, message: '请输入规则名称' }]">
                <el-input v-model="ruleForm.name" placeholder="如：高渗透压力告警" />
              </el-form-item>

              <el-form-item label="状态" prop="status">
                <el-select v-model="ruleForm.status">
                  <el-option label="启用" value="启用" />
                  <el-option label="禁用" value="禁用" />
                </el-select>
              </el-form-item>

              <el-form-item label="阈值类型" prop="thresholdType">
                <el-select v-model="ruleForm.thresholdType" @change="toggleThresholdInput">
                  <el-option label="静态阈值" value="static" />
                  <el-option label="动态阈值（历史百分位）" value="dynamic" />
                </el-select>
              </el-form-item>

              <el-form-item label="静态阈值" v-if="ruleForm.thresholdType === 'static'" prop="staticThreshold">
                <el-input-number v-model="ruleForm.staticThreshold" :min="0" :step="0.1" placeholder="如：0.0018"
                  class="input-number-with-unit" />
                <span class="unit">kPa</span>
              </el-form-item>

              <el-form-item label="动态阈值" v-if="ruleForm.thresholdType === 'dynamic'">
                <el-row :gutter="20">
                  <el-col :span="20">
                    <el-form-item label="百分位">
                      <el-input-number v-model="ruleForm.percentile" :min="0" :max="100" :step="1" placeholder="如：50"
                        class="dynamic-threshold-input">
                        <template #suffix>
                          <span class="unit">%</span>
                        </template>
                      </el-input-number>
                    </el-form-item>
                  </el-col>
                  <el-col :span="20">
                    <el-form-item label="时间范围">
                      <el-select v-model="ruleForm.timeRange" class="dynamic-threshold-select">
                        <el-option label="过去7天" value="7d" />
                        <el-option label="过去30天" value="30d" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form-item>

              <el-form-item label="复合规则">
                <el-checkbox v-model="ruleForm.continuousCheck" @change="toggleContinuous">连续超限次数</el-checkbox>
                <el-input-number v-model="ruleForm.continuousTimes" :min="1" :disabled="!ruleForm.continuousCheck"
                  placeholder="如：3" class="input-with-margin" />
                <el-checkbox v-model="ruleForm.adjacentCheck" @change="toggleAdjacent"
                  class="checkbox-margin">相邻传感器差异</el-checkbox>
                <div class="adjacent-diff-input">
                  <el-input-number v-model="ruleForm.adjacentDiff" :min="0" :step="0.0001" :precision="4"
                    :disabled="!ruleForm.adjacentCheck" placeholder="如：0.0001" class="input-number-with-unit" />
                  <span class="unit">kPa</span>
                </div>
              </el-form-item>

              <el-form-item label="触发条件描述" prop="triggerDescription">
                <el-input v-model="ruleForm.triggerDescription" placeholder="如：压力异常时报警" />
              </el-form-item>

              <el-form-item label="创建时间" prop="createdAt">
                <el-input v-model="ruleForm.createdAt" placeholder="如：2025-02-22" />
              </el-form-item>

              <el-form-item class="form-actions">
                <el-button type="success" @click="saveRule" :disabled="!selectedLocation"
                  class="save-button">保存规则</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import { ElMessage } from 'element-plus';
  import { ArrowRight } from '@element-plus/icons-vue';

  // 左侧树形数据
  const treeData = ref([
    {
      label: '渗流监测主要区域',
      children: [
        {
          label: '混凝土面板堆石坝',
          name: '坝体 | 坝基 | 绕坝',
          rules: [
            {
              name: '高渗透压力告警',
              status: '启用',
              thresholdType: 'static',
              staticThreshold: 0.0032,
              continuousCheck: false,
              adjacentCheck: false,
              triggerDescription: '压力超过0.0032 kPa时报警',
              createdAt: '2025-02-20',
            },
            {
              name: '低渗透压力告警',
              status: '启用',
              thresholdType: 'static',
              staticThreshold: 0.0012,
              continuousCheck: true,
              continuousTimes: 3,
              adjacentCheck: false,
              triggerDescription: '连续3次超限报警',
              createdAt: '2025-02-21',
            },
          ],
        },
        {
          label: '左岸溢洪道',
          name: '基础渗压 | 扬压力 | 渗流量',
          rules: [
            {
              name: '高渗透压力告警',
              status: '启用',
              thresholdType: 'static',
              staticThreshold: 0.0016,
              continuousCheck: false,
              adjacentCheck: false,
              triggerDescription: '压力超过0.0016 kPa时报警',
              createdAt: '2025-02-21',
            },
            {
              name: '备用渗透压力告警',
              status: '禁用',
              thresholdType: 'static',
              staticThreshold: 0.0025,
              continuousCheck: false,
              adjacentCheck: false,
              triggerDescription: '压力超过0.0025 kPa时报警',
              createdAt: '2025-02-21',
            },
          ]
        },
        {
          label: '中孔泄洪道',
          name: '基础渗压 | 外水压力',
          rules: [
            {
              name: '高渗透压力告警',
              status: '禁用',
              thresholdType: 'dynamic',
              percentile: 0.2650,
              timeRange: '7d',
              continuousCheck: false,
              adjacentCheck: true,
              adjacentDiff: 0.0010,
              triggerDescription: '压力超过0.2650 kPa时报警',
              createdAt: '2025-02-22',
            },
            {
              name: '低渗透压力告警',
              status: '禁用',
              thresholdType: 'dynamic',
              percentile: 0.0012,
              timeRange: '7d',
              continuousCheck: true,
              continuousTimes: 5,
              adjacentCheck: false,
              triggerDescription: '连续5次超限报警',
              createdAt: '2025-02-22',
            },
          ]
        },
        {
          label: '泄洪排沙底孔',
          rules: [
          ]
        },
        {
          label: '引水发电系统',
          rules: [
          ]
        },
      ],
    },
    {
      label: '传感器类型',
      children: [
        {
          label: '渗压计（GK4500S型号）',
          name: '测量渗透压力',
          rules: [
            {
              name: '渗压异常检测',
              status: '启用',
              thresholdType: 'dynamic',
              percentile: 0.0019,
              timeRange: '7d',
              continuousCheck: false,
              adjacentCheck: true,
              adjacentDiff: 0.0010,
              triggerDescription: '相邻差异超0.0010 kPa报警',
              createdAt: '2025-02-19',
            },
          ],
        },
        {
          label: '量水堰（三角堰）',
          name: '监测主坝、厂房渗流量',
          rules: [
            {
              name: '渗流量异常检测',
              status: '启用',
              thresholdType: 'dynamic',
              percentile: 0.2100,
              timeRange: '7d',
              continuousCheck: true,
              continuousTimes: 3,
              adjacentCheck: false,
              triggerDescription: '连续3次流量超过0.2100 L/s时报警',
              createdAt: '2025-02-23',
            },
          ],
        },
        {
          label: '测压管',
          name: '监测扬压力和渗漏量',
          rules: [
            {
              name: '扬压力渗流量异常检测',
              status: '禁用',
              thresholdType: 'dynamic',
              percentile: 0.0019,
              timeRange: '7d',
              continuousCheck: false,
              adjacentCheck: true,
              adjacentDiff: 0.0010,
              triggerDescription: '相邻差异超0.0010 kPa报警',
              createdAt: '2025-02-19',
            },
          ],
        },
        {
          label: '地下水观测孔',
          name: '监测地下水渗透压力',
          rules: [
            {
              name: '地下水渗透压力异常检测',
              status: '禁用',
              thresholdType: 'dynamic',
              percentile: 0.2800,
              timeRange: '7d',
              continuousCheck: false,
              adjacentCheck: true,
              adjacentDiff: 0.0100,
              triggerDescription: '相邻差异超0.0100 kPa报警',
              createdAt: '2025-02-23',
            },
          ],
        },
        {
          label: '温度计',
          name: '面板温度监测',
          rules: [
          ],
        },
        {
          label: '测缝计',
          name: '监测接缝变形',
          rules: [
          ],
        },
        {
          label: '土压力计',
          name: '监测堆石体内部应力',
          rules: [
          ],
        },
      ],
    },
  ]);

  // 控制分类展开状态
  const expandedCategories = ref(treeData.value.map(() => true));

  // 当前选中的位置和规则
  const selectedLocation = ref('');
  const currentRules = ref([]);
  const selectedRuleIndex = ref(0);

  // 右侧表单数据
  const ruleForm = ref({
    name: '',
    thresholdType: 'static',
    staticThreshold: undefined,
    percentile: undefined,
    timeRange: '7d',
    continuousCheck: false,
    continuousTimes: undefined,
    adjacentCheck: false,
    adjacentDiff: undefined,
    status: '启用',
    triggerDescription: '',
    createdAt: '',
  });

  // 用于访问表单实例
  const ruleFormRef = ref(null);

  // 初始化时默认选择第一个位置
  onMounted(() => {
    const firstLocation = treeData.value[0].children[0];
    selectLocation(firstLocation);
  });

  // 切换分类展开状态
  const toggleCategory = (index) => {
    expandedCategories.value[index] = !expandedCategories.value[index];
  };

  // 选择位置并加载规则
  const selectLocation = (location) => {
    selectedLocation.value = location.label;
    currentRules.value = location.rules || [];
    selectedRuleIndex.value = 0;
    if (currentRules.value.length > 0) {
      selectRule(0);
    } else {
      resetRuleForm();
    }
  };

  // 选择中间的规则
  const selectRule = (index) => {
    selectedRuleIndex.value = index;
    const selectedRule = currentRules.value[index];
    ruleForm.value = {
      name: selectedRule.name || '',
      thresholdType: selectedRule.thresholdType || 'static',
      staticThreshold: selectedRule.staticThreshold || undefined,
      percentile: selectedRule.percentile || undefined,
      timeRange: selectedRule.timeRange || '7d',
      continuousCheck: selectedRule.continuousCheck || false,
      continuousTimes: selectedRule.continuousTimes || undefined,
      adjacentCheck: selectedRule.adjacentCheck || false,
      adjacentDiff: selectedRule.adjacentDiff || undefined,
      status: selectedRule.status || '启用',
      triggerDescription: selectedRule.triggerDescription || '',
      createdAt: selectedRule.createdAt || '',
    };
  };

  // 重置表单
  const resetRuleForm = () => {
    ruleForm.value = {
      name: '',
      thresholdType: 'static',
      staticThreshold: undefined,
      percentile: undefined,
      timeRange: '7d',
      continuousCheck: false,
      continuousTimes: undefined,
      adjacentCheck: false,
      adjacentDiff: undefined,
      status: '启用',
      triggerDescription: '',
      createdAt: '',
    };
  };

  // 切换阈值类型
  const toggleThresholdInput = () => {
    if (ruleForm.value.thresholdType === 'static') {
      ruleForm.value.percentile = undefined;
      ruleForm.value.timeRange = '7d';
    } else {
      ruleForm.value.staticThreshold = undefined;
    }
  };

  // 切换复合规则输入框状态
  const toggleContinuous = (val) => {
    if (!val) ruleForm.value.continuousTimes = undefined;
  };
  const toggleAdjacent = (val) => {
    if (!val) ruleForm.value.adjacentDiff = undefined;
  };

  // 保存规则并更新左侧和中间数据
  const saveRule = () => {
    if (!selectedLocation.value) return;

    ruleFormRef.value.validate((valid) => {
      if (valid) {
        const updatedRule = { ...ruleForm.value };
        const category = treeData.value.find(cat => cat.children.some(loc => loc.label === selectedLocation.value));
        const location = category.children.find(loc => loc.label === selectedLocation.value);

        if (!location.rules) location.rules = [];
        if (selectedRuleIndex.value >= location.rules.length) {
          location.rules.push(updatedRule);
        } else {
          location.rules[selectedRuleIndex.value] = updatedRule;
        }

        currentRules.value = [...location.rules];
        ElMessage.success(`规则已保存至 ${selectedLocation.value}`);
      } else {
        ElMessage.error('请填写所有必填字段');
      }
    });
  };

  // 获取状态对应的样式类
  const getStatusClass = (status) => {
    return status === '启用' ? 'status-enabled' : status === '禁用' ? 'status-disabled' : 'status-none';
  };
</script>

<style scoped>
  .rule-config-container {
    height: 100vh;
    padding: 25px;
    background: var(--el-bg-color);
  }

  .main-row {
    height: 100%;
  }

  .tree-card,
  .current-rule-card,
  .editor-card {
    height: 100%;
    border-radius: 16px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color);
    overflow: auto;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .tree-card:hover,
  .current-rule-card:hover,
  .editor-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  .card-header {
    padding: 15px 25px;
    border-bottom: 1px solid var(--el-border-color);
    background: var(--el-fill-color);
  }

  .card-header h1 {
    font-size: 20px;
    margin: 0;
    color: var(--el-text-color-primary);
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  /* 左侧样式 */
  .tree-content {
    padding: 25px;
  }

  .category-group {
    margin-bottom: 30px;
  }

  .category-title {
    display: flex;
    align-items: center;
    padding: 14px 18px;
    font-size: 17px;
    font-weight: 600;
    color: var(--el-text-color-primary);
    background-color: var(--el-fill-color);
    border-radius: 10px;
    cursor: pointer;
    transition: background-color 0.3s, box-shadow 0.3s;
  }

  .category-title:hover {
    background-color: var(--el-fill-color-light);
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.06);
  }

  .category-title .el-icon {
    margin-right: 14px;
    transition: transform 0.3s;
    color: var(--el-text-color-secondary);
    font-size: 16px;
  }

  .rotate-icon {
    transform: rotate(90deg);
  }

  .location-list {
    margin-top: 14px;
  }

  .location-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--el-border-color);
    cursor: pointer;
    transition: all 0.3s;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
  }

  .location-item:hover {
    background: var(--el-fill-color-light);
  }

  .location-item.active {
    background: var(--el-color-primary-light-9);
    border-color: var(--el-color-primary);
  }

  .location-info {
    display: flex;
    align-items: center;
    flex: 1;
  }

  .location-name {
    font-size: 15px;
    color: var(--el-text-color-primary);
  }

  .rule-status {
    margin-left: 14px;
    font-size: 13px;
    padding: 5px 12px;
    border-radius: 14px;
    font-weight: 500;
    transition: all 0.3s;
    background: var(--el-fill-color-light);
    color: var(--el-text-color-regular);
  }

  .status-enabled {
    background-color: var(--el-color-success-light-9);
    color: var(--el-color-success);
  }

  .status-disabled {
    background-color: var(--el-color-danger-light-9);
    color: var(--el-color-danger);
  }

  .status-none {
    background-color: var(--el-fill-color-light);
    color: var(--el-text-color-regular);
  }

  .rule-tag {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
    border: none;
    font-size: 13px;
    padding: 4px 10px;
    border-radius: 12px;
  }

  /* 中间样式 */
  .current-rule-content {
    padding: 25px;
    height: calc(100% - 60px);
    display: flex;
    flex-direction: column;
  }

  .rule-details {
    flex: 1;
    overflow-y: auto;
  }

  .rule-list {
    display: flex;
    flex-direction: column;
    gap: 25px;
  }

  .rule-item {
    padding: 20px;
    margin-bottom: 16px;
    border-radius: 8px;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
    transition: all 0.3s;
  }

  .rule-item:hover {
    background: var(--el-fill-color-light);
  }

  .rule-item.active {
    background: var(--el-color-primary-light-9);
    border-color: var(--el-color-primary);
  }

  .rule-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }

  .rule-header h2 {
    font-size: 16px;
    color: var(--el-text-color-primary);
    margin: 0;
    font-weight: 500;
  }

  .rule-item :deep(.el-descriptions__label) {
    width: 110px;
    background-color: var(--el-fill-color);
    color: var(--el-text-color-primary);
    font-weight: 500;
    padding: 10px;
    font-size: 13px;
  }

  .rule-item :deep(.el-descriptions__content) {
    padding: 10px;
    color: var(--el-text-color-regular);
    font-size: 13px;
  }

  .no-rule {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  /* 右侧样式 */
  .editor-content {
    padding: 25px;
    height: calc(100% - 60px);
    overflow-y: auto;
  }

  .rule-form :deep(.el-form-item__label) {
    font-weight: 500;
    color: var(--el-text-color-primary);
  }

  .rule-form :deep(.el-input__inner),
  .rule-form :deep(.el-select .el-input__inner) {
    border-radius: 8px;
    border-color: var(--el-border-color);
    font-size: 14px;
    padding: 8px 12px;
  }

  .rule-form :deep(.el-input-number__inner) {
    border-radius: 8px;
    border-color: var(--el-border-color);
    font-size: 14px;
    padding: 8px 12px;
  }

  .input-with-margin {
    margin-top: 15px;
    width: 240px;
  }

  .checkbox-margin {
    margin-top: 18px;
  }

  .input-number-with-unit {
    width: 200px;
  }

  .dynamic-threshold-input {
    width: 100%;
  }

  .dynamic-threshold-select {
    width: 100%;
  }

  .adjacent-diff-input {
    display: flex;
    align-items: center;
    margin-top: 15px;
  }

  .unit {
    margin-left: 8px;
    color: var(--el-text-color-regular);
    font-size: 14px;
  }

  .form-actions {
    text-align: right;
    margin-top: 30px;
  }

  .save-button {
    width: 110px;
    border-radius: 8px;
    background-color: var(--el-color-success);
    border: none;
    font-size: 14px;
    padding: 10px 15px;
  }

  .save-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
</style>