export default [
  {
    url: '/api/system/dict/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = [
        { id: 1, dictType: 'user_status', dictLabel: '正常', dictValue: '1', status: 1, sort: 1 },
        { id: 2, dictType: 'user_status', dictLabel: '禁用', dictValue: '0', status: 1, sort: 2 },
        { id: 3, dictType: 'user_role', dictLabel: '管理员', dictValue: 'admin', status: 1, sort: 1 },
        { id: 4, dictType: 'user_role', dictLabel: '教师', dictValue: 'teacher', status: 1, sort: 2 },
        { id: 5, dictType: 'user_role', dictLabel: '学生', dictValue: 'student', status: 1, sort: 3 },
        { id: 6, dictType: 'clock_status', dictLabel: '待审核', dictValue: '0', status: 1, sort: 1 },
        { id: 7, dictType: 'clock_status', dictLabel: '已通过', dictValue: '1', status: 1, sort: 2 },
        { id: 8, dictType: 'clock_status', dictLabel: '已驳回', dictValue: '2', status: 1, sort: 3 },
        { id: 9, dictType: 'health_level', dictLabel: '优秀', dictValue: 'excellent', status: 1, sort: 1 },
        { id: 10, dictType: 'health_level', dictLabel: '良好', dictValue: 'good', status: 1, sort: 2 },
        { id: 11, dictType: 'health_level', dictLabel: '及格', dictValue: 'pass', status: 1, sort: 3 },
        { id: 12, dictType: 'health_level', dictLabel: '不及格', dictValue: 'fail', status: 1, sort: 4 }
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
    url: '/api/system/dict/typeList',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: ['user_status', 'user_role', 'clock_status', 'health_level']
      }
    }
  },
  {
    url: '/api/system/dict/type/:type',
    method: 'get',
    response: ({ query }) => {
      const type = query.type || 'user_status'
      const dictMap = {
        user_status: [
          { dictLabel: '正常', dictValue: '1' },
          { dictLabel: '禁用', dictValue: '0' }
        ],
        user_role: [
          { dictLabel: '管理员', dictValue: 'admin' },
          { dictLabel: '教师', dictValue: 'teacher' },
          { dictLabel: '学生', dictValue: 'student' }
        ],
        clock_status: [
          { dictLabel: '待审核', dictValue: '0' },
          { dictLabel: '已通过', dictValue: '1' },
          { dictLabel: '已驳回', dictValue: '2' }
        ],
        health_level: [
          { dictLabel: '优秀', dictValue: 'excellent' },
          { dictLabel: '良好', dictValue: 'good' },
          { dictLabel: '及格', dictValue: 'pass' },
          { dictLabel: '不及格', dictValue: 'fail' }
        ]
      }
      return {
        code: 200,
        data: dictMap[type] || []
      }
    }
  },
  {
    url: '/api/system/dict',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/system/dict',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/system/dict/:id',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '删除成功'
      }
    }
  }
]
