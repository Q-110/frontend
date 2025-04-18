import { post } from "@/utils/http"

enum Api { 
  login = "/login"
}
interface LoginParams { 
  username: string,
  password: string
}

function loginApi(data: LoginParams): Promise<any> { 
  return post(Api.login, data)
}

export { loginApi }