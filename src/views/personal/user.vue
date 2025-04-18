<template>
  <div class="personal-center-container">
    <el-row :gutter="20">
      <el-col :span="18">
        <el-card>
          <!-- 头部头像区域 -->
          <el-row :gutter="20" class="user-info-header">
            <el-col :span="4">
              <div class="avatar-wrapper">
                <img :src="userInfo.avatar" class="user-avatar" alt="用户头像" style="text-align: center;">
                <div class="avatar-upload" @click="handleAvatarUpload">
                  <el-icon><Upload /></el-icon>
                  <span>更换头像</span>
                </div>
              </div>
            </el-col>
            <el-col :span="20">
              <h2 class="username">{{ userInfo.name }}</h2>
              <p class="welcome-text">上次登录时间：2023-08-15 16:24:32</p>
              <div class="button-group">
                <el-button type="primary" icon="Edit" @click="handleEditProfile">编辑资料</el-button>
                <el-button type="info" icon="Lock" @click="handleChangePassword">修改密码</el-button>
              </div>
            </el-col>
          </el-row>
        </el-card>

        <el-card class="mt">
          <template #header>
            <div class="card-header">
              <span class="header-title">基本信息</span>
            </div>
          </template>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="姓名">{{ userInfo.name }}</el-descriptions-item>
            <el-descriptions-item label="职位">{{ userInfo.position }}</el-descriptions-item>
            <el-descriptions-item label="所属部门">{{ userInfo.department }}</el-descriptions-item>
            <el-descriptions-item label="用户ID">{{ userInfo.userId }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ userInfo.phone }}</el-descriptions-item>
            <el-descriptions-item label="电子邮箱">{{ userInfo.email }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <el-card class="mt">
          <template #header>
            <div class="card-header">
              <span class="header-title">最近操作记录</span>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item v-for="(log, index) in operationLogs" :key="index" :timestamp="log.timestamp">
              {{ log.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>

      <el-col :span="6">
        <el-card>
          <template #header>
            <div class="card-header">
              <span class="header-title">账户安全</span>
            </div>
          </template>
          <div class="security-item">
            <span>登录密码</span>
            <el-text type="info">已设置</el-text>
            <el-button link @click="handleChangePassword">修改</el-button>
          </div>
          <div class="security-item">
            <span>手机绑定</span>
            <el-text type="info">{{ userInfo.phone }}</el-text>
            <el-button link @click="handleChangePhone">更换</el-button>
          </div>
          <div class="security-item">
            <span>邮箱绑定</span>
            <el-text type="info">{{ userInfo.email }}</el-text>
            <el-button link @click="handleChangeEmail">更换</el-button>
          </div>
        </el-card>

        <el-card class="mt">
          <template #header>
            <div class="card-header">
              <span class="header-title">负责监测项目</span>
            </div>
          </template>
          <el-tag type="success" class="project-tag">白鹤滩水电站</el-tag>
          <el-tag type="warning" class="project-tag">溪洛渡水电站</el-tag>
          <el-tag type="danger" class="project-tag">乌东德水电站</el-tag>
        </el-card>
      </el-col>
    </el-row>
  </div>

  <!-- 编辑资料对话框 -->
  <el-dialog v-model="editProfileDialog" title="编辑个人资料" width="500px">
    <el-form :model="editForm" label-width="100px">
      <el-form-item label="姓名">
        <el-input v-model="editForm.name" />
      </el-form-item>
      <el-form-item label="手机号码">
        <el-input v-model="editForm.phone" disabled />
      </el-form-item>
      <el-form-item label="电子邮箱">
        <el-input v-model="editForm.email" disabled />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="editProfileDialog = false">取消</el-button>
      <el-button type="primary" @click="submitEditProfile">保存</el-button>
    </template>
  </el-dialog>

  <!-- 修改密码对话框 -->
  <el-dialog v-model="changePasswordDialog" title="修改密码" width="500px">
    <el-form :model="passwordForm" label-width="100px">
      <el-form-item label="原密码">
        <el-input v-model="passwordForm.oldPassword" type="password" show-password />
      </el-form-item>
      <el-form-item label="新密码">
        <el-input v-model="passwordForm.newPassword" type="password" show-password />
      </el-form-item>
      <el-form-item label="确认新密码">
        <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="changePasswordDialog = false">取消</el-button>
      <el-button type="primary" @click="submitChangePassword">确认修改</el-button>
    </template>
  </el-dialog>

  <!-- 更换手机号码对话框 -->
  <el-dialog v-model="changePhoneDialog" title="更换手机号码" width="500px">
    <el-form :model="phoneForm" label-width="100px">
      <el-form-item label="新手机号码">
        <el-input v-model="phoneForm.newPhone">
          <template #append>
            <el-button @click="sendVerificationCode">获取验证码</el-button>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item label="验证码">
        <el-input v-model="phoneForm.verificationCode" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="changePhoneDialog = false">取消</el-button>
      <el-button type="primary" @click="submitChangePhone">确认更换</el-button>
    </template>
  </el-dialog>

  <!-- 更换邮箱对话框 -->
  <el-dialog v-model="changeEmailDialog" title="更换邮箱" width="500px">
    <el-form :model="emailForm" label-width="100px">
      <el-form-item label="新邮箱">
        <el-input v-model="emailForm.newEmail">
          <template #append>
            <el-button @click="sendVerificationCode">获取验证码</el-button>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item label="验证码">
        <el-input v-model="emailForm.verificationCode" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="changeEmailDialog = false">取消</el-button>
      <el-button type="primary" @click="submitChangeEmail">确认更换</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
  import { ref, reactive } from 'vue'
  import { useDark } from '@vueuse/core'
  import { ElMessage } from 'element-plus'
  import defaultAvatar from '@/assets/喜羊羊.jpg'

  const isDark = useDark()

  // 用户信息
  const userInfo = reactive({
    avatar: defaultAvatar,
    name: '李某',
    position: '高级监测工程师',
    department: '大坝安全监测中心',
    userId: 'DBAQJC-023',
    phone: '13812341234',
    email: 'li.gong@dam-safety.com'
  })

  const operationLogs = ref([
    { timestamp: '2023-08-20 14:30', content: '导出白鹤滩大坝渗压监测报告' },
    { timestamp: '2023-08-19 09:15', content: '修改了溪洛渡监测点阈值设置' },
    { timestamp: '2023-08-18 16:45', content: '查看了乌东德实时监测数据' }
  ])

  // 编辑资料对话框
  const editProfileDialog = ref(false)
  const editForm = reactive({
    name: '',
    phone: '',
    email: ''
  })

  const handleEditProfile = () => {
    editForm.name = userInfo.name
    editForm.phone = userInfo.phone
    editForm.email = userInfo.email
    editProfileDialog.value = true
  }

  const submitEditProfile = () => {
    // 这里应该调用API保存用户信息
    Object.assign(userInfo, editForm)
    editProfileDialog.value = false
    ElMessage.success('个人资料更新成功')
  }

  // 修改密码对话框
  const changePasswordDialog = ref(false)
  const passwordForm = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleChangePassword = () => {
    changePasswordDialog.value = true
  }

  const submitChangePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      ElMessage.error('两次输入的密码不一致')
      return
    }
    // 这里应该调用API修改密码
    changePasswordDialog.value = false
    ElMessage.success('密码修改成功')
    passwordForm.oldPassword = ''
    passwordForm.newPassword = ''
    passwordForm.confirmPassword = ''
  }

  // 头像上传
  const handleAvatarUpload = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async (e) => {
      const file = e.target.files[0]
      if (file) {
        // 这里应该调用API上传头像
        // 临时使用本地预览
        const reader = new FileReader()
        reader.onload = (e) => {
          userInfo.avatar = e.target.result
          ElMessage.success('头像上传成功')
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  // 更换手机号码
  const changePhoneDialog = ref(false)
  const phoneForm = reactive({
    newPhone: '',
    verificationCode: ''
  })

  const handleChangePhone = () => {
    changePhoneDialog.value = true
  }

  const sendVerificationCode = () => {
    // 这里应该调用API发送验证码
    ElMessage.success('验证码已发送')
  }

  const submitChangePhone = () => {
    // 这里应该调用API验证并更换手机号
    userInfo.phone = phoneForm.newPhone
    changePhoneDialog.value = false
    ElMessage.success('手机号码更换成功')
    phoneForm.newPhone = ''
    phoneForm.verificationCode = ''
  }

  // 更换邮箱
  const changeEmailDialog = ref(false)
  const emailForm = reactive({
    newEmail: '',
    verificationCode: ''
  })

  const handleChangeEmail = () => {
    changeEmailDialog.value = true
  }

  const submitChangeEmail = () => {
    // 这里应该调用API验证并更换邮箱
    userInfo.email = emailForm.newEmail
    changeEmailDialog.value = false
    ElMessage.success('邮箱更换成功')
    emailForm.newEmail = ''
    emailForm.verificationCode = ''
  }
</script>

<style scoped>
  .personal-center-container {
    padding: 20px;
  }

  .user-info-header {
    padding: 20px;
    border-bottom: 1px solid var(--el-border-color);
  }

  .avatar-wrapper {
    position: relative;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--el-border-color);
    cursor: pointer;
  }

  .user-avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .username {
    margin: 0 0 10px;
    font-size: 24px;
    color: var(--el-text-color-primary);
  }

  .welcome-text {
    margin: 0 0 15px;
    color: var(--el-text-color-secondary);
  }

  .button-group {
    display: flex;
    gap: 10px;
  }

  .card-header {
    display: flex;
    align-items: center;
  }

  .header-title {
    font-size: 18px;
    font-weight: bold;
    color: var(--el-text-color-primary);
  }

  .mt {
    margin-top: 20px;
  }

  .security-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid var(--el-border-color);
    color: var(--el-text-color-primary);
  }

  .security-item:last-child {
    border-bottom: none;
  }

  .project-tag {
    margin: 5px;
  }

  :deep(.el-descriptions__label) {
    color: var(--el-text-color-secondary) !important;
  }

  :deep(.el-descriptions__content) {
    color: var(--el-text-color-primary) !important;
  }

  :deep(.el-timeline-item__content) {
    color: var(--el-text-color-primary);
  }

  :deep(.el-timeline-item__timestamp) {
    color: var(--el-text-color-secondary);
  }

  :deep(.el-card) {
    background-color: var(--el-bg-color);
    border-color: var(--el-border-color);
  }

  :deep(.el-card__header) {
    border-bottom-color: var(--el-border-color);
  }

  .avatar-upload {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30px;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    opacity: 0;
    transition: opacity 0.3s;
  }

  .avatar-wrapper:hover .avatar-upload {
    opacity: 1;
  }

  .avatar-upload .el-icon {
    margin-right: 4px;
  }
</style>