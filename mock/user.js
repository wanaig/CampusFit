const USERS = {
  admin: {
    id: 1,
    username: 'admin',
    realName: '管理员',
    role: 'admin',
    deptName: '系统管理部',
    avatar: ''
  },
  teacher: {
    id: 2,
    username: 'teacher',
    realName: '张老师',
    role: 'teacher',
    deptName: '体育教学部',
    avatar: ''
  },
  student: {
    id: 3,
    username: 'student',
    realName: '李同学',
    role: 'student',
    deptName: '计算机2301班',
    avatar: ''
  }
}

const extractRole = (headers) => {
  const auth = headers?.authorization || headers?.Authorization || ''
  if (typeof auth !== 'string') return null
  const match = auth.match(/mock-token-(admin|teacher|student)-/)
  return match ? match[1] : null
}

export default [
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }) => {
      const { username, password } = body
      if (username === 'admin' && password === '123456') {
        return {
          code: 200,
          data: {
            token: 'mock-token-admin-123456',
            user: USERS.admin
          },
          message: '登录成功'
        }
      }
      if (username === 'teacher' && password === '123456') {
        return {
          code: 200,
          data: {
            token: 'mock-token-teacher-123456',
            user: USERS.teacher
          },
          message: '登录成功'
        }
      }
      if (username === 'student' && password === '123456') {
        return {
          code: 200,
          data: {
            token: 'mock-token-student-123456',
            user: USERS.student
          },
          message: '登录成功'
        }
      }
      return {
        code: 401,
        message: '用户名或密码错误'
      }
    }
  },
  {
    url: '/api/auth/register',
    method: 'post',
    response: ({ body }) => {
      const { username, password, realName, role } = body || {}
      if (!username || !password) {
        return { code: 400, message: '用户名或密码不能为空' }
      }
      if (username.length < 3) {
        return { code: 400, message: '用户名至少 3 个字符' }
      }
      if (password.length < 6) {
        return { code: 400, message: '密码至少 6 位' }
      }
      if (['admin', 'teacher', 'student'].includes(username)) {
        return { code: 400, message: '该用户名已被占用' }
      }
      const safeRole = role === 'teacher' ? 'teacher' : 'student'
      return {
        code: 200,
        data: {
          token: `mock-token-${safeRole}-${Date.now()}`,
          user: {
            id: 1000 + Math.floor(Math.random() * 9000),
            username,
            realName: realName || username,
            role: safeRole,
            deptName: safeRole === 'teacher' ? '体育教学部' : '新注册班级',
            avatar: ''
          }
        },
        message: '注册成功'
      }
    }
  },
  {
    url: '/api/auth/logout',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '退出成功'
      }
    }
  },
  {
    url: '/api/auth/info',
    method: 'get',
    response: ({ headers }) => {
      const role = extractRole(headers) || 'admin'
      const user = USERS[role] || USERS.admin
      return {
        code: 200,
        data: {
          user,
          roles: [user.role]
        }
      }
    }
  },
  {
    url: '/api/auth/changePassword',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '密码修改成功'
      }
    }
  },
  {
    url: '/api/system/user/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = []
      for (let i = 1; i <= 50; i++) {
        list.push({
          id: i,
          username: `user${i}`,
          realName: `用户${i}`,
          phone: `1380013800${i % 10}`,
          email: `user${i}@example.com`,
          role: i % 3 === 0 ? 'admin' : i % 3 === 1 ? 'teacher' : 'student',
          deptId: (i % 5) + 1,
          deptName: `班级${(i % 5) + 1}`,
          status: i % 10 === 0 ? 0 : 1,
          createTime: '2024-01-15 10:30:00'
        })
      }
      const start = (page - 1) * pageSize
      const end = start + pageSize
      return {
        code: 200,
        data: {
          list: list.slice(start, end),
          total: 50
        }
      }
    }
  },
  {
    url: '/api/system/user',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/system/user',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/system/user/:id',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '删除成功'
      }
    }
  },
  {
    url: '/api/system/user/batch',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '批量删除成功'
      }
    }
  },
  {
    url: '/api/system/user/resetPassword/:id',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '密码重置成功'
      }
    }
  },
  {
    url: '/api/system/user/status',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '状态更新成功'
      }
    }
  },
  {
    url: '/api/system/user/export',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '导出成功'
      }
    }
  }
]
