// API测试页面
const app = getApp();

Page({
  data: {
    testResults: [],
    testing: false
  },

  onLoad: function() {
    this.addLog('API测试页面加载完成');
    // 测试API服务是否正常初始化
    this.testApiServiceInit();
  },

  // 测试API服务初始化
  testApiServiceInit: function() {
    try {
      const apiService = require('../../utils/api.js');
      const config = apiService.getConfig();
      this.addLog(`✅ API服务初始化成功`);
      this.addLog(`配置: ${JSON.stringify(config)}`);
    } catch (err) {
      this.addLog(`❌ API服务初始化失败: ${err.message}`);
    }
  },

  addLog: function(message) {
    const now = new Date().toLocaleTimeString();
    this.data.testResults.unshift(`[${now}] ${message}`);
    this.setData({
      testResults: this.data.testResults.slice(0, 20) // 只保留最近20条
    });
  },

  // 测试所有API
  testAllApis: function() {
    if (this.data.testing) return;
    
    this.setData({ testing: true });
    this.data.testResults = [];
    this.addLog('开始测试所有API...');

    const apiService = require('../../utils/api.js');
    
    // 测试用户初始化
    this.addLog('测试用户初始化API...');
    apiService.initUserInfo({
      created_at: app.getCurrentFormattedTime()
    }).then(res => {
      this.addLog('✅ 用户初始化成功');
      console.log('用户信息:', res.data);
      
      // 测试获取今日题目
      this.addLog('测试获取今日题目API...');
      return apiService.initTodayBlossom({
        published_date: app.todayDate(),
        user_id: res.data._id
      });
    }).then(res => {
      this.addLog('✅ 获取今日题目成功');
      console.log('今日题目:', res.data);
      
      // 测试获取题目历史
      this.addLog('测试获取题目历史API...');
      return apiService.getBlossom({
        todayDate: app.todayDate(),
        user_id: 'mock_user_001'
      });
    }).then(res => {
      this.addLog('✅ 获取题目历史成功');
      console.log('题目历史:', res.data);
      
      // 测试获取排行榜
      this.addLog('测试获取排行榜API...');
      return apiService.initTodayRank({
        pageNo: 1,
        pageSize: 10,
        blossomId: 'blossom_today'
      });
    }).then(res => {
      this.addLog('✅ 获取排行榜成功');
      console.log('排行榜:', res.data);
      
      // 测试获取邀请用户
      this.addLog('测试获取邀请用户API...');
      return apiService.getUserInvited({
        fromUserId: 'mock_user_001'
      });
    }).then(res => {
      this.addLog('✅ 获取邀请用户成功');
      console.log('邀请用户:', res.data);
      
      // 测试绑定邀请关系
      this.addLog('测试绑定邀请关系API...');
      return apiService.bindInviteUser({
        data: {
          from_user_id: 'user_001',
          to_user_id: 'user_002'
        }
      });
    }).then(res => {
      this.addLog('✅ 绑定邀请关系成功');
      
      // 测试更新用户信息
      this.addLog('测试更新用户信息API...');
      return apiService.updateUser({
        data: {
          _id: 'mock_user_001',
          nickname: '测试用户'
        }
      });
    }).then(res => {
      this.addLog('✅ 更新用户信息成功');
      
      // 测试提交答题结果
      this.addLog('测试提交答题结果API...');
      return apiService.updateUserBlossom({
        data: {
          _id: 'result_001',
          words: ['ABLE', 'BEAD'],
          rank_score: 85,
          blossom_id: 'blossom_today',
          user_id: 'mock_user_001',
          updated_at: app.getCurrentFormattedTime(),
          published_date: app.todayDate()
        }
      });
    }).then(res => {
      this.addLog('✅ 提交答题结果成功');
      this.addLog('🎉 所有API测试完成！');
    }).catch(err => {
      this.addLog('❌ API测试失败: ' + err.message);
      console.error('API测试错误:', err);
    }).finally(() => {
      this.setData({ testing: false });
    });
  },

  // 测试文件上传
  testFileUpload: function() {
    this.addLog('测试文件上传API...');
    const apiService = require('../../utils/api.js');
    
    // 在mock模式下，使用一个假的文件路径
    apiService.uploadFile('/temp/test_image.jpg').then(res => {
      this.addLog('✅ 文件上传成功');
      console.log('上传结果:', res.data);
    }).catch(err => {
      this.addLog('❌ 文件上传失败: ' + err.message);
      console.error('文件上传错误:', err);
    });
  },

  // 清空日志
  clearLogs: function() {
    this.setData({
      testResults: []
    });
  },

  // 检查配置
  checkConfig: function() {
    this.addLog('当前API配置:');
    this.addLog(`Base URL: ${app.globalData.apiBaseUrl}`);
    this.addLog(`Mock Mode: ${app.globalData.mockMode}`);
    this.addLog(`Timeout: ${app.globalData.timeout}ms`);
  },

  // 检查缓存数据
  checkCache: function() {
    this.addLog('检查缓存数据:');

    const todayBlossom = wx.getStorageSync('todayBlossom');
    if (todayBlossom) {
      this.addLog(`todayBlossom存在: ${JSON.stringify(todayBlossom)}`);
      if (todayBlossom.letters && Array.isArray(todayBlossom.letters)) {
        this.addLog(`✅ letters是数组，长度: ${todayBlossom.letters.length}`);
      } else {
        this.addLog(`❌ letters不是数组或不存在`);
      }
    } else {
      this.addLog('todayBlossom缓存为空');
    }

    const todayResult = wx.getStorageSync('todayResult');
    if (todayResult) {
      this.addLog(`todayResult存在: ${JSON.stringify(todayResult)}`);
    } else {
      this.addLog('todayResult缓存为空');
    }
  },

  // 清除缓存
  clearCache: function() {
    wx.removeStorageSync('todayBlossom');
    wx.removeStorageSync('todayResult');
    wx.removeStorageSync('blossomList');
    wx.removeStorageSync('userInfo');
    wx.removeStorageSync('userInvited');
    wx.removeStorageSync('rankListInfo');
    wx.removeStorageSync('friendRankListInfo');
    wx.removeStorageSync('pastGame');
    this.addLog('✅ 所有缓存已清除');
  },

  // 单独测试今日题目API
  testTodayBlossomApi: function() {
    this.addLog('测试今日题目API...');
    const apiService = require('../../utils/api.js');

    apiService.initTodayBlossom({
      published_date: app.todayDate(),
      user_id: 'test_user_001'
    }).then(res => {
      this.addLog('✅ 今日题目API调用成功');
      this.addLog(`返回数据: ${JSON.stringify(res.data)}`);

      if (res.data && res.data.todayBlossom) {
        const blossom = res.data.todayBlossom;
        if (blossom.letters && Array.isArray(blossom.letters)) {
          this.addLog(`✅ letters是数组，长度: ${blossom.letters.length}`);
        } else {
          this.addLog(`❌ letters不是数组: ${blossom.letters}`);
        }
      } else {
        this.addLog('❌ 返回数据结构不正确');
      }
    }).catch(err => {
      this.addLog(`❌ 今日题目API调用失败: ${err.message}`);
    });
  },

  // 查看调试日志
  showDebugLogs: function() {
    const debug = require('../../utils/debug.js');
    const logs = debug.getLogs();

    this.addLog('=== 调试日志 ===');
    logs.slice(0, 10).forEach(log => {
      this.addLog(`[${log.timestamp}] ${log.type.toUpperCase()}: ${log.message}`);
    });
    this.addLog('=== 调试日志结束 ===');
  },

  // 清除调试日志
  clearDebugLogs: function() {
    const debug = require('../../utils/debug.js');
    debug.clearLogs();
    this.addLog('✅ 调试日志已清除');
  }
});
