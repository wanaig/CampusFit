export default [
  {
    url: '/api/system/department/tree',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: [
          {
            id: 1,
            label: '计算机学院',
            children: [
              { id: 11, label: '计算机科学与技术1班' },
              { id: 12, label: '计算机科学与技术2班' },
              { id: 13, label: '软件工程1班' }
            ]
          },
          {
            id: 2,
            label: '信息工程学院',
            children: [
              { id: 21, label: '信息工程1班' },
              { id: 22, label: '通信工程1班' }
            ]
          },
          {
            id: 3,
            label: '人工智能学院',
            children: [
              { id: 31, label: '人工智能1班' },
              { id: 32, label: '数据科学1班' }
            ]
          }
        ]
      }
    }
  },
  {
    url: '/api/system/department',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '添加成功'
      }
    }
  },
  {
    url: '/api/system/department',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '更新成功'
      }
    }
  },
  {
    url: '/api/system/department/:id',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '删除成功'
      }
    }
  }
]
