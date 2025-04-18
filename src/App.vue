<script setup lang="ts">
import { RouterView } from 'vue-router';
import GlobalAlarm from '@/components/alarm/GlobalAlarm.vue'

</script>

<template>
  <div class="app-container">
    <GlobalAlarm />
    <RouterView />
  </div>
</template>

<style scoped>
</style>