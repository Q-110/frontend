<template>
  <el-menu
    :default-active="activeMenu"
    mode="horizontal"
    router
  >
    <el-menu-item index="/dashboard">首页</el-menu-item>
    <el-menu-item index="/datamanagement">数据管理</el-menu-item>
    <el-menu-item index="/equipment">设备管理</el-menu-item>
    <el-menu-item index="/alarmmanagement">报警管理</el-menu-item>
    <el-menu-item index="/setting">系统设置</el-menu-item>
    <el-menu-item index="/personal">个人中心</el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 计算当前激活的菜单
const activeMenu = computed(() => {
  return route.meta.activeMenu || route.path
})
</script> 