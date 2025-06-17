// pages/user/index.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    userInvited: null
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getUserInvited()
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
    this.showUserInfo()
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

  onChooseAvatar: function (e) {
    const { avatarUrl } = e.detail; // 用户选择的头像文件路径
    wx.showLoading({
      title: 'Uploading...',
      mask: true
    });

    const apiService = require('../../utils/api.js');

    // 上传头像文件
    apiService.uploadFile(avatarUrl).then(uploadRes => {
      console.log('上传成功：', uploadRes.data);
      const newAvatar = uploadRes.data.url || uploadRes.data.fileId;

      // 获取用户信息
      let userInfo = app.getLocalUserInfo()

      // 调用API更新用户信息
      return apiService.updateUser({
          _id: userInfo._id, // 用户ID
          avatar: newAvatar, // 更新后的头像文件ID
      }).then(res => {
        console.log('更新成功：', res);
        // 更新本地缓存
        userInfo.avatar = newAvatar;
        wx.setStorage({
          key: 'userInfo',
          data: userInfo
        });
        // 更新页面数据
        this.setData({
          userInfo: userInfo,
        });
      });
    }).catch(err => {
      console.error('上传或更新失败：', err);
      wx.showToast({
        title: '操作失败，请重试',
        icon: 'none',
        duration: 1500
      });
    }).finally(() => {
      wx.hideLoading(); // 隐藏 loading
    });
  },

  editNickname: function() {
    wx.navigateTo({
      url: '/pages/userName/index',
    })
  },

  showUserInfo: function () {
    let userInfo = app.getLocalUserInfo()
    this.setData({
      userInfo: userInfo
    })
  },

  refreshUserInfo: function () {
    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    const apiService = require('../../utils/api.js');
    apiService.initUserInfo().then(res => {
      let userInfo = res.data
      wx.setStorageSync('userInfo', userInfo)
      wx.setStorageSync('userInfoDate', app.todayDate()) // 用户最新资料的时间
      this.setData({
        userInfo: userInfo
      })
    }).catch(err => {
      console.error('刷新用户信息失败:', err);
      wx.showToast({
        title: '出现错误，请重试',
        icon: 'none',
        duration: 1500
      });
    }).finally(() => {
      wx.hideLoading()
    });
  },

  getUserInvited: function () {
    let localUserInvited = wx.getStorageSync('userInvited')
    if (localUserInvited) {
      this.setData({
        userInvited: localUserInvited
      })
      return
    }

    wx.showLoading({
      title: 'Loading...',
      mask: true
    })

    let userInfo = app.getLocalUserInfo()
    const apiService = require('../../utils/api.js');
    apiService.getUserInvited({
      fromUserId: userInfo._id
    }).then(res => {
      if (res.data) {
        this.setData({
          userInvited: res.data.data
        })
        wx.setStorageSync('userInvited', res.data.data)
      }
    }).catch(err => {
      console.error('获取邀请用户失败:', err);
    }).finally(() => {
      wx.hideLoading()
    })
  }
})