// app.js
App({
  onLaunch: function () {
    if (!wx.cloud) {
      console.error("请使用 2.2.3 或以上的基础库以使用云能力");
    } else {
      wx.cloud.init({
        // env 参数说明：
        //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会默认请求到哪个云环境的资源
        //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
        //   如不填则使用默认环境（第一个创建的环境）
        env: "",
        traceUser: true,
      });
    }

    this.globalData = {};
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
  }
});