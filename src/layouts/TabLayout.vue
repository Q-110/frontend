<template>
  <div class="tabs-container">
    <el-tabs v-model="currentTab.name" class="demo-tabs" @tab-click="handleClick" type="card" closable @tab-remove="remove">
      <el-tab-pane v-for="item in tabs" :key="item.name" :label="item.name" :name="item.name">
        <template #label>
          <span class="custom-tabs-label">
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
            <span>&nbsp;{{ item.name }}</span>
          </span>
        </template>
      </el-tab-pane>
    </el-tabs>
    <el-button class="close-other-tabs" type="primary" size="small" @click="closeOtherTabs">
      <el-icon><Close /></el-icon>关闭其他
    </el-button>
  </div>
  <router-view />
</template>

<script setup lang="ts">
  import { useTabsStore } from '@/store/tabs'
  import { useUserStore } from '@/store/auth'
  import { storeToRefs } from 'pinia'
  import { useRouter, useRoute } from 'vue-router'
  import { Close } from '@element-plus/icons-vue'

  const tabsStore = useTabsStore()
  const userStore = useUserStore()
  const { menu } = storeToRefs(userStore)
  const router = useRouter()
  const route = useRoute()
  
  const { tabs, currentTab } = storeToRefs(tabsStore)
  const { addTab, setCurrentTab, removeTab } = tabsStore

  const handleClick = ({ index }: { index: number }) => {
    router.push(tabs.value[index].url)   // 点击切换路由
    setCurrentTab(tabs.value[index].name, tabs.value[index].url)   // 设置当前高亮
  }
  const remove = (TabPaneName: string) => { 
    removeTab(TabPaneName)
    router.push(currentTab.value.url)   // 关闭后跳转到当前路由
  }

  const closeOtherTabs = () => {
    const currentTabName = currentTab.value.name
    const currentTabUrl = currentTab.value.url
    // 过滤出需要关闭的标签页
    const tabsToClose = tabs.value.filter(tab => tab.name !== currentTabName)
    // 关闭每个标签页
    tabsToClose.forEach(tab => {
      removeTab(tab.name)
    })
    // 确保当前标签页保持高亮
    setCurrentTab(currentTabName, currentTabUrl)
  }

  function findObjectByUrl(arr: any[], url: string) {
    for (const item of arr) {
      if (item.url === url) {
        return item
      }
      if (item.children) {
        const found: any = findObjectByUrl(item.children, url)
        if (found) {
          return found
        }
      }
    }
    return null
  }

  const { name, url, icon } = findObjectByUrl(menu.value, route.path)
  addTab(name, url, icon)
  setCurrentTab(name, url)

</script>

<style lang="less" scoped>
  .tabs-container {
    display: flex;
    align-items: center;
    width: 100%;
    
    .demo-tabs {
      flex: 1;
      :deep(.is-active) {
        background-color: rgb(34, 136, 255) !important;
        color: #fff !important;
      }
    }
    
    .close-other-tabs {
      width: 100px;
      height: 30px;
      margin-left: 8px;
      margin-bottom: 8px;
      flex-shrink: 0;
      background-color: #409EFF;
      color: #fff;
      font-size: 14px;

      &:hover {
        opacity: 0.8;
        cursor: pointer;
      }

      .el-icon {
        margin-right: 4px;
        font-size: 16px;
        text-align: center;
      }
    }
  }
</style>