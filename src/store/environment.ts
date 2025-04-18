import { defineStore } from 'pinia'
import type { RowType } from '@/types/environment/environment'

export const useEnvironmentStore = defineStore('environment', {
  state: () => ({
    rowData: {} as RowType
  }),
  actions: {
    setRowData(data: RowType) {
      this.rowData = data
    }
  }
})
