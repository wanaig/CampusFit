export default [
  {
    url: '/api/notice/list',
    method: 'get',
    response: ({ query }) => {
      const page = Number(query.page) || 1
      const pageSize = Number(query.pageSize) || 10
      const list = [
        { id: 1, title: '关于开展2024年春季运动会的通知', content: '各位同学，学校将于2024年4月15日举办春季运动会，请积极报名参加。', type: 'activity', sender: '体育部', isRead: false, createTime: '2024-06-15 10:00:00' },
        { id: 2, title: '运动打卡规则调整通知', content: '自即日起，运动打卡时间调整为每天6:00-22:00，请同学们合理安排时间。', type: 'rule', sender: '教务处', isRead: false, createTime: '2024-06-14 15:00:00' },
        { id: 3, title: '体测成绩已发布', content: '2024年春季体测成绩已发布，请同学们登录系统查看。', type: 'test', sender: '体育部', isRead: true, createTime: '2024-06-13 09:00:00' },
        { id: 4, title: '运动积分兑换活动', content: '本周六下午2点-5点在体育馆举办积分兑换活动，可兑换运动装备。', type: 'activity', sender: '学生会', isRead: true, createTime: '2024-06-12 14:00:00' },
        { id: 5, title: '健康讲座通知', content: '本周五晚上7点在图书馆报告厅举办运动健康讲座，欢迎参加。', type: 'health', sender: '校医院', isRead: false, createTime: '2024-06-11 16:00:00' },
        { id: 6, title: '系统维护通知', content: '系统将于本周日凌晨2点-6点进行维护升级，届时将无法访问。', type: 'system', sender: '信息中心', isRead: true, createTime: '2024-06-10 11:00:00' },
        { id: 7, title: '运动打卡异常处理', content: '近期发现部分同学打卡异常，请确保打卡时定位准确、照片清晰。', type: 'rule', sender: '教务处', isRead: true, createTime: '2024-06-09 10:00:00' },
        { id: 8, title: '暑假运动计划征集', content: '现征集暑假运动计划，请各班级组织同学提交运动方案。', type: 'activity', sender: '体育部', isRead: false, createTime: '2024-06-08 09:00:00' }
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
    url: '/api/notice',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '发送成功'
      }
    }
  },
  {
    url: '/api/notice/:id',
    method: 'delete',
    response: () => {
      return {
        code: 200,
        message: '删除成功'
      }
    }
  },
  {
    url: '/api/notice/:id',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          id: 1,
          title: '关于开展2024年春季运动会的通知',
          content: '各位同学，学校将于2024年4月15日举办春季运动会，请积极报名参加。运动会项目包括：100米、200米、400米、800米、1500米、跳远、跳高、铅球、标枪等。报名截止日期为4月10日。',
          type: 'activity',
          sender: '体育部',
          isRead: false,
          createTime: '2024-06-15 10:00:00'
        }
      }
    }
  },
  {
    url: '/api/notice/read/:id',
    method: 'put',
    response: () => {
      return {
        code: 200,
        message: '已读'
      }
    }
  }
]
