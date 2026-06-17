const TYPE_META = {
  run: { name: '跑步', icon: '🏃‍♀️', caloriePerMin: 9 },
  ride: { name: '骑行', icon: '🚴‍♀️', caloriePerMin: 7 },
  yoga: { name: '瑜伽', icon: '🧘‍♀️', caloriePerMin: 4 },
  swim: { name: '游泳', icon: '🏊‍♀️', caloriePerMin: 10 },
  dance: { name: '舞蹈', icon: '💃', caloriePerMin: 6 },
  jump: { name: '跳绳', icon: '🤸‍♀️', caloriePerMin: 11 },
  ball: { name: '球类', icon: '⚽', caloriePerMin: 8 },
  gym: { name: '健身', icon: '🏋️', caloriePerMin: 7 }
}

const getTypeName = (type) => TYPE_META[type]?.name || '运动'
const getTypeIcon = (type) => TYPE_META[type]?.icon || '🏃'
const calcCalories = (type, duration, distance) => {
  const base = (TYPE_META[type]?.caloriePerMin || 7) * (Number(duration) || 0)
  const distBonus = (Number(distance) || 0) * 30
  return Math.round(base + distBonus)
}

const globalUserCheckins = [
  { id: 1, type: 'run', title: '晨跑 · 校园绿道', icon: '🏃‍♀️', time: '今天 07:30', duration: '35 min', distance: '4.2 km', location: '校园绿道', calories: 320, feeling: '今天状态不错' },
  { id: 2, type: 'ball', title: '篮球 · 体育馆A', icon: '⚽', time: '昨天 16:00', duration: '60 min', distance: null, location: '体育馆A', calories: 480, feeling: '和队友配合默契' },
  { id: 3, type: 'yoga', title: '瑜伽拉伸 · 宿舍', icon: '🧘‍♀️', time: '昨天 21:00', duration: '20 min', distance: null, location: '宿舍', calories: 85, feeling: '睡前放松' },
  { id: 4, type: 'swim', title: '游泳 · 校游泳馆', icon: '🏊‍♀️', time: '前天 15:30', duration: '45 min', distance: '1.5 km', location: '校游泳馆', calories: 390, feeling: '游了 30 圈' }
]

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
    url: '/api/sport/clock/my',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: globalUserCheckins
      }
    }
  },
  {
    url: '/api/sport/clock',
    method: 'post',
    response: ({ body }) => {
      const record = {
        id: Date.now(),
        userId: 3,
        username: 'student',
        realName: '李同学',
        deptName: '计算机2301班',
        type: body?.type || 'run',
        title: getTypeName(body?.type) + ' · ' + (body?.location || '运动地点'),
        icon: getTypeIcon(body?.type),
        time: '刚刚',
        duration: (body?.duration || 0) + ' min',
        distance: body?.distance ? body.distance + ' km' : null,
        location: body?.location || '',
        calories: calcCalories(body?.type, body?.duration, body?.distance),
        feeling: body?.feeling || ''
      }
      globalUserCheckins.unshift(record)
      return {
        code: 200,
        data: record,
        message: '打卡成功'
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
