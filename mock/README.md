# Mock 数据使用说明

## 启动项目

```bash
npm run dev
```

项目启动后会自动加载 mock 数据，无需后端服务。

## 测试账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | 123456 |
| 教师 | teacher | 123456 |
| 学生 | student | 123456 |

## Mock 数据模块

| 文件 | 说明 |
|------|------|
| user.js | 用户登录、用户管理 |
| dashboard.js | 数据看板统计 |
| department.js | 院系班级管理 |
| dict.js | 字典管理 |
| sportTask.js | 运动任务管理 |
| sportClock.js | 运动打卡、违规、排行榜 |
| health.js | 健康档案、体测管理 |
| integral.js | 积分管理 |
| notice.js | 消息通知 |
| knowledge.js | 健康知识文章 |

## 关闭 Mock

如需连接真实后端服务，修改 `vite.config.js`:

```js
viteMockServe({
  mockPath: 'mock',
  enable: false  // 改为 false
})
```

或修改 `.env.development` 文件中的 `VITE_BASE_URL`。
