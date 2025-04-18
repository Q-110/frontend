import { type RouteRecordRaw } from "vue-router"

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import("@/layouts/DefaultLayout.vue"),
    redirect: "/dashboard",
    children: [
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/dashboard/DashBoard.vue")
      },
      {
        path: "/monitor/osmoticpressure",
        name: "osmoticpressure",
        component: () => import("@/views/datamanagement/OsmoticPressure.vue")
      },
      {
        path: "/monitor/environment",
        name: "environment",
        component: () => import("@/views/datamanagement/Environment.vue")
      },
      {
        path: "/monitor/deformation",
        name: "deformation",
        component: () => import("@/views/datamanagement/Deformation.vue")
      },
      {
        path: "/monitor/stressstrain",
        name: "stressstrain",
        component: () => import("@/views/datamanagement/StressStrain.vue")
      },
      {
        path: "/monitor/historydata",
        name: "historydata",
        component: () => import("@/views/datamanagement/HistoryData.vue")
      },
      {
        path: "/alarmmanagement/alarmdashboard",
        name: "alarmdashboard",
        component: () => import("@/views/alarmmanagement/AlarmDashboard.vue"),
      },
      {
        path: "/alarmmanagement/historyrecord",
        name: "historyrecord",
        component: () => import("@/views/alarmmanagement/HistoryAlarmRecord.vue"),
      },
      {
        path: "/alarmmanagement/rulesetting",
        name: "rulesetting",
        component: () => import("@/views/alarmmanagement/RuleConfig.vue"),
      },
      {
        path: "/alarmmanagement/processorder",
        name: "processorder",
        component: () => import("@/views/alarmmanagement/ProcessWorkOrder.vue"),
      },
      {
        path: "/chatbox/chat",
        name: "chat",
        component: () => import("@/views/chat/Chat.vue"),
      },
      {
        path: "/systermmanage/setting",
        name: "setting",
        component: () => import("@/views/systermmanage/Setting.vue"),
      },
      {
        path: "/systermmanage/routers",
        name: "routers",
        component: () => import("@/views/systermmanage/RouterManage.vue"),
      },
      {
        path: "/systermmanage/log",
        name: "log",
        component: () => import("@/views/systermmanage/SystermLog.vue"),
      },
      {
        path: "/personal/user",
        name: "user",
        component: () => import("@/views/personal/user.vue")
      }
    ]
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue")
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/NotFound.vue")
  }
]

export default routes