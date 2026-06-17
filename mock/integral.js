export default [
  {
    url: '/api/integral/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 30; i++) {
        list.push({
          id: i,
          userId: i,
          username: `student${i}`,
          realName: `学生${i}`,
          deptName: `班级${(i % 5) + 1}`,
          totalIntegral: 500 + (i * 50),
          usedIntegral: 100 + (i * 10),
          availableIntegral: 400 + (i * 40),
          level: i % 4 === 0 ? '金牌' : i % 4 === 1 ? '银牌' : i % 4 === 2 ? '铜牌' : '普通',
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
    url: '/api/integral/detail/:id',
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
          totalIntegral: 550,
          usedIntegral: 110,
          availableIntegral: 440,
          level: '银牌',
          records: [
            { id: 1, type: 'earn', amount: 10, reason: '完成晨跑任务', createTime: '2024-06-15 07:30:00' },
            { id: 2, type: 'earn', amount: 5, reason: '完成仰卧起坐任务', createTime: '2024-06-14 18:00:00' },
            { id: 3, type: 'use', amount: 50, reason: '兑换运动装备', createTime: '2024-06-10 14:00:00' }
          ]
        }
      }
    }
  },
  {
    url: '/api/integral',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '积分增加成功'
      }
    }
  },
  {
    url: '/api/integral/deduct',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '积分扣除成功'
      }
    }
  },
  {
    url: '/api/integral/stats',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          totalUsers: 150,
          totalIntegral: 75000,
          averageIntegral: 500,
          topIntegral: 1200
        }
      }
    }
  },
  {
    url: '/api/integral/ranking',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          { rank: 1, userId: 5, realName: '学生5', deptName: '班级1', totalIntegral: 1200, level: '金牌' },
          { rank: 2, userId: 12, realName: '学生12', deptName: '班级2', totalIntegral: 1150, level: '金牌' },
          { rank: 3, userId: 8, realName: '学生8', deptName: '班级3', totalIntegral: 1080, level: '金牌' },
          { rank: 4, userId: 20, realName: '学生20', deptName: '班级4', totalIntegral: 1020, level: '金牌' },
          { rank: 5, userId: 15, realName: '学生15', deptName: '班级1', totalIntegral: 980, level: '银牌' },
          { rank: 6, userId: 3, realName: '学生3', deptName: '班级2', totalIntegral: 950, level: '银牌' },
          { rank: 7, userId: 25, realName: '学生25', deptName: '班级3', totalIntegral: 900, level: '银牌' },
          { rank: 8, userId: 18, realName: '学生18', deptName: '班级4', totalIntegral: 880, level: '银牌' },
          { rank: 9, userId: 7, realName: '学生7', deptName: '班级5', totalIntegral: 850, level: '银牌' },
          { rank: 10, userId: 30, realName: '学生30', deptName: '班级1', totalIntegral: 820, level: '银牌' }
        ]
      }
    }
  }
]
