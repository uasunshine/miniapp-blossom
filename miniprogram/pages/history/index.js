// pages/history/index.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showRankType: false,
    blossomList: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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
    this.getBlossom()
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
    wx.setStorageSync('blossomList', null)
    this.getBlossom()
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

    let blossomList = wx.getStorageSync('blossomList')
    if (blossomList) {
      let latestBlossom = blossomList[0]
      if (latestBlossom.published_date == app.todayDate()) {
        this.setBlossom(blossomList)
        return;
      }
    }

    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    let that = this
    let userInfo = app.getLocalUserInfo()
    wx.cloud.callFunction({
      name: 'getBlossom',
      data: {
        todayDate: app.todayDate(),
        user_id: userInfo._id
      },
      success: res => {
        if (res) {
          let blossomList = res.result
          wx.setStorageSync('blossomList', blossomList)
          that.setBlossom(blossomList)
        }
      },
      fail: err => {
        console.error(err)
      },
      complete: () => {
        // 无论请求成功与否，都会执行
        wx.hideLoading();  // 隐藏 loading
        wx.stopPullDownRefresh();
      }
    })
  },

  setBlossom: function(blossomList) {
    let pastGame = wx.getStorageSync('pastGame')
    if (!pastGame) {
      pastGame = {}
    }

    blossomList.forEach(item=> {
      item.published_date_str = app.formatDate(item.published_date)
      // 如果有说明已经完成过，那么就是显示重玩按钮
      if (item.rank_score) {
        item.play_type = 'replay' // 重玩
      } else {
        // 如果没有，看本地缓存
        if (pastGame.hasOwnProperty(item.published_date)) {
          let pastDayResult = pastGame[item.published_date].result // 本地结果信息
          if (pastDayResult) {
            if ( pastDayResult.words.length < 12) {
              item.rank_score = pastDayResult.rank_score
              item.play_type = 'continue' // 显示continue
            } else {
              item.play_type = 'replay' // 重玩
            }
          } else {
            item.play_type = 'play' // 本地没有就是显示 play
          }
        } else {
          item.play_type = 'play' // 本地没有就是显示 play
        }
      }
    })
    this.setData({
      blossomList: blossomList
    })
  },
  
  toPlay: function (e) {
    let date = e.currentTarget.dataset.date
    wx.navigateTo({
      url: '/pages/playPast/index?date='+date,
    })
  },

  replay: function (e) {
    let date = e.currentTarget.dataset.date
    let pastGame = wx.getStorageSync('pastGame')
    if (pastGame && pastGame.hasOwnProperty(date)) {
      pastGame[date].result = null
      wx.setStorageSync('pastGame', pastGame)
    }
    wx.navigateTo({
      url: '/pages/playPast/index?date='+date,
    })
  }
})