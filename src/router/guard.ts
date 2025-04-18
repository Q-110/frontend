import router from "./index"
import { useUserStore } from "@/store/auth"

router.beforeEach((to) => { 
  const userStore = useUserStore()
  const islogin = userStore.token

  if (!islogin) {
    // 未登录
    if (to.path !== '/login') {
      return { path: '/login' }
    }
  } else { 
    // 已登录
    if (to.path === '/login') {
      return { path: '/' }
    }
    if (to.meta?.needAuth && !userStore.roles.some((role: string) => (to.meta.needAuth as string[]).includes(role))) {
      return { path: '/' }
    }
  }
})