<template>
  <div class="setting-container">
    <el-card class="setting-card">
      <template #header>
        <div class="card-header">
          <span>系统设置</span>
          <el-tag type="info">Version 1.0.0</el-tag>
        </div>
      </template>
      
      <el-form :model="formData" label-width="140px" :rules="rules" ref="formRef">
        <!-- 基础设置 -->
        <div class="section-title">
          <el-divider content-position="left">基础设置</el-divider>
        </div>
        
        <el-form-item label="网站名称" prop="websiteName">
          <el-input v-model="formData.websiteName" placeholder="请输入网站名称">
            <template #append>
              <el-tooltip content="网站名称将显示在浏览器标签页和系统首页" placement="top">
                <el-icon><InfoFilled /></el-icon>
              </el-tooltip>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item label="网站地址" prop="websiteUrl">
          <el-input v-model="formData.websiteUrl" placeholder="请输入网站地址">
            <template #prepend>http://</template>
          </el-input>
        </el-form-item>

        <el-form-item label="系统语言" prop="language">
          <el-select v-model="formData.language" placeholder="请选择系统语言">
            <el-option label="简体中文" value="zh-CN" />
            <el-option label="English" value="en-US" />
          </el-select>
        </el-form-item>

        <el-form-item label="系统时区" prop="timezone">
          <el-select v-model="formData.timezone" placeholder="请选择系统时区">
            <el-option label="(GMT+08:00) 北京" value="Asia/Shanghai" />
            <el-option label="(GMT+00:00) UTC" value="UTC" />
          </el-select>
        </el-form-item>

        <!-- 数据设置 -->
        <div class="section-title">
          <el-divider content-position="left">数据设置</el-divider>
        </div>

        <el-form-item 
          label="刷新时间(秒)" 
          prop="refreshTime"
          :rules="[
            { required: true, message: '请输入刷新时间', trigger: 'blur' },
            { type: 'number', min: 1, max: 3600, message: '范围: 1-3600秒', trigger: 'blur' }
          ]"
        >
          <el-input-number 
            v-model="formData.refreshTime" 
            :min="1" 
            :max="3600"
            placeholder="请输入刷新时间"
          />
          <el-tooltip content="设置数据自动刷新的时间间隔，建议设置在30秒以上" placement="top">
            <el-icon class="warning-icon" color="#E6A23C"><Warning /></el-icon>
          </el-tooltip>
        </el-form-item>

        <el-form-item label="数据保留时间" prop="dataRetentionDays">
          <el-select v-model="formData.dataRetentionDays" placeholder="请选择数据保留时间">
            <el-option label="7天" value="7" />
            <el-option label="30天" value="30" />
            <el-option label="90天" value="90" />
            <el-option label="180天" value="180" />
            <el-option label="365天" value="365" />
            <el-option label="永久" value="-1" />
          </el-select>
        </el-form-item>

        <!-- 媒体设置 -->
        <div class="section-title">
          <el-divider content-position="left">媒体设置</el-divider>
        </div>

        <el-form-item 
          label="图片大小限制(MB)" 
          prop="imageSize"
          :rules="[
            { required: true, message: '请输入图片大小限制', trigger: 'blur' },
            { type: 'number', min: 1, max: 50, message: '范围: 1-50MB', trigger: 'blur' }
          ]"
        >
          <el-input-number 
            v-model="formData.imageSize" 
            :min="1" 
            :max="50"
            placeholder="请输入图片大小限制"
          />
        </el-form-item>

        <el-form-item label="图片格式" prop="imageFormats">
          <el-checkbox-group v-model="formData.imageFormats">
            <el-checkbox label="jpg">JPG</el-checkbox>
            <el-checkbox label="png">PNG</el-checkbox>
            <el-checkbox label="gif">GIF</el-checkbox>
            <el-checkbox label="webp">WEBP</el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item label="视频格式" prop="videoFormats">
          <el-checkbox-group v-model="formData.videoFormats">
            <el-checkbox label="mp4">MP4</el-checkbox>
            <el-checkbox label="avi">AVI</el-checkbox>
            <el-checkbox label="mov">MOV</el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <!-- 通知设置 -->
        <div class="section-title">
          <el-divider content-position="left">通知设置</el-divider>
        </div>

        <el-form-item label="提醒形式" prop="notificationTypes">
          <el-checkbox-group v-model="formData.notificationTypes">
            <el-checkbox label="email">
              邮件
              <el-tooltip content="需要配置SMTP服务器" placement="top">
                <el-icon><InfoFilled /></el-icon>
              </el-tooltip>
            </el-checkbox>
            <el-checkbox label="sms">
              短信
              <el-tooltip content="需要配置短信服务商" placement="top">
                <el-icon><InfoFilled /></el-icon>
              </el-tooltip>
            </el-checkbox>
            <el-checkbox label="phone">
              电话
              <el-tooltip content="需要配置语音通知服务" placement="top">
                <el-icon><InfoFilled /></el-icon>
              </el-tooltip>
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item label="通知时段" prop="notificationPeriod">
          <el-time-picker
            v-model="formData.notificationPeriod.start"
            placeholder="开始时间"
            format="HH:mm"
          />
          <span class="mx-2">至</span>
          <el-time-picker
            v-model="formData.notificationPeriod.end"
            placeholder="结束时间"
            format="HH:mm"
          />
        </el-form-item>

        <el-form-item label="通知级别" prop="notificationLevel">
          <el-radio-group v-model="formData.notificationLevel">
            <el-radio label="all">所有消息</el-radio>
            <el-radio label="important">重要消息</el-radio>
            <el-radio label="critical">紧急消息</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 操作按钮 -->
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存设置</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Warning, InfoFilled } from '@element-plus/icons-vue'

const formRef = ref()

const formData = reactive({
  // 基础设置
  websiteName: 'Vite + Vue + TS',
  websiteUrl: 'localhost:5173/',
  language: 'zh-CN',
  timezone: 'Asia/Shanghai',
  
  // 数据设置
  refreshTime: 30,
  dataRetentionDays: '30',
  
  // 媒体设置
  imageSize: 10,
  imageFormats: ['jpg', 'png'],
  videoFormats: ['mp4'],
  
  // 通知设置
  notificationTypes: ['email', 'sms'],
  notificationPeriod: {
    start: new Date(2000, 1, 1, 9, 0),
    end: new Date(2000, 1, 1, 18, 0)
  },
  notificationLevel: 'important'
})

const rules = {
  websiteName: [
    { required: true, message: '请输入网站名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  websiteUrl: [
    { required: true, message: '请输入网站地址', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9][-a-zA-Z0-9]{0,62}(\.[a-zA-Z0-9][-a-zA-Z0-9]{0,62})*$/, message: '请输入有效的网址', trigger: 'blur' }
  ],
  language: [
    { required: true, message: '请选择系统语言', trigger: 'change' }
  ],
  timezone: [
    { required: true, message: '请选择系统时区', trigger: 'change' }
  ],
  notificationTypes: [
    { type: 'array', min: 1, message: '请至少选择一种通知方式', trigger: 'change' }
  ]
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    // TODO: 调用API保存设置
    ElMessage.success('设置保存成功')
  } catch (error) {
    console.error('表单验证失败:', error)
    ElMessage.error('请检查表单填写是否正确')
  }
}

const resetForm = () => {
  formRef.value?.resetFields()
  ElMessage.info('已重置为默认设置')
}
</script>

<style scoped>
.setting-container {
  padding: 20px;
}

.setting-card {
  width: 100%;
  height: 800px;
  margin: 0 auto;
  overflow-y: auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.warning-icon {
  margin-left: 8px;
  font-size: 16px;
}

.section-title {
  margin: 20px 0;
}

:deep(.el-checkbox-group) {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

:deep(.el-divider__text) {
  font-size: 16px;
  font-weight: bold;
  color: var(--el-text-color-primary);
}

.mx-2 {
  margin: 0 8px;
}

:deep(.el-form-item__content) {
  .el-icon {
    margin-left: 4px;
    cursor: pointer;
  }
}
</style>