# 微信小程序云服务迁移到自有API服务器

## 概述

本项目已成功将微信云开发服务迁移到自有API服务器架构。所有原来的云函数调用都已替换为HTTP API调用。

## 迁移完成状态

✅ **已完成的迁移工作：**
- 移除了 `wx.cloud.init()` 初始化
- 替换了所有 `wx.cloud.callFunction()` 调用（8个云函数）
- 替换了 `wx.cloud.uploadFile()` 文件上传
- 创建了完整的API服务工具类
- 添加了Mock数据支持
- 创建了API测试页面
- 更新了所有相关页面的代码

✅ **已替换的页面：**
- `pages/index/index.js` - 首页（3个云函数调用）
- `pages/history/index.js` - 历史页面（1个云函数调用）
- `pages/user/index.js` - 用户页面（3个云函数调用）
- `pages/userName/index.js` - 用户名编辑页面（1个云函数调用）
- `pages/rankings/index.js` - 排行榜页面（2个云函数调用）
- `pages/playPast/index.js` - 过往游戏页面（3个云函数调用）
- `app.js` - 应用入口（1个云函数调用）

✅ **新增的文件：**
- `utils/api.js` - API服务工具类
- `config/api.js` - API配置文件
- `pages/apiTest/` - API测试页面

## 主要变更

### 1. 移除的云服务依赖
- ✅ 移除了 `wx.cloud.init()` 初始化
- ✅ 替换了所有 `wx.cloud.callFunction()` 调用
- ✅ 替换了 `wx.cloud.uploadFile()` 文件上传

### 2. 新增的文件结构
```
miniprogram/
├── utils/
│   └── api.js              # API服务工具类
├── config/
│   └── api.js              # API配置文件
└── ...
```

### 3. API端点映射

| 原云函数名 | 新API端点 | 功能描述 |
|-----------|----------|----------|
| initUserInfo | /user/init | 初始化用户信息 |
| updateUser | /user/update | 更新用户信息 |
| getUserInvited | /user/invited | 获取邀请的用户 |
| getBlossom | /blossom/list | 获取题目历史 |
| initTodayBlossom | /blossom/today | 获取今日题目 |
| updateUserBlossom | /blossom/submit | 提交答题结果 |
| initTodayRank | /rank/today | 获取排行榜 |
| bindInviteUser | /invite/bind | 绑定邀请关系 |
| - | /upload/file | 文件上传 |

## 配置说明

### API配置 (`miniprogram/config/api.js`)
```javascript
module.exports = {
  development: {
    baseUrl: 'https://dev-api.your-domain.com/api',
    mockMode: true,    // 开发阶段使用mock数据
    timeout: 10000
  },
  production: {
    baseUrl: 'https://api.your-domain.com/api',
    mockMode: false,   // 生产环境使用真实API
    timeout: 10000
  },
  current: 'development'  // 当前使用的环境
}
```

### Mock模式
- 当 `mockMode: true` 时，所有API调用返回预设的mock数据
- 当 `mockMode: false` 时，发起真实的HTTP请求

## 快速开始

### 立即测试
1. 打开微信开发者工具
2. 导入项目
3. 编译运行
4. 访问 "API测试" 页面（在app.json中已配置）
5. 点击 "测试所有API" 按钮
6. 查看测试结果，所有API都应该返回mock数据

### 如果遇到错误
1. 打开微信开发者工具的控制台
2. 查看错误信息
3. 在API测试页面点击"查看调试日志"
4. 点击"检查缓存"查看缓存状态
5. 如果数据异常，点击"清除缓存"重新开始

### 切换到生产环境
1. 修改 `miniprogram/config/api.js`：
   ```javascript
   current: 'production'  // 从 'development' 改为 'production'
   ```
2. 更新生产环境的API地址：
   ```javascript
   production: {
     baseUrl: 'https://your-api-server.com/api',  // 你的API服务器地址
     mockMode: false,
     timeout: 10000
   }
   ```

## 使用方法

### 1. 开发阶段
1. 确保 `config/api.js` 中 `current: 'development'`
2. 确保 `development.mockMode: true`
3. 直接运行小程序，所有功能使用mock数据

### 2. 部署到生产环境
1. 修改 `config/api.js` 中 `current: 'production'`
2. 确保 `production.baseUrl` 指向你的API服务器
3. 确保 `production.mockMode: false`

### 3. API调用示例
```javascript
const apiService = require('../../utils/api.js');

// 获取用户信息
apiService.initUserInfo({
  created_at: app.getCurrentFormattedTime()
}).then(res => {
  console.log('用户信息:', res.data);
}).catch(err => {
  console.error('获取用户信息失败:', err);
});
```

## 需要实现的后端API

### 1. 用户相关API

#### POST /user/init
初始化用户信息
```json
// 请求
{
  "created_at": "2024-01-01 10:00:00"
}

// 响应
{
  "_id": "user_001",
  "openid": "openid_123",
  "nickname": "用户昵称",
  "avatar": "/images/avatar.png",
  "golden_count": 0,
  "silver_count": 0,
  "bronze_count": 0,
  "created_at": "2024-01-01 10:00:00"
}
```

#### POST /user/update
更新用户信息
```json
// 请求
{
  "data": {
    "_id": "user_001",
    "avatar": "new_avatar_url"
  }
}

// 响应
{
  "success": true
}
```

### 2. 题目相关API

#### POST /blossom/today
获取今日题目
```json
// 请求
{
  "published_date": "2024-01-01",
  "user_id": "user_001"
}

// 响应
{
  "todayBlossom": {
    "_id": "blossom_001",
    "published_date": "2024-01-01",
    "center": "A",
    "letters": ["A", "B", "C", "D", "E", "F"],
    "words": ["ABLE", "BEAD", "CAFE"],
    "pangram": "ABCDEF"
  },
  "todayResult": null
}
```

#### POST /blossom/submit
提交答题结果
```json
// 请求
{
  "data": {
    "_id": "result_001",
    "words": ["ABLE", "BEAD"],
    "rank_score": 85,
    "blossom_id": "blossom_001",
    "user_id": "user_001",
    "updated_at": "2024-01-01 10:30:00",
    "published_date": "2024-01-01"
  }
}

// 响应
{
  "saveResultId": "result_001",
  "myRank": 3,
  "rankResult": [...]
}
```

### 3. 排行榜API

#### POST /rank/today
获取排行榜
```json
// 请求
{
  "pageNo": 1,
  "pageSize": 10,
  "blossomId": "blossom_001",
  "justFriend": false,
  "fromUserId": "user_001"
}

// 响应
[
  {
    "_id": "rank_001",
    "user_id": "user_001",
    "rank_score": 95,
    "user_avatar": "/images/avatar1.png",
    "user_nickname": "Player One",
    "rank_num": 1,
    "published_date": "2024-01-01"
  }
]
```

### 4. 文件上传API

#### POST /upload/file
文件上传
```json
// 响应
{
  "fileId": "file_001",
  "url": "https://your-cdn.com/files/file_001.jpg"
}
```

## 注意事项

1. **认证机制**: 需要实现用户认证，可以通过微信登录获取openid
2. **错误处理**: 所有API都应该有统一的错误处理格式
3. **数据库设计**: 需要设计对应的数据库表结构
4. **文件存储**: 需要实现文件上传和存储服务
5. **性能优化**: 考虑缓存、分页等性能优化措施

## 测试

当前所有功能都可以在mock模式下正常运行，用于测试UI和交互逻辑。

## 部署检查清单

### 上线前检查
- [ ] 确认 `config/api.js` 中 `current: 'production'`
- [ ] 确认生产环境API地址正确
- [ ] 确认 `mockMode: false`
- [ ] 测试所有API端点是否正常工作
- [ ] 确认用户认证机制已实现
- [ ] 确认文件上传服务已部署
- [ ] 确认数据库已正确配置
- [ ] 进行完整的功能测试

### 可选清理工作
- [ ] 删除 `cloudfunctions/` 目录（如不再需要）
- [ ] 删除 `pages/apiTest/` 测试页面（生产环境）
- [ ] 移除 `project.config.json` 中的云开发配置

## 技术支持

如果在迁移过程中遇到问题，请检查：
1. 浏览器控制台的错误信息
2. API测试页面的日志输出
3. 网络请求是否正常发送
4. API服务器的响应格式是否正确
