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
  
    // 上传头像文件到云存储
    const cloudPath = `user_avatars/${Date.now()}_${Math.floor(Math.random() * 1000)}.png`; // 自定义存储路径
  
    wx.cloud.uploadFile({
      cloudPath, // 云存储路径
      filePath: avatarUrl, // 本地文件路径
      success: uploadRes => {
        console.log('上传成功：', uploadRes.fileID); // 返回的文件 ID
        const newAvatar = uploadRes.fileID;
  
        // 获取用户信息
        let userInfo = app.getLocalUserInfo()
  
        // 调用云函数更新用户信息
        wx.cloud.callFunction({
          name: 'updateUser',
          data: {
            data: {
              _id: userInfo._id, // 用户ID
              avatar: newAvatar, // 更新后的头像文件ID
            }
          },
          success: res => {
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
          },
          fail: err => {
            wx.showToast({
              title: '更新失败，请重试',
              icon: 'none',
              duration: 1500
            });
          },
          complete: () => {
            wx.hideLoading(); // 隐藏 loading
          }
        });
      },
      fail: uploadErr => {
        console.error('上传失败：', uploadErr);
        wx.showToast({
          title: '上传失败，请重试',
          icon: 'none',
          duration: 1500
        });
        wx.hideLoading(); // 隐藏 loading
      }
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
    wx.cloud.callFunction({
      name: 'initUserInfo'
    }).then(res => {
      let userInfo = res.result
      wx.setStorageSync('userInfo', userInfo)
      wx.setStorageSync('userInfoDate', app.todayDate()) // 用户最新资料的时间
      this.setData({
        userInfo: userInfo
      })
      wx.hideLoading()
    }).catch(err => {
      wx.showToast({
        title: '出现错误，请重试',
        icon: 'none',
        duration: 1500
      });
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
    wx.cloud.callFunction({
      name: 'getUserInvited',
      data: {
        fromUserId: userInfo._id
      }
    })
    .then(res => {
      if (res.result) {
        this.setData({
          userInvited: res.result
        })
        wx.setStorageSync('userInvited', res.result)
      }
      wx.hideLoading()
    })
    .catch(err => {
      wx.hideLoading()
    })
  }
})