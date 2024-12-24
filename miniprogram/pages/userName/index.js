// pages/userName/index.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    nickname: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let userInfo = app.getLocalUserInfo()
    this.setData({
      nickname: userInfo.nickname
    })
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

  saveNickname: function(e) {
    let newNickName = e.detail.value.nickname
    if (newNickName == "") { // 如果为空则不修改
      return
    } 

    let userInfo = app.getLocalUserInfo()
    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    wx.cloud.callFunction({
      name: 'updateUser',
      data: {
        data: {
          _id: userInfo._id,
          nickname: newNickName
        }
      },
      success: res => {
        userInfo.nickname = newNickName
        wx.setStorage({
          key: 'userInfo',
          data: userInfo
        })
        this.setData({
          nickname: newNickName
        })
        wx.navigateBack({
          delta: 1
        });
      },
      fail: err => {
        wx.showToast({
          title: '更新失败，请重试',
          icon: 'none',
          duration: 1500
        });
      },
      complete: () => {
        wx.hideLoading();  // 隐藏 loading
      }
    })
  },
})