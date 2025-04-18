import Mock from "mockjs"

Mock.setup({
  timeout: "200-600"   // 设置延迟响应，模拟向后端请求数据
})
// 超级管理员权限菜单
const menulist = [
  {
    name: "数据看板",
    url: "/dashboard",
    icon: "DataBoard",
  },
  {
    name: "监测数据管理",
    url: "/monitor",
    icon: "Monitor",
    children: [
      {
        name: "渗透压力数据",
        url: "/monitor/osmoticpressure",
        icon: "DataLine"
      },
      {
        name: "环境数据",
        url: "/monitor/environment",
        icon: "DataLine",
      },
      {
        name: "变形监测数据",
        url: "/monitor/deformation",
        icon: "DataLine",
      },
      {
        name: "应力应变监测",
        url: "/monitor/stressstrain",
        icon: "DataLine",
      },
      {
        name: "历史数据管理",
        url: "/monitor/historydata",
        icon: "Document"
      }
    ]
  },
  {
    name: "报警管理",
    url: "/alarmmanagement",
    icon: "Bell",
    children: [
      {
        name: "实时报警看板",
        url: "/alarmmanagement/alarmdashboard",
        icon: "DataAnalysis"
      },
      {
        name: "历史报警记录",
        url: "/alarmmanagement/historyrecord",
        icon: "Tickets"
      },
      {
        name: "报警规则设置",
        url: "/alarmmanagement/rulesetting",
        icon: "SetUp"
      },
      {
        name: "报警处理工单",
        url: "/alarmmanagement/processorder",
        icon: "Finished"
      },
    ]
  },
  {
    name: "AI聊天机器人",
    url: "/chatbox/chat",
    icon: "ChatDotSquare",
  },
  {
    name: "系统设置",
    url: "/systermmanage",
    icon: "Setting",
    children: [
      {
        name: "系统设置",
        url: "/systermmanage/setting",
        icon: "Setting"
      },
      {
        name: "路由管理",
        url: "/systermmanage/routers",
        icon: "Key"
      },
      {
        name: "系统日志",
        url: "/systermmanage/log",
        icon: "DocumentCopy"
      }
    ]
  },
  {
    name: "个人中心",
    url: "/personal/user",
    icon: "User",
   
  }
]
// 管理员权限
const menulist2 = [
  {
    name: "数据看板",
    url: "/dashboard",
    icon: "DataLine",
  },
  {
    name: "监测数据管理",
    url: "/monitor",
    icon: "Monitor",
    children: [
      {
        name: "渗透压力数据",
        url: "/monitor/osmoticpressure",
        icon: "DataAnalysis"
      },
      {
        name: "环境数据",
        url: "/monitor/environment",
        icon: "DataAnalysis",
      },
      {
        name: "变形监测数据",
        url: "/monitor/deformation",
        icon: "DataAnalysis",
      },
      {
        name: "应力应变监测",
        url: "/monitor/stressstrain",
        icon: "DataAnalysis",
      },
      {
        name: "历史数据管理",
        url: "/monitor/historydata",
        icon: "Management"
      }
    ]
  },
  {
    name: "渗透压力预测",
    url: "/forecast",
    icon: "TrendCharts",
    children: [
      {
        name: "预测结果展示",
        url: "/forecast/resultshow",
        icon: "TrendCharts"
      },
      {
        name: "预测结果分析",
        url: "/forecast/resultanalysis",
        icon: "DataLine"
      },
      {
        name: "预测结果导出",
        url: "/forecast/resultexport",
        icon: "Upload"
      }
    ]
  },
  {
    name: "报警管理",
    url: "/alarmmanagement",
    icon: "WarnTriangleFilled",
    children: [
      {
        name: "报警记录查询",
        url: "/alarmmanagement/recordquery",
        icon: "Search"
      },
    ]
  },
  {
    name: "个人中心",
    url: "/personal",
    icon: "User",
    children: [
      {
        name: "个人信息管理",
        url: "/personal/perinformation",
        icon: "UserFilled"
      },
      {
        name: "密码修改",
        url: "/personal/passwordmodify",
        icon: "Edit"
      },
      {
        name: "消息通知",
        url: "/personal/msgnotification",
        icon: "Message"
      },
    ]
  }
]


//登录接口
Mock.mock('https://www.demo.com/login', 'post', (options: any) => {
  const { username, password } = JSON.parse(options.body);
  if (username === 'admin' && password === 'admin666') {
    return {
      code: 200,
      message: '登陆成功',
      data: {
        token: 'admintokenkkljbuo2w9xla2',
        user: {
          username: 'Zi',
          roles: ['admin']
        },
        menulist: menulist
      }
    };
  } else if (username === 'user' && password === 'user666') {
    return {
      code: 200,
      message: '登陆成功',
      data: {
        token: 'usertokenlkg55dws5ch4ew97cl',
        user: {
          username: 'Z',
          roles: ['user']
        },
        menulist: menulist2
      }
    };
  } else {
    return {
      code: 401,
      message: '用户名或者密码有误'
    };
  }
});