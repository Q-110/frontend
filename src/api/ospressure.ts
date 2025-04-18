import { post } from "@/utils/http"
import type { RowType } from "@/types/ospressure"

const edit = "http://127.0.0.1:8080/api/ospressure/edit"
const del = "http://127.0.0.1:8080/api/ospressure/delete"

function editApi(data: RowType) {
  return post(edit, data)
}

function deleteApi(id: string) {
  return post(del, {id})
}

export { editApi, deleteApi }