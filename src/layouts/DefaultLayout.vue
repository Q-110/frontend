<template>
  <el-container>
    <el-aside width="200px">
      <Menu />
    </el-aside>
    <el-container>
      <el-header>
        <TopHeader />
      </el-header>
      <el-main>
        <TabLayout />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
  import Menu from '@/components/navMenu/Menu.vue'
  import TopHeader from '@/components/topHeader/TopHeader.vue'
  import TabLayout from './TabLayout.vue'
</script>

<style scoped>
.el-container {
  height: 100vh;
}

.el-aside {
  height: 100vh;
  background-color: var(--el-menu-bg-color);
  border-right: 1px solid var(--el-border-color);
}

.el-header {
  padding: 0 !important;
  background-color: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color);
}

.el-main {
  height: calc(100vh - 60px);
  overflow: auto;
  background-color: var(--el-bg-color);
}
</style>