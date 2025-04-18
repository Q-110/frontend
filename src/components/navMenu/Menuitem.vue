<template>
  <el-sub-menu v-if="item.children" :index="item.url">
    <template #title>
      <el-icon>
        <component :is="item.icon"></component>
      </el-icon>
      <span>{{ item.name }}</span>
    </template>
    <my-menu v-for="child in item.children" :key="child.url" :item="child"></my-menu>
  </el-sub-menu>
  <el-menu-item v-else :index="item.url" @click="add(item.name, item.url, item.icon)">
    <el-icon>
      <component :is="item.icon"></component>
    </el-icon>
    <span>{{ item.name }}</span>
  </el-menu-item>
</template>

<script lang="ts">
  import { defineComponent } from "vue"
  import type { PropType } from "vue"
  import type { MenuItem as MenuItemType } from "@/types/user"
  import { useTabsStore } from "@/store/tabs"

  export default defineComponent({
    name: "MyMenu",
    props: {
      item: {
        type: Object as PropType<MenuItemType>,
        required: true
      }
    },
    setup() { 
      const tabsStore = useTabsStore()
      const { addTab, setCurrentTab } = tabsStore
      const add = (name: string, url: string, icon: string) => { 
        addTab(name, url, icon)
        setCurrentTab(name, url)
      }
      return { add }
    }
  })
</script>

<style scoped>
:deep(.el-menu-item.is-active) {
  background-color: var(--el-color-primary) !important;
  color: #ffffff !important;
}

:deep(.el-menu-item:hover) {
  background-color: var(--el-menu-hover-bg-color) !important;
  color: var(--el-menu-hover-text-color) !important;
}

:deep(.el-sub-menu__title:hover) {
  background-color: var(--el-menu-hover-bg-color) !important;
  color: var(--el-menu-hover-text-color) !important;
}

:deep(.el-sub-menu.is-active .el-sub-menu__title) {
  color: var(--el-menu-active-color) !important;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  color: var(--el-text-color-regular) !important;
}

:deep(.el-icon) {
  color: var(--el-text-color-regular) !important;
}

:deep(.is-active .el-icon) {
  color: #ffffff !important;
}
</style>
