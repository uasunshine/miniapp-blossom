// API配置文件
module.exports = {
  // 开发环境配置
  development: {
    baseUrl: 'http://blossom.local/api',
    mockMode: false,
    timeout: 10000
  },
  
  // 生产环境配置
  production: {
    baseUrl: 'https://blossom.aimeici.com/api',
    mockMode: false,
    timeout: 10000
  },
  
  // 当前环境 (可以通过构建工具或手动切换)
  current: 'development'
};
