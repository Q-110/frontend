import { defineStore } from "pinia"
import type { RowType } from "@/types/ospressure"
import { ref } from "vue"

export const useOspressureStore = defineStore("ospressure", () => { 
  const rowData = ref<RowType>({
    date: "",
    number: "",
    pressure: "",
    frequency: "",
    resistance: "",
    state: 0,
    temperature: "",
    uwl: "",
    dwl: "",
  })
  const setRowData = (row: RowType) => {
    rowData.value = row
  } 

  return {
    rowData,
    setRowData,
  }
})

