export default [
  {
    url: '/api/dashboard/stats',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          todayClocks: 156,
          activeTasks: 2890,
          totalUsers: 45,
          totalTests: 23
        }
      }
    }
  },
  {
    url: '/api/dashboard/monthlyClockTrend',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { month: '2024-01', total: 1200, passed: 1100 },
          { month: '2024-02', total: 980, passed: 900 },
          { month: '2024-03', total: 1500, passed: 1400 },
          { month: '2024-04', total: 1800, passed: 1700 },
          { month: '2024-05', total: 2100, passed: 2000 },
          { month: '2024-06', total: 2400, passed: 2300 },
          { month: '2024-07', total: 1600, passed: 1500 },
          { month: '2024-08', total: 1400, passed: 1300 },
          { month: '2024-09', total: 1900, passed: 1800 },
          { month: '2024-10', total: 2200, passed: 2100 },
          { month: '2024-11', total: 2500, passed: 2400 },
          { month: '2024-12', total: 2800, passed: 2700 }
        ]
      }
    }
  },
  {
    url: '/api/dashboard/classComparison',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { deptId: '计算机1班', clockCount: 450 },
          { deptId: '计算机2班', clockCount: 380 },
          { deptId: '软件工程1班', clockCount: 520 },
          { deptId: '软件工程2班', clockCount: 410 },
          { deptId: '数据科学1班', clockCount: 350 },
          { deptId: '人工智能1班', clockCount: 480 }
        ]
      }
    }
  },
  {
    url: '/api/dashboard/unfinishedTask',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { taskTitle: '晨跑3公里', finishRate: 85 },
          { taskTitle: '仰卧起坐50个', finishRate: 72 },
          { taskTitle: '跳绳1000次', finishRate: 68 },
          { taskTitle: '俯卧撑30个', finishRate: 90 },
          { taskTitle: '平板支撑2分钟', finishRate: 55 }
        ]
      }
    }
  },
  {
    url: '/api/dashboard/physicalFail',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { realName: '张三', username: 'zhangsan', totalScore: 45 },
          { realName: '李四', username: 'lisi', totalScore: 52 },
          { realName: '王五', username: 'wangwu', totalScore: 48 },
          { realName: '赵六', username: 'zhaoliu', totalScore: 55 },
          { realName: '钱七', username: 'qianqi', totalScore: 42 }
        ]
      }
    }
  },
  {
    url: '/api/system/log/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 30; i++) {
        list.push({
          id: i,
          username: 'admin',
          operation: '用户管理',
          method: 'POST',
          url: '/system/user',
          ip: '127.0.0.1',
          createTime: '2024-06-15 10:30:00'
        })
      }
      const start = (page - 1) * pageSize
      const end = start + pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, end),
          total: 30
        }
      }
    }
  },
  {
    url: '/api/system/log/export',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '导出成功'
      }
    }
  }
]
