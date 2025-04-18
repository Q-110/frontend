<template>
  <div class="logo">
    <img :src="logo" width="34px" height="34px">
    <h1>面板堆石坝</h1>
  </div>
  <el-menu :router="true" :default-active="$route.path">
    <menu-item v-for="item in menuItems" :item="item" :key="item.url"></menu-item>
  </el-menu>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store/auth'
import MenuItem from './Menuitem.vue'
import logo from "@/assets/logo.png"

const userStore = useUserStore()
const menuItems = userStore.menu
</script>

<style scoped>
.logo {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  padding: 10px 0;
  background-color: var(--el-menu-bg-color);
  border-bottom: 1px solid var(--el-border-color);
}

.logo img {
  margin-right: 10px;
}

.logo h1 {
  color: var(--el-text-color-primary);
  font-size: 21px;
}

:deep(.el-menu) {
  border-right: none;
  background-color: var(--el-menu-bg-color);
}

:deep(.el-menu-item) {
  background-color: var(--el-menu-bg-color);
  color: var(--el-text-color-regular);
}

:deep(.el-menu-item:hover) {
  background-color: var(--el-menu-hover-bg-color);
  color: var(--el-menu-hover-text-color);
}

:deep(.el-menu-item.is-active) {
  background-color: var(--el-color-primary);
  color: #ffffff;
}

:deep(.el-sub-menu__title) {
  background-color: var(--el-menu-bg-color);
  color: var(--el-text-color-regular);
}

:deep(.el-sub-menu__title:hover) {
  background-color: var(--el-menu-hover-bg-color);
  color: var(--el-menu-hover-text-color);
}

:deep(.el-sub-menu.is-active .el-sub-menu__title) {
  color: var(--el-menu-active-color);
}
</style>