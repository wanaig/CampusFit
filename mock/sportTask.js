const globalChallenges = [
  {
    id: 1,
    title: '21天跑步挑战',
    description: '连续21天完成3公里跑步，养成跑步习惯',
    icon: '🏃‍♀️',
    gradient: 'linear-gradient(135deg, var(--pink), var(--rose-deep))',
    current: 15,
    target: 21,
    unit: '天',
    percent: 71,
    participants: 156,
    remainDays: 6,
    color: 'var(--pink)',
    joined: true,
    status: 'active'
  },
  {
    id: 2,
    title: '万步达人挑战',
    description: '每天步行10000步，坚持7天',
    icon: '👣',
    gradient: 'linear-gradient(135deg, var(--mint), #2ecc71)',
    current: 5,
    target: 7,
    unit: '天',
    percent: 71,
    participants: 243,
    remainDays: 2,
    color: 'var(--mint)',
    joined: true,
    status: 'active'
  },
  {
    id: 3,
    title: '30天瑜伽挑战',
    description: '每天完成15分钟瑜伽练习，提升柔韧性',
    icon: '🧘‍♀️',
    gradient: 'linear-gradient(135deg, var(--lavender), #9b59b6)',
    reward: 300,
    participants: 89,
    duration: 30,
    target: 30,
    unit: '天',
    color: 'var(--lavender)',
    joined: false,
    status: 'available'
  },
  {
    id: 4,
    title: '游泳健将挑战',
    description: '两周内完成10次游泳，每次500米以上',
    icon: '🏊‍♀️',
    gradient: 'linear-gradient(135deg, var(--sky), #3498db)',
    reward: 250,
    participants: 67,
    duration: 14,
    target: 10,
    unit: '次',
    color: 'var(--sky)',
    joined: false,
    status: 'available'
  },
  {
    id: 5,
    title: '骑行探索挑战',
    description: '一周内骑行总距离达到100公里',
    icon: '🚴‍♀️',
    gradient: 'linear-gradient(135deg, var(--peach), #e74c3c)',
    reward: 200,
    participants: 124,
    duration: 7,
    target: 100,
    unit: '公里',
    color: 'var(--peach)',
    joined: false,
    status: 'available'
  }
]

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
  },
  {
    url: '/api/sport/challenge/list',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: globalChallenges
      }
    }
  },
  {
    url: '/api/sport/challenge/join/:id',
    method: 'post',
    response: ({ query }) => {
      const id = Number(query.id)
      const c = globalChallenges.find(x => x.id === id)
      if (!c) return { code: 404, message: '挑战不存在' }
      if (c.joined) {
        c.joined = false
        c.current = Math.max(0, c.current - 1)
        return { code: 200, data: c, message: '已退出挑战' }
      }
      c.joined = true
      c.current = Math.min(c.target, c.current + 1)
      return { code: 200, data: c, message: '成功加入挑战!加油💪' }
    }
  }
]
