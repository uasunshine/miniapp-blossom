// pages/history/index.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showRankType: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getBlossom()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  switchRankType: function () {
    this.data.showRankType = !this.data.showRankType
    this.setData({
      showRankType: this.data.showRankType
    })
  },

  getBlossom: function() {
    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    let that = this
    wx.cloud.callFunction({
      name: 'getBlossom',
      data: {
        todayDate: app.todayDate()
      },
      success: res => {
        console.log(res)
      },
      fail: err => {
        console.error(err)
      },
      complete: () => {
        // 无论请求成功与否，都会执行
        wx.hideLoading();  // 隐藏 loading
      }
    })
  },

  setBlossom: function() {

  }
})