// app.js
App({
  onLaunch: function () {
    if (!wx.cloud) {
      wx.showToast({
        title: '请升级微信客户端',
      })
      return;
    } else {
      wx.cloud.init({
        // env 参数说明：
        //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会默认请求到哪个云环境的资源
        //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
        //   如不填则使用默认环境（第一个创建的环境）
        env: "dev-3gd1fx5k95259d38",
        traceUser: true,
      });
    }

    this.globalData = {};
    this.initUserInfo()
  },

  formatRank: function (rank) {
    // 确保输入是数字
    if (typeof rank !== 'number' || !Number.isInteger(rank)) {
      throw new Error('Input must be an integer.');
    }

    // 获取个位数和十位数
    const lastDigit = rank % 10;
    const lastTwoDigits = rank % 100;

    // 处理特殊情况 (11th, 12th, 13th)
    if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
      return `${rank}th`;
    }

    // 根据个位数添加后缀
    switch (lastDigit) {
      case 1:
        return `${rank}st`;
      case 2:
        return `${rank}nd`;
      case 3:
        return `${rank}rd`;
      default:
        return `${rank}th`;
    }
  },

  // 获取初始化用户信息
  initUserInfo() {
    let userInfo = wx.getStorageSync('userInfo')
    let that = this
    if (!userInfo) {
      wx.cloud.callFunction({
        name: 'initUserInfo'
      }).then(res => {
        let userInfo = res.result
        wx.setStorageSync('userInfo', userInfo)
        wx.setStorageSync('userInfoDate', that.todayDate()) // 用户最新资料的时间
        return userInfo;
      }).catch(err => {
        console.log(err)
        wx.showToast({
          title: '出现错误，即将重新加载',
          icon: 'none',
          duration: 1500
        });
  
        // 延迟重新启动
        setTimeout(() => {
          wx.reLaunch({
            url: '/pages/index/index', // 替换为你的首页路径
          });
        }, 1500); // 给用户足够时间看到提示
      });
    }
    return userInfo
  },


  getUserInfo() {
    let userInfoDate = wx.getStorageSync('userInfoDate')
    if (userInfoDate == this.todayDate()) {
      return wx.getStorageSync('userInfo')
    } else {
      return this.initUserInfo()
    }
  },


  todayDate: function() {
    const currentDate = new Date();
    // 获取年份、月份和日期
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');  // 月份从 0 开始，需要加 1
    const day = String(currentDate.getDate()).padStart(2, '0');  // 确保日期为两位数

    // 格式化为 YYYY-MM-DD
    const formattedDate = `${year}-${month}-${day}`;

    return formattedDate
  },

  getCurrentFormattedTime: function () {
    const now = new Date();
    const year = now.getFullYear(); // 年
    const month = String(now.getMonth() + 1).padStart(2, '0'); // 月，补零
    const day = String(now.getDate()).padStart(2, '0'); // 日，补零
    const hours = String(now.getHours()).padStart(2, '0'); // 小时，补零
    const minutes = String(now.getMinutes()).padStart(2, '0'); // 分钟，补零
    const seconds = String(now.getSeconds()).padStart(2, '0'); // 秒，补零
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }
});