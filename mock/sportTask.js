export default [
  {
    url: '/api/sport/task/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = [
        { id: 1, title: '晨跑3公里', description: '每天早上完成3公里跑步', type: 'running', target: 3, unit: '公里', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 2, title: '仰卧起坐50个', description: '完成50个仰卧起坐', type: 'exercise', target: 50, unit: '个', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 3, title: '跳绳1000次', description: '完成1000次跳绳', type: 'jump', target: 1000, unit: '次', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 4, title: '俯卧撑30个', description: '完成30个俯卧撑', type: 'exercise', target: 30, unit: '个', status: 0, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 5, title: '平板支撑2分钟', description: '完成2分钟平板支撑', type: 'exercise', target: 2, unit: '分钟', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 6, title: '游泳1000米', description: '完成1000米游泳', type: 'swimming', target: 1000, unit: '米', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' },
        { id: 7, title: '骑行10公里', description: '完成10公里骑行', type: 'cycling', target: 10, unit: '公里', status: 1, startTime: '2024-06-01', endTime: '2024-06-30', createTime: '2024-05-28 10:00:00' }
      ]
      const start = (page - 1) * pageSize
      const end = start + pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, end),
          total: list.length
        }
      }
    }
  },
  {
    url: '/api/sport/task',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/sport/task',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/sport/task/:id',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '删除成功'
      }
    }
  },
  {
    url: '/api/sport/task/disable/:id',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '禁用成功'
      }
    }
  },
  {
    url: '/api/sport/task/complete/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 25; i++) {
        list.push({
          id: i,
          taskId: 1,
          taskTitle: '晨跑3公里',
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          deptName: `班级${(i % 5) + 1}`,
          completed: i % 3 !== 0 ? 3 : 1.5,
          target: 3,
          unit: '公里',
          status: i % 3 !== 0 ? 1 : 0,
          completeTime: i % 3 !== 0 ? '2024-06-15 07:30:00' : ''
        })
      }
      const start = (page - 1) * pageSize
      const end = start + pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, end),
          total: list.length
        }
      }
    }
  },
  {
    url: '/api/sport/task/stats',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          totalTasks: 7,
          activeTasks: 6,
          completedRate: 78.5,
          totalCompletions: 1560
        }
      }
    }
  }
]
