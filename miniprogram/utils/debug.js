// 调试工具
class DebugHelper {
  constructor() {
    this.logs = [];
    this.maxLogs = 100;
  }

  log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = {
      timestamp,
      message,
      type,
      id: Date.now()
    };
    
    this.logs.unshift(logEntry);
    if (this.logs.length > this.maxLogs) {
      this.logs.pop();
    }
    
    // 同时输出到控制台
    switch (type) {
      case 'error':
        console.error(`[${timestamp}] ${message}`);
        break;
      case 'warn':
        console.warn(`[${timestamp}] ${message}`);
        break;
      default:
        console.log(`[${timestamp}] ${message}`);
    }
  }

  error(message) {
    this.log(message, 'error');
  }

  warn(message) {
    this.log(message, 'warn');
  }

  info(message) {
    this.log(message, 'info');
  }

  getLogs() {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }

  // 检查数据结构
  validateBlossomData(blossom, source = 'unknown') {
    if (!blossom) {
      this.error(`${source}: blossom数据为空`);
      return false;
    }

    if (!blossom.letters || !Array.isArray(blossom.letters)) {
      this.error(`${source}: blossom.letters不是数组 - ${JSON.stringify(blossom.letters)}`);
      return false;
    }

    if (blossom.letters.length < 6) {
      this.error(`${source}: blossom.letters长度不足6 - 当前长度: ${blossom.letters.length}`);
      return false;
    }

    if (!blossom.center) {
      this.error(`${source}: blossom.center为空`);
      return false;
    }

    this.info(`${source}: blossom数据验证通过`);
    return true;
  }

  // 检查API响应
  validateApiResponse(response, apiName) {
    if (!response) {
      this.error(`${apiName}: 响应为空`);
      return false;
    }

    if (!response.data) {
      this.error(`${apiName}: 响应缺少data字段`);
      return false;
    }

    this.info(`${apiName}: API响应验证通过`);
    return true;
  }

  // 检查缓存数据
  checkCacheData() {
    const cacheKeys = [
      'todayBlossom',
      'todayResult', 
      'userInfo',
      'blossomList',
      'userInvited',
      'rankListInfo',
      'friendRankListInfo',
      'pastGame'
    ];

    cacheKeys.forEach(key => {
      const data = wx.getStorageSync(key);
      if (data) {
        this.info(`缓存 ${key}: 存在 (${typeof data})`);
        if (key === 'todayBlossom') {
          this.validateBlossomData(data, `缓存-${key}`);
        }
      } else {
        this.info(`缓存 ${key}: 不存在`);
      }
    });
  }
}

// 导出单例
module.exports = new DebugHelper();
