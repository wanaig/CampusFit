export default [
  {
    url: '/api/sport/clock/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 40; i++) {
        list.push({
          id: i,
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          deptName: `班级${(i % 5) + 1}`,
          taskId: 1,
          taskTitle: '晨跑3公里',
          clockTime: '2024-06-15 07:30:00',
          location: '学校操场',
          distance: 3.2,
          duration: 25,
          calories: 280,
          imageUrl: '',
          status: i % 4 === 0 ? 0 : i % 4 === 1 ? 1 : i % 4 === 2 ? 2 : 1,
          auditTime: i % 4 !== 0 ? '2024-06-15 09:00:00' : '',
          auditUser: i % 4 !== 0 ? 'admin' : ''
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
    url: '/api/sport/clock/:id',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          id: 1,
          userId: 1,
          username: 'student1',
          realName: '学生1',
          deptName: '班级1',
          taskId: 1,
          taskTitle: '晨跑3公里',
          clockTime: '2024-06-15 07:30:00',
          location: '学校操场',
          distance: 3.2,
          duration: 25,
          calories: 280,
          imageUrl: '',
          status: 1,
          auditTime: '2024-06-15 09:00:00',
          auditUser: 'admin'
        }
      }
    }
  },
  {
    url: '/api/sport/clock/audit/:id',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '审核成功'
      }
    }
  },
  {
    url: '/api/sport/clock/batchAudit',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '批量审核成功'
      }
    }
  },
  {
    url: '/api/sport/clock/export',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '导出成功'
      }
    }
  },
  {
    url: '/api/sport/violation/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 15; i++) {
        list.push({
          id: i,
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          deptName: `班级${(i % 5) + 1}`,
          clockId: i,
          violationType: i % 3 === 0 ? 'location' : i % 3 === 1 ? 'photo' : 'time',
          violationReason: i % 3 === 0 ? '打卡地点不在范围内' : i % 3 === 1 ? '照片不符合要求' : '打卡时间异常',
          handleStatus: i % 2 === 0 ? 0 : 1,
          handleTime: i % 2 !== 0 ? '2024-06-15 10:00:00' : '',
          handleUser: i % 2 !== 0 ? 'admin' : '',
          createTime: '2024-06-15 07:30:00'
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
    url: '/api/sport/violation/handle/:id',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '处理成功'
      }
    }
  },
  {
    url: '/api/sport/clock/ranking',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { rank: 1, userId: 5, realName: '学生5', deptName: '班级1', totalDistance: 120.5, totalDuration: 960, totalCalories: 12000 },
          { rank: 2, userId: 12, realName: '学生12', deptName: '班级2', totalDistance: 115.2, totalDuration: 920, totalCalories: 11500 },
          { rank: 3, userId: 8, realName: '学生8', deptName: '班级3', totalDistance: 108.8, totalDuration: 870, totalCalories: 10800 },
          { rank: 4, userId: 20, realName: '学生20', deptName: '班级4', totalDistance: 102.3, totalDuration: 820, totalCalories: 10200 },
          { rank: 5, userId: 15, realName: '学生15', deptName: '班级1', totalDistance: 98.7, totalDuration: 790, totalCalories: 9800 },
          { rank: 6, userId: 3, realName: '学生3', deptName: '班级2', totalDistance: 95.2, totalDuration: 760, totalCalories: 9500 },
          { rank: 7, userId: 25, realName: '学生25', deptName: '班级3', totalDistance: 90.8, totalDuration: 730, totalCalories: 9000 },
          { rank: 8, userId: 18, realName: '学生18', deptName: '班级4', totalDistance: 88.5, totalDuration: 710, totalCalories: 8800 },
          { rank: 9, userId: 7, realName: '学生7', deptName: '班级5', totalDistance: 85.2, totalDuration: 680, totalCalories: 8500 },
          { rank: 10, userId: 30, realName: '学生30', deptName: '班级1', totalDistance: 82.0, totalDuration: 660, totalCalories: 8200 }
        ]
      }
    }
  },
  {
    url: '/api/sport/clock/stats',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          todayClocks: 156,
          totalClocks: 2890,
          pendingAudits: 23,
          violationCount: 15
        }
      }
    }
  }
]
