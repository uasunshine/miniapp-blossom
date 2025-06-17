// API配置和HTTP请求工具类
const debug = require('./debug.js');

// API端点配置
const API_ENDPOINTS = {
  // 用户相关
  initUserInfo: '/user/init',
  updateUser: '/user/update',
  getUserInvited: '/user/invited',
  
  // 题目相关
  getBlossom: '/blossom/list',
  initTodayBlossom: '/blossom/today',
  updateUserBlossom: '/blossom/submit',
  
  // 排行榜相关
  initTodayRank: '/rank/today',
  
  // 邀请相关
  bindInviteUser: '/invite/bind',
  
  // 文件上传
  uploadFile: '/upload/file'
};

// Mock数据
const MOCK_DATA = {
  initUserInfo: {
    _id: 'mock_user_001',
    openid: 'mock_openid_123',
    nickname: 'Mock User',
    avatar: '/images/default_avatar.png',
    golden_count: 5,
    silver_count: 3,
    bronze_count: 2,
    created_at: '2024-01-01 10:00:00'
  },
  
  getBlossom: [
    {
      _id: 'blossom_001',
      published_date: '2024-01-15',
      center: 'A',
      letters: ['A', 'B', 'C', 'D', 'E', 'F'],
      words: ['ABLE', 'BEAD', 'CAFE', 'DEAF', 'FACE'],
      pangram: 'ABCDEF',
      rank_score: 85
    },
    {
      _id: 'blossom_002',
      published_date: '2024-01-14',
      center: 'O',
      letters: ['O', 'R', 'D', 'S', 'T', 'Y'],
      words: ['WORD', 'STORY', 'DOOR', 'SORT', 'TOYS'],
      pangram: 'STORDY',
      rank_score: 92
    }
  ],
  
  initTodayBlossom: {
    todayBlossom: {
      _id: 'blossom_today',
      published_date: new Date().toISOString().split('T')[0],
      center: 'A',
      letters: ['A', 'B', 'C', 'D', 'E', 'F'],
      words: ['ABLE', 'BEAD', 'CAFE', 'DEAF', 'FACE', 'BABE', 'FADE', 'BEEF', 'FEED', 'DEED', 'CEDE', 'FACED'],
      pangram: 'ABCDEF'
    },
    todayResult: null
  },
  
  initTodayRank: [
    {
      _id: 'rank_001',
      user_id: 'user_001',
      rank_score: 95,
      user_avatar: '/images/avatar1.png',
      user_nickname: 'Player One',
      rank_num: 1,
      published_date: new Date().toISOString().split('T')[0]
    },
    {
      _id: 'rank_002',
      user_id: 'user_002', 
      rank_score: 88,
      user_avatar: '/images/avatar2.png',
      user_nickname: 'Player Two',
      rank_num: 2,
      published_date: new Date().toISOString().split('T')[0]
    }
  ],
  
  getUserInvited: [
    {
      _id: 'invited_001',
      nickname: 'Friend One',
      avatar: '/images/friend1.png',
      golden_count: 2,
      silver_count: 4,
      bronze_count: 1
    }
  ],
  
  updateUserBlossom: {
    saveResultId: 'result_001',
    myRank: 3,
    rankResult: [
      {
        user_id: 'user_001',
        rank_score: 95,
        user_avatar: '/images/avatar1.png',
        user_nickname: 'Top Player',
        rank_num: 1
      }
    ]
  }
};

// HTTP请求工具类
class ApiService {
  constructor() {
    // 延迟获取app配置，避免初始化时app未准备好
    this.baseUrl = null;
    this.mockMode = null;
  }

  // 获取配置信息
  getConfig() {
    if (this.baseUrl === null || this.mockMode === null) {
      try {
        const app = getApp();
        if (app && app.globalData) {
          this.baseUrl = app.globalData.apiBaseUrl;
          this.mockMode = app.globalData.mockMode;
          debug.info(`API配置获取成功: ${this.baseUrl}, mock: ${this.mockMode}`);
        } else {
          // 如果app还没准备好，使用默认配置
          debug.warn('App not ready, using default config');
          this.baseUrl = 'https://dev-api.your-domain.com/api';
          this.mockMode = true;
        }
      } catch (e) {
        debug.error(`Failed to get app config: ${e.message}`);
        // 使用默认配置
        this.baseUrl = 'https://dev-api.your-domain.com/api';
        this.mockMode = true;
      }
    }
    return {
      baseUrl: this.baseUrl,
      mockMode: this.mockMode
    };
  }

  // 通用请求方法
  request(options) {
    return new Promise((resolve, reject) => {
      const config = this.getConfig();
      debug.info(`API请求: ${options.url}, mock模式: ${config.mockMode}`);

      // 如果是mock模式，返回mock数据
      if (config.mockMode) {
        setTimeout(() => {
          const mockKey = this.getMockKey(options.url);
          if (MOCK_DATA[mockKey]) {
            debug.info(`返回Mock数据: ${mockKey}`);
            const response = { data: MOCK_DATA[mockKey] };

            // 验证特定API的响应数据
            if (mockKey === 'initTodayBlossom' && response.data.todayBlossom) {
              debug.validateBlossomData(response.data.todayBlossom, `Mock-${mockKey}`);
            }

            resolve(response);
          } else {
            debug.warn(`未找到Mock数据: ${mockKey}`);
            resolve({ data: null });
          }
        }, 500); // 模拟网络延迟
        return;
      }

      // 真实API请求
      debug.info(`发起真实API请求: ${config.baseUrl + options.url}`);
      wx.request({
        url: config.baseUrl + options.url,
        method: options.method || 'POST',
        data: options.data || {},
        header: {
          'Content-Type': 'application/json',
          // 添加认证头等
          ...options.header
        },
        success: (res) => {
          if (res.statusCode === 200) {
            debug.info(`API请求成功: ${options.url}`);
            resolve(res);
          } else {
            debug.error(`API请求失败: ${options.url}, 状态码: ${res.statusCode}`);
            reject(new Error(`API Error: ${res.statusCode}`));
          }
        },
        fail: (err) => {
          debug.error(`API请求失败: ${options.url}, 错误: ${err.message || err}`);
          reject(err);
        }
      });
    });
  }

  // 从URL获取mock数据的key
  getMockKey(url) {
    const endpoint = Object.keys(API_ENDPOINTS).find(key => 
      API_ENDPOINTS[key] === url
    );
    return endpoint;
  }

  // 用户相关API
  initUserInfo(data) {
    return this.request({
      url: API_ENDPOINTS.initUserInfo,
      data: data
    });
  }

  updateUser(data) {
    return this.request({
      url: API_ENDPOINTS.updateUser,
      data: data
    });
  }

  getUserInvited(data) {
    return this.request({
      url: API_ENDPOINTS.getUserInvited,
      data: data
    });
  }

  // 题目相关API
  getBlossom(data) {
    return this.request({
      url: API_ENDPOINTS.getBlossom,
      data: data
    });
  }

  initTodayBlossom(data) {
    return this.request({
      url: API_ENDPOINTS.initTodayBlossom,
      data: data
    });
  }

  updateUserBlossom(data) {
    return this.request({
      url: API_ENDPOINTS.updateUserBlossom,
      data: data
    });
  }

  // 排行榜API
  initTodayRank(data) {
    return this.request({
      url: API_ENDPOINTS.initTodayRank,
      data: data
    });
  }

  // 邀请相关API
  bindInviteUser(data) {
    return this.request({
      url: API_ENDPOINTS.bindInviteUser,
      data: data
    });
  }

  // 文件上传
  uploadFile(filePath) {
    return new Promise((resolve, reject) => {
      const config = this.getConfig();

      if (config.mockMode) {
        // Mock文件上传
        setTimeout(() => {
          resolve({
            data: {
              fileId: `mock_file_${Date.now()}`,
              url: filePath // 在mock模式下直接返回本地路径
            }
          });
        }, 1000);
        return;
      }

      wx.uploadFile({
        url: config.baseUrl + API_ENDPOINTS.uploadFile,
        filePath: filePath,
        name: 'file',
        success: (res) => {
          try {
            const data = JSON.parse(res.data);
            resolve({ 'data': data.data });
          } catch (e) {
            reject(new Error('Upload response parse error'));
          }
        },
        fail: reject
      });
    });
  }
}

// 导出API服务实例
module.exports = new ApiService();
