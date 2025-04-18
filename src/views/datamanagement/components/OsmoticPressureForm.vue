<template>
  <el-dialog :model-value="dialogVisible" :title="title" @close="handleCancel" :destroy-on-close="true">
    <el-form label-width="120px" :rules="rules" :model="ruleForm" ref="formRef">
      <el-row>
        <el-col :span="12">
          <el-form-item label="测值时间: " prop="date">
            <el-input v-model="ruleForm.date" :disabled="disabled" />
          </el-form-item>
          <el-form-item label="设计编号: " prop="number">
            <el-input v-model="ruleForm.number" :disabled="disabled" />
          </el-form-item>
          <el-form-item label="渗透压力(kPa): " prop="pressure">
            <el-input v-model="ruleForm.pressure" />
          </el-form-item>
          <el-form-item label="频率(HZ): " prop="frequency">
            <el-input v-model="ruleForm.frequency" />
          </el-form-item>
          <el-form-item label="电阻值(Ω): " prop="resistance">
            <el-input v-model="ruleForm.resistance" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="仪器状态: " prop="state">
            <el-select placeholder="渗压计状态" v-model="ruleForm.state" :disabled="disabled">
              <el-option label="正常" :value="1" />
              <el-option label="异常" :value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="温度(°C): " prop="temperature">
            <el-input v-model="ruleForm.temperature" />
          </el-form-item>
          <el-form-item label="上游水位(m): " prop="uwl">
            <el-input v-model="ruleForm.uwl" />
          </el-form-item>
          <el-form-item label="下游水位(m): " prop="dwl">
            <el-input v-model="ruleForm.dwl" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span>This is a message</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确认</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue'
  import type { FormRules, FormInstance } from 'element-plus'
  import type { RowType } from '@/types/ospressure'
  import { useOspressureStore } from '@/store/ospressure'
  import { storeToRefs } from 'pinia'
  import { editApi } from '@/api/ospressure'
  import { ElMessage } from 'element-plus'

  const ruleForm = ref<RowType>({
    date: '',
    number: '',
    pressure: '',
    frequency: '',
    resistance: '',
    state: 1,
    temperature: '',
    uwl: '',
    dwl: ''
  })
  const rules = reactive<FormRules<RowType>>({
    date: [{
      required: true,
      message: '请输入测值时间',
      trigger: 'blur'
    }],
    number: [{
      required: true,
      message: '请输入设计编号',
      trigger: 'blur'
    }],
    pressure: [{
      required: true,
      message: '请输入渗透压力',
      trigger: 'blur'
    }],
    frequency: [{
      required: true,
      message: '请输入频率',
      trigger: 'blur'
    }],
    resistance: [{
      required: true,
      message: '请输入电阻值',
      trigger: 'blur'
    }],
    state: [{
      required: true,
      message: '请选择仪器状态',
      trigger: 'change'
    }],
    temperature: [{
      required: true,
      message: '请输入温度',
      trigger: 'blur'
    }],
    uwl: [{
      required: true,
      message: '请输入上游水位',
      trigger: 'blur'
    }],
    dwl: [{
      required: true,
      message: '请输入下游水位',
      trigger: 'blur'
    }]
  })

  const emit = defineEmits(["close", "update"])
  const props = defineProps({
    dialogVisible: {
      type: Boolean,
      required: true
    }
  })

  const ospressureStore = useOspressureStore()
  const title = ref<string>('')
  const { rowData } = storeToRefs(ospressureStore)
  watch(() => props.dialogVisible, () => { 
    if (rowData.value.date) { 
      disabled.value = true
      title.value = '编辑数据'
    } else {
      disabled.value = false
      title.value = '新增数据'
    }
    ruleForm.value = rowData.value
  })
  const disabled = ref(false)

  const handleCancel = () => {
    emit('close')
  }
  const formRef = ref<FormInstance>()
  const handleConfirm = () => {
    formRef.value?.validate(async(valid: boolean) => {
      if (valid) {
        const res = await editApi(ruleForm.value)
        if (res.code === 200) {
          ElMessage({
            message: res.message,
            type: 'success'
          })
          handleCancel()
          emit('update')
        } else {
          ElMessage.error(res.message)
        }
        
      }
    })
  }
</script>