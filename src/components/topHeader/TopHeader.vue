<template>
  <div class="header">
    <div class="personal">
      <div class="fullscreen-switch" @click="toggleFullscreen">
        <el-icon v-if="isFullscreen">
          <Crop />
        </el-icon>
        <el-icon v-else>
          <FullScreen />
        </el-icon>
      </div>
      <div class="theme-switch" @click="() => toggleDark()">
        <el-icon v-if="isDark">
          <Sunny />
        </el-icon>
        <el-icon v-else>
          <Moon />
        </el-icon>
      </div>
      <el-badge :is-dot="info > 0">
        <el-icon class="item">
          <Bell />
        </el-icon>
      </el-badge>
      <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" class="ml mr" />
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          欢迎你，{{ username }}
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="user">个人中心</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch, onMounted, onUnmounted } from 'vue'
  import { useUserStore } from '@/store/auth'
  import { storeToRefs } from 'pinia'
  import { useRouter } from 'vue-router'
  import { Moon, Sunny, Bell, ArrowDown, FullScreen, Crop } from '@element-plus/icons-vue'
  import { useDark, useToggle } from '@vueuse/core'

  const isFullscreen = ref(false)

  const updateFullscreenStatus = () => {
    isFullscreen.value = !!document.fullscreenElement;
  };

  const toggleFullscreen = () => {
    if (!isFullscreen.value) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  onMounted(() => {
    document.addEventListener('fullscreenchange', updateFullscreenStatus);
  });

  onUnmounted(() => {
    document.removeEventListener('fullscreenchange', updateFullscreenStatus);
  });

  const userStore = useUserStore()
  const { username } = storeToRefs(userStore)
  const info = ref(5)
  const router = useRouter()
  
  // 使用vueuse的useDark来管理主题
  const isDark = useDark()
  const toggleDark = useToggle(isDark)

  // 监听主题变化，同步到 Element Plus
  watch(isDark, (val) => {
    const html = document.documentElement
    if (val) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }, { immediate: true })

  const handleCommand = (command: string) => { 
    if (command == "user") {
      router.push('/personal/user')
    } else { 
      userStore.logout()
      router.push('/login')
    }
  }
</script>

<style scoped>
.header {
  border-bottom: 1px solid var(--el-border-color);
}

.personal {
  float: right;
  display: flex;
  height: 60px;
  align-items: center;
}

.theme-switch {
  cursor: pointer;
  margin-right: 20px;
  font-size: 20px;
  color: var(--el-text-color-primary);
}

.fullscreen-switch {
  cursor: pointer;
  margin-right: 20px;
  font-size: 20px;
  color: var(--el-text-color-primary);
}

.item {
  margin-top: 10px;
  color: var(--el-text-color-primary);
}

.ml {
  margin-left: 10px;
}

.mr {
  margin-right: 10px;
}

.el-dropdown-link {
  cursor: pointer;
  color: var(--el-text-color-primary);
}
</style>

<style>
:root {
  --bg-color: #ffffff;
  --text-color: #303133;
}

[data-theme='dark'] {
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
}
</style>
