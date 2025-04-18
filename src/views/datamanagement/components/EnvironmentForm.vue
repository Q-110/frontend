<template>
  <el-dialog :model-value="dialogVisible" :title="title" @close="handleCancel" :destroy-on-close="true">
    <el-form label-width="120px" :rules="rules" :model="ruleForm" ref="formRef">
      <el-row>
        <el-col :span="12">
          <el-form-item label="测值时间: " prop="date">
            <el-input v-model="ruleForm.date" :disabled="disabled" />
          </el-form-item>
          <el-form-item label="温度(℃): " prop="Temp">
            <el-input v-model="ruleForm.Temp" />
          </el-form-item>
          <el-form-item label="降雨量(m): " prop="RF">
            <el-input v-model="ruleForm.RF" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="上游水位(m): " prop="UWL">
            <el-input v-model="ruleForm.UWL" />
          </el-form-item>
          <el-form-item label="下游水位(m): " prop="DWL">
            <el-input v-model="ruleForm.DWL" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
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
  import type { RowType } from '@/types/environment/environment'
  import { useEnvironmentStore } from '@/store/environment'
  import { storeToRefs } from 'pinia'
  import { editApi } from '@/api/environment'
  import { ElMessage } from 'element-plus'

  const ruleForm = ref<RowType>({
    date: '',
    Temp: '',
    RF: '',
    UWL: '',
    DWL: ''
  })

  const rules = reactive<FormRules<RowType>>({
    date: [{
      required: true,
      message: '请输入测值时间',
      trigger: 'blur'
    }],
    Temp: [{
      required: true,
      message: '请输入温度',
      trigger: 'blur'
    }],
    RF: [{
      required: true,
      message: '请输入降雨量',
      trigger: 'blur'
    }],
    UWL: [{
      required: true,
      message: '请输入上游水位',
      trigger: 'blur'
    }],
    DWL: [{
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

  const environmentStore = useEnvironmentStore()
  const title = ref<string>('')
  const { rowData } = storeToRefs(environmentStore)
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
    formRef.value?.validate(async (valid: boolean) => {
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
