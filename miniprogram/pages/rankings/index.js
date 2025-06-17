// pages/rankings/index.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    rankList: [],
    pageNo: 1,
    pageSize: 10,
    hasMore: true,
    noData: null,
    showRankType: true,
    showAll: true,
    friendRankList: [],
    friendPageNo: 1,
    friendHasMore: true,
    friendNoData: null
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.initRankList()
    this.initFriendRankList()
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
    if (this.data.showAll) {
      wx.setStorageSync('rankListInfo', null)
      this.data.pageNo = 1
      this.data.rankList = []
      this.initRankList()
    } else {
      wx.setStorageSync('friendRankListInfo', null)
      this.data.friendPageNo = 1
      this.data.friendRankList = []
      this.initFriendRankList()
    }
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    if (!this.data.hasMore) {
      return;
    }
    this.data.pageNo++
    this.initRankList()
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  initRankList() {
    let localRankListInfo = wx.getStorageSync('rankListInfo')

    if (localRankListInfo) {
      if (localRankListInfo.list.length == 0) {
        this.setData({
          noData: true
        })
        return;
      }
      let latestRank = localRankListInfo.list[0]
      if (latestRank.published_date == app.todayDate()) {
        if (localRankListInfo.pageNo == this.data.pageNo && localRankListInfo.list.length != 0) {
          this.showRankList(localRankListInfo.list)
          return
        }
      } else {
        localRankListInfo = {
          list: [],
          pageNo: this.data.pageNo
        }
      }
    } else {
      localRankListInfo = {
        list: [],
        pageNo: this.data.pageNo
      }
    }

    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    let that = this
    let todayBlossom = wx.getStorageSync('todayBlossom')
    const apiService = require('../../utils/api.js');
    apiService.initTodayRank({
      pageNo: that.data.pageNo,
      pageSize: that.data.pageSize,
      blossomId: todayBlossom._id
    }).then(res => {
      let rankList = res.data.data
      if (rankList) {
        localRankListInfo.list = localRankListInfo.list.concat(rankList)
        this.data.rankList = this.data.rankList.concat(rankList)
        this.showRankList(this.data.rankList)
        localRankListInfo.pageNo = that.data.pageNo
      }
      wx.setStorage({
        key: 'rankListInfo',
        data: localRankListInfo
      })
      if (!rankList && this.data.pageNo == 1) {
        this.setData({
          noData: true
        })
      } else if (!rankList || rankList.length < this.data.pageSize) {
        this.data.hasMore = false
        this.setData({
          hasMore: false
        })
        if (this.data.pageNo != 1) {
          this.data.pageNo--
        }
      }
    }).catch(err => {
      console.error('获取排行榜失败:', err);
    }).finally(() => {
      wx.hideLoading()
      wx.stopPullDownRefresh();
    })
  },

  showRankList(rankList) {
    rankList.forEach(item => {
      item.rank_str = app.formatRank(item.rank_num);
    })
    const noData = rankList.length >= 0 ? false : true
    this.setData({
      rankList: rankList,
      noData: noData
    })
  },

  switchRankType: function () {
    this.data.showRankType = !this.data.showRankType
    this.setData({
      showRankType: this.data.showRankType
    })
  },

  switchRankList: function () {
    this.data.showAll = !this.data.showAll
    this.setData({
      showAll: this.data.showAll
    })
  },


  initFriendRankList() {
    let localRankListInfo = wx.getStorageSync('friendRankListInfo')

    if (localRankListInfo) {
      if (localRankListInfo.list.length == 0) {
        this.setData({
          friendNoData: true
        })
        return;
      }
      let latestRank = localRankListInfo.list[0]
      if (latestRank.published_date == app.todayDate()) {
        if (localRankListInfo.pageNo == this.data.friendPageNo && localRankListInfo.list.length != 0) {
          this.showFriendRankList(localRankListInfo.list)
          return
        }
      } else {
        localRankListInfo = {
          list: [],
          pageNo: this.data.pageNo
        }
      }
    } else {
      localRankListInfo = {
        list: [],
        pageNo: this.data.friendPageNo
      }
    }

    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    let that = this
    let todayBlossom = wx.getStorageSync('todayBlossom')
    let userInfo = app.getLocalUserInfo()
    const apiService = require('../../utils/api.js');
    apiService.initTodayRank({
      pageNo: that.data.friendPageNo,
      pageSize: that.data.pageSize,
      blossomId: todayBlossom._id,
      justFriend: true,
      fromUserId: userInfo._id
    }).then(res => {
      let rankList = res.data.data
      if (rankList) {
        localRankListInfo.list = localRankListInfo.list.concat(rankList)
        this.data.friendRankList = this.data.friendRankList.concat(rankList)
        this.showFriendRankList(this.data.friendRankList)
        localRankListInfo.pageNo = that.data.friendPageNo
      }
      wx.setStorage({
        key: 'friendRankListInfo',
        data: localRankListInfo
      })
      console.log(rankList)
      if (!rankList && this.data.friendPageNo == 1) {
        this.setData({
          friendNoData: true
        })
      } else if (!rankList || rankList.length < this.data.friendPageNo) {
        this.data.friendHasMore = false
        this.setData({
          friendHasMore: false
        })
        if (this.data.friendPageNo == 1) {
          this.data.friendPageNo--
        }
      }
    }).catch(err => {
      console.error('获取朋友排行榜失败:', err);
    }).finally(() => {
      wx.hideLoading()
      wx.stopPullDownRefresh();
    })
  },


  showFriendRankList(rankList) {
    rankList.forEach(item => {
      item.rank_str = app.formatRank(item.rank_num);
    })
    const noData = rankList.length >= 0 ? false : true
    this.setData({
      friendRankList: rankList,
      friendNoData: noData
    })
  },
})