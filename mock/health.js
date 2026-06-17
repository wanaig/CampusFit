export default [
  {
    url: '/api/health/archive/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 35; i++) {
        list.push({
          id: i,
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          gender: i % 2 === 0 ? '男' : '女',
          age: 20 + (i % 3),
          height: 165 + (i % 15),
          weight: 55 + (i % 20),
          bmi: (20 + (i % 5)).toFixed(1),
          bloodPressure: `${110 + (i % 20)}/${70 + (i % 10)}`,
          heartRate: 65 + (i % 20),
          vision: i % 3 === 0 ? '4.8' : '5.0',
          allergyHistory: i % 5 === 0 ? '花粉过敏' : '无',
          diseaseHistory: i % 7 === 0 ? '哮喘' : '无',
          updateTime: '2024-06-15 10:00:00'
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
    url: '/api/health/archive/:id',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          id: 1,
          userId: 1,
          username: 'student1',
          realName: '学生1',
          gender: '男',
          age: 21,
          height: 175,
          weight: 68,
          bmi: '22.2',
          bloodPressure: '120/80',
          heartRate: 72,
          vision: '5.0',
          allergyHistory: '无',
          diseaseHistory: '无',
          updateTime: '2024-06-15 10:00:00'
        }
      }
    }
  },
  {
    url: '/api/health/archive',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/health/archive',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/health/physical/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 30; i++) {
        const totalScore = 60 + (i % 40)
        list.push({
          id: i,
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          deptName: `班级${(i % 5) + 1}`,
          testDate: '2024-06-10',
          height: 165 + (i % 15),
          weight: 55 + (i % 20),
          vitalCapacity: 3000 + (i % 1000),
          vitalCapacityScore: 60 + (i % 40),
          run50m: (7 + (i % 3)).toFixed(1),
          run50mScore: 60 + (i % 40),
          sitAndReach: 10 + (i % 20),
          sitAndReachScore: 60 + (i % 40),
          pullUp: i % 2 === 0 ? 10 + (i % 15) : 0,
          pullUpScore: i % 2 === 0 ? 60 + (i % 40) : 0,
          run1000m: i % 2 === 0 ? (240 + (i % 60)) : 0,
          run1000mScore: i % 2 === 0 ? 60 + (i % 40) : 0,
          totalScore: totalScore,
          level: totalScore >= 90 ? '优秀' : totalScore >= 80 ? '良好' : totalScore >= 60 ? '及格' : '不及格'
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
    url: '/api/health/physical',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/health/physical',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/health/physical/export',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '导出成功'
      }
    }
  },
  {
    url: '/api/health/warning/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = [
        { id: 1, userId: 1, realName: '学生1', type: 'bmi', value: '28.5', level: '偏胖', warningTime: '2024-06-15 10:00:00' },
        { id: 2, userId: 5, realName: '学生5', type: 'vision', value: '4.2', level: '视力低下', warningTime: '2024-06-15 10:00:00' },
        { id: 3, userId: 12, realName: '学生12', type: 'bloodPressure', value: '145/95', level: '高血压', warningTime: '2024-06-15 10:00:00' },
        { id: 4, userId: 18, realName: '学生18', type: 'heartRate', value: '105', level: '心率过快', warningTime: '2024-06-15 10:00:00' },
        { id: 5, userId: 25, realName: '学生25', type: 'physical', value: '45', level: '体测不及格', warningTime: '2024-06-15 10:00:00' }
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
  }
]
