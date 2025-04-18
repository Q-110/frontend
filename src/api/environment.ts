import type { RowType } from '@/types/environment/environment'

// 编辑或新增数据
export const editApi = async (data: RowType) => {
  try {
    const res = await fetch('http://127.0.0.1:8080/api/environment/edit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    return await res.json()
  } catch (error) {
    console.error('编辑数据失败:', error)
    return {
      code: 500,
      message: '请求失败'
    }
  }
}

// 删除数据
export const deleteApi = async (id: string) => {
  try {
    const res = await fetch(`http://127.0.0.1:8080/api/environment/delete/${id}`, {
      method: 'DELETE'
    })
    return await res.json()
  } catch (error) {
    console.error('删除数据失败:', error)
    return {
      code: 500,
      message: '请求失败'
    }
  }
}
