import type { Ref } from "vue"
import * as echarts from 'echarts'
import { onMounted, onBeforeUnmount, ref, markRaw, watch } from 'vue'
import { useDark } from '@vueuse/core'

export function useChart(chartRef: Ref<HTMLElement | null>, setChartsData: any) {
  const chartInstance = ref<echarts.ECharts | null>(null);
  const isDark = useDark()

  const initChart = async () => {
    if (chartRef.value) {
      chartInstance.value = markRaw(echarts.init(chartRef.value, isDark.value ? 'dark' : undefined));
      const options = await setChartsData();
      chartInstance.value.setOption({
        ...options,
        backgroundColor: 'transparent',
        textStyle: {
          color: isDark.value ? '#ffffff' : '#303133'
        }
      });
    } else {
      console.error('初始化失败');
    }
  };

  const resizeChart = () => {
    chartInstance.value?.resize();
  };

  // 监听主题变化
  watch(isDark, async () => {
    if (chartInstance.value) {
      chartInstance.value.dispose();
      await initChart();
    }
  });

  onMounted(() => {
    initChart();
    window.addEventListener('resize', resizeChart);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeChart);
    if (chartInstance.value) {
      chartInstance.value.dispose();
    }
  });

  return {
    chartInstance,
    initChart
  }
}
