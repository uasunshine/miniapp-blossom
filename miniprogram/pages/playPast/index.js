// pages/index.js
const app = getApp()

Page({
  /**
   * 页面的初始数据
   */
  data: {
    pastDate: '',
    clickAudioContext: null,
    checkAudioContext: null,
    winningAudioContext: null,
    errorAudioContext: null,
    points: 0,
    addPoints: 0,
    word: "Click Petals",
    noWordClass: "no-word",
    noCenterLetterClass: "",
    notRightClass: "",
    letterCenter: "",
    letterOne: "",
    letterTwo: "",
    letterThree: "",
    letterFour: "",
    letterFive: "",
    letterSix: "",
    letters: "",
    fullLetterWords: [],
    hasFullterWord: false,
    wordsList: [],
    myWords: [],
    existsWordClass: "",
    existsWordIndex: -1,
    bonusIndex: 0,
    canCheck: false,
    sound: true,
    showWinAlert: false,
    showRankType: false,
    rankResult: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

    this.data.pastDate = options.date
    let fromUserId = options.fromUserId

    // 延迟初始化，确保app完全加载
    setTimeout(() => {
      this.initTodayBlossom(options.date, fromUserId) // 初始化题目信息
    }, 100);

    wx.setNavigationBarTitle({
      title: app.formatDate(this.data.pastDate)+ ', '+(new Date()).getFullYear(),
    })

    this.setData({
      clickAudioContext: wx.createInnerAudioContext(),
      checkAudioContext: wx.createInnerAudioContext(),
      winningAudioContext: wx.createInnerAudioContext(),
      errorAudioContext: wx.createInnerAudioContext(),
    });

    // 设置音频文件路径
    this.data.clickAudioContext.src = '/audios/click.mp3';
    this.data.checkAudioContext.src = '/audios/check.mp3';
    this.data.winningAudioContext.src = '/audios/winning.mp3';
    this.data.errorAudioContext.src = '/audios/error.mp3';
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
    if (this.data.clickAudioContext) this.data.clickAudioContext.destroy();
    if (this.data.checkAudioContext) this.data.checkAudioContext.destroy();
    if (this.data.winningAudioContext) this.data.winningAudioContext.destroy();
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
    // 获取当前页面的参数（例如页面路径+query参数）
    const currentPage = getCurrentPages();
    const pagePath = currentPage[currentPage.length - 1].route; // 当前页面的路径
    const userInfo = app.getLocalUserInfo()
    const params = `date=`+this.data.pastDate+'&fromUserId='+userInfo._id; // 自定义参数

    return {
      title: '听说你词汇量不错?PK一下啊',
      path: `${pagePath}?${params}`, // 带有自定义参数的页面路径
      imageUrl: 'cloud://dev-3gd1fx5k95259d38.6465-dev-3gd1fx5k95259d38-1333154982/default_avatar/share.jpg', // 可以设置分享图
    };
  },


  setLetter: function (e) {
    let letter = e.currentTarget.dataset.letter
    let that = this
    if (that.data.word == "Click Petals") {
      that.data.word = ""
    }
    if (that.data.word.length >= 19) {
      this.alerterNotRightWord()
      return;
    }
    that.data.word += letter
    if (that.data.word.length >= 4) {
      this.data.canCheck = true
    }
    this.setData({
      word: that.data.word,
      noWordClass: "",
      canCheck: this.data.canCheck
    })
  },


  deleteLetter: function (e) {
    if (this.data.word == "Click Petals") {
      return;
    }
    let word = this.data.word
    word = word.substring(0, word.length - 1)
    let that = this
    that.data.word = word
    if (that.data.word.length < 4) {
      this.data.canCheck = false
    }
    this.setData({
      word: that.data.word,
      canCheck: this.data.canCheck
    })

    if (that.data.word == "") {
      that.data.word = "Click Petals"
      this.setData({
        word: that.data.word,
        noWordClass: 'no-word',
        canCheck: false,
      })
    }
  },

  check: function(e) {
    if (this.data.word == "Click Petals") {
      return;
    }

    if (!this.data.word.includes(this.data.letterCenter)) {
      this.alertNoCenterLetter()
      return;
    }

    let inputWord = this.data.word.toLowerCase()
    if (!this.data.wordsList.includes(inputWord)) {
      this.alerterNotRightWord()
      return;
    }
    
    if(this.data.myWords.includes(inputWord)) {
      this.playErrorAudio()
      this.alertExistsWord()
      this.setData({
        existsWordIndex: this.data.myWords.indexOf(inputWord)
      })
      return;
    }

    // 判断是否有bonus字母
    let bonusLetter = this.data.letters[this.data.bonusIndex].toLowerCase()
    // 如果有，将bonus字母设为下个index
    if (inputWord.includes(bonusLetter)) {
      this.data.bonusIndex++
      if (this.data.bonusIndex > 5) {
        this.data.bonusIndex = 0
      }
    }

    // 判断是否全字母单词
    if (this.data.fullLetterWords.includes(inputWord)) {
      this.hasFullterWord()
    }
    this.data.myWords.push(inputWord)
    this.data.word = "Click Petals"
    this.setData({
      word: "Click Petals",
      noWordClass: "no-word",
      myWords: this.data.myWords,
      existsWordIndex: this.data.myWords.indexOf(inputWord),
      bonusIndex: this.data.bonusIndex,
      canCheck: false,
    })
    this.alertExistsWord() // 成功转圈

    // 计算保存当前积分
    this.calculatePoints(inputWord, bonusLetter)

    if (this.data.myWords.length == 12) {
      this.data.bonusIndex = null
    }
    // 保存到本地
    this.savePastDayResult(inputWord, this.data.bonusIndex, this.data.points)
  },

  alertNoCenterLetter: function () {
    this.playErrorAudio()
    this.setData({
      noCenterLetterClass: "shake",
    })
    setTimeout(() => {
      this.setData({
        noCenterLetterClass: "",
      })
    }, 800);
  },

  alerterNotRightWord: function () {
    this.playErrorAudio()
    this.setData({
      notRightClass: "shake",
    })
    setTimeout(() => {
      this.setData({
        notRightClass: ""
      })
    }, 800);
  },

  alertExistsWord: function () {
    this.setData({
      existsWordClass: "spin",
    })
    setTimeout(() => {
      this.setData({
        existsWordClass: ""
      })
    }, 1000);
  },

  hasFullterWord: function () {
    this.setData({
      hasFullterWord: true
    })
    setTimeout(() => {
      this.setData({
        hasFullterWord: false
      })
    }, 1000);
  },

  calculatePoints: function (word, bonusLetter) {
    let length = word.length
    let points = 0

    if (length == 4) {
      points += 2
    } else if (length == 5) {
      points += 4
    } else if (length == 6) {
      points += 6
    } else if (length >= 7) {
      points += 12
    }

    // 多于7个字母的额外分数
    if (length > 7) {
      points += ((length - 7) * 3)
    }

    // 闪烁字母额外加分
    for (let letter of word) {
      if (letter == bonusLetter) {
        points += 5
      }
    }

    // 全字母单词额外加分
    if (this.data.fullLetterWords.includes(word)) {
      points += 7
    }

    this.data.points += points
    this.setData({
      points: this.data.points,
      addPoints: points
    })
    this.playCheckAudio()
    setTimeout(() => {
      this.setData({
        addPoints: 0
      })
    }, 1500);
  },

  playClickAudio: function () {
    const audioContext = this.data.clickAudioContext;
    audioContext.stop(); // 停止当前播放的音效
    audioContext.play(); // 重新播放音效
  },

  playCheckAudio: function () {
    if (this.data.sound) {
      this.data.checkAudioContext.play()
    }
  },

  playWinningAudio: function () {
    if (this.data.sound) {
      this.data.winningAudioContext.play()
    }
  },

  playErrorAudio: function () {
    if (this.data.sound) {
      this.data.errorAudioContext.play()
    }
  },

  switchSound: function () {
    this.data.sound = !this.data.sound
    if (!this.data.sound) { 
      this.data.winningAudioContext.stop()
    }
    this.setData({
      sound: this.data.sound
    })
  },

  closeWinAlert: function () {
    this.setData({
      showWinAlert: false,
    })
    wx.setNavigationBarColor({
      frontColor: '#000000',  // 状态栏文字颜色，白色
      backgroundColor: '#F6F6F6', // 透明度一致的背景色
    });
  },

  stopBubble() {
    return; // 阻止事件冒泡
  },

  showWinAlertNoAudio: function () {
    this.setData({
      showWinAlert: true
    })
    wx.setNavigationBarColor({
      frontColor: '#000000',  // 状态栏文字颜色，白色
      backgroundColor: '#b8b8b8', // 透明度一致的背景色
    });
  },

  showWinAlert: function (myRank, rankResult) {
    // 如果我的排名在前三那么不需要再显示多一个排名
    if (myRank > 3) {
      // 如果不是前三把我的信息加入
      const myUserInfo = app.getLocalUserInfo()
      rankResult.push({
        user_nickname: myUserInfo.nickname,
        user_avatar: myUserInfo.avatar,
        rank_num: myRank
      })
    }
    rankResult.forEach(item => {
      item.rank_str = app.formatRank(item.rank_num);
    });
    this.setData({
      rankResult: rankResult
    })

    setTimeout(() => {
      this.setData({
        bonusIndex: null,
        showWinAlert: true
      })
      wx.setNavigationBarColor({
        frontColor: '#000000',  // 状态栏文字颜色，白色
        backgroundColor: '#b8b8b8', // 透明度一致的背景色
      });
      this.playWinningAudio()
    }, 500);
  },

  switchRankType: function () {
    this.data.showRankType = !this.data.showRankType
    this.setData({
      showRankType: this.data.showRankType
    })
  },

  showRankings: function () {
    wx.navigateTo({
      url: '/pages/rankings/index',
    })
  },


  initTodayBlossom: function(pastDate, fromUserId) {

    let pastGame = wx.getStorageSync('pastGame')
    if (!pastGame) {
      pastGame = {}
    } 
    
    if(pastGame.hasOwnProperty(pastDate)) {
      let pastBlossom = pastGame[pastDate].blossom
      this.setPastDayBlossom(pastBlossom)
      let pastResult = pastGame[pastDate].result
      this.setPastDayResult(pastResult)
      if (fromUserId) {
        let userInfo = app.getLocalUserInfo()
        if (userInfo._id != fromUserId && fromUserId != wx.getStorageSync('lastFromUserId')) {
          const apiService = require('../../utils/api.js');
          apiService.bindInviteUser({
            data: {
              from_user_id: fromUserId,
              to_user_id: userInfo._id
            }
          }).then((res) => {
            wx.setStorageSync('lastFromUserId', fromUserId)
          }).catch(err => {
            console.error('绑定邀请用户失败:', err);
          });
        }
      }
      return
    }


    // 从本地缓存列表中获取题目信息
    let blossomList = wx.getStorageSync('blossomList')
    let todayBlossom = blossomList.find(item => item.published_date === pastDate)
    if (todayBlossom) {
      pastGame[pastDate] = {
        blossom: todayBlossom,
        result: null
      }
      this.setPastDayBlossom(todayBlossom)
      // that.setPastDayResult(null)
      wx.setStorageSync('pastGame', pastGame)
      return
    }

    // ------------下面逻辑从云端拉取，如果分享给新用户--------------
    wx.showLoading({
      title: 'Loading...',
      mask: true
    })
    let that = this
    app.getUserInfo()
      .then(userInfo => {
        if (fromUserId && fromUserId != wx.getStorageSync('lastFromUserId')) {
          const apiService = require('../../utils/api.js');
          apiService.bindInviteUser({
            data: {
              from_user_id: fromUserId,
              to_user_id: userInfo._id
            }
          }).then((res) => {
            wx.setStorageSync('lastFromUserId', fromUserId)
          }).catch(err => {
            console.error('绑定邀请用户失败:', err);
          });
        }
        return userInfo
      })
      .then(userInfo=>{
        const apiService = require('../../utils/api.js');
        return apiService.initTodayBlossom({
          published_date: pastDate,
          user_id: userInfo._id
        }).then(res => {
          let result = res.data.data
          if (result.todayBlossom) {
            if (pastGame.hasOwnProperty(pastDate)) {
              pastGame[pastDate].blossom = result.todayBlossom
              pastGame[pastDate].result = result.todayResult
            } else {
              pastGame[pastDate] = {
                'blossom': result.todayBlossom,
                'result': result.todayResult
              }
            }
            that.setPastDayBlossom(result.todayBlossom)
            that.setPastDayResult(result.todayResult)
            wx.setStorageSync('pastGame', pastGame)
          } else {
            // TODO 提示
            console.log('初始化题目失败')
          }
        }).catch(err => {
          console.error('初始化过往题目失败:', err);
        }).finally(() => {
          wx.stopPullDownRefresh();
          // 无论请求成功与否，都会执行
          wx.hideLoading();  // 隐藏 loading
        });
     })
  },


  setPastDayBlossom: function(pastBlossom) {
    // 添加防护代码，确保数据结构正确
    if (!pastBlossom) {
      console.error('pastBlossom is null or undefined');
      return;
    }

    if (pastBlossom.letters.length < 6) {
      console.error('pastBlossom.letters length is less than 6:', pastBlossom.letters);
      return;
    }

    this.setData({
      letterCenter: pastBlossom.center,
      letters: pastBlossom.letters,
      letterOne: pastBlossom.letters[0],
      letterTwo: pastBlossom.letters[1],
      letterThree: pastBlossom.letters[2],
      letterFour: pastBlossom.letters[3],
      letterFive: pastBlossom.letters[4],
      letterSix: pastBlossom.letters[5],
      fullLetterWords: [pastBlossom.pangram],
      wordsList: pastBlossom.words
    })
},

  setPastDayResult: function(pastResult) {
    // 新的一天
    if (pastResult == null) {
      this.setData({
        myWords: [],
        points: 0,
        bonusIndex: 0
      })
      return;
    } 
    this.setData({
      myWords: pastResult.words,
      points: pastResult.rank_score,
      bonusIndex: pastResult.bonusIndex
    })
    if (pastResult.words.length >= 12) {
      this.setData({
        bonusIndex: null,
      })
    }
  },

  savePastDayResult: function(word, bonusIndex, pastDayScore) {
    let pastGame = wx.getStorageSync('pastGame')

    let pastDayResult
    if (pastGame.hasOwnProperty(this.data.pastDate)) {
      pastDayResult = pastGame[this.data.pastDate].result
    }
    
    // console.log(pastDayResult)
    let pastDayWords = pastDayResult != null ? pastDayResult.words : null
    if (!pastDayWords) {
      pastDayWords = []
    }
    if (!pastDayResult) {
      pastDayResult = {}
    }
    pastDayWords.push(word)
    pastDayResult.words = pastDayWords
    pastDayResult.rank_score = pastDayScore
    pastDayResult.bonusIndex = bonusIndex
    pastGame[this.data.pastDate].result = pastDayResult
    wx.setStorageSync('pastGame', pastGame)
    
    // 如果完成了，推到云端，并返回排行信息
    if (pastDayWords.length < 12) {
      return;
    }
    wx.showLoading({
      mask: true,
      title: 'Loading...',
    })
    let that = this
    let pastDayBlossom = pastGame[this.data.pastDate].blossom
    let userInfo = app.getLocalUserInfo()
    const apiService = require('../../utils/api.js');
    apiService.updateUserBlossom({
      data: {
        _id: pastDayResult._id,
        words: pastDayWords,
        rank_score: pastDayScore,
        blossom_id: pastDayBlossom._id,
        user_id: userInfo._id,
        updated_at: app.getCurrentFormattedTime(),
        published_date: pastDayBlossom.published_date
      }
    }).then(res => {
      let result = res.data.data;
      let pastDayResultId = result.saveResultId
      // 更新记录ID到本地缓存
      pastDayResult._id = pastDayResultId
      pastGame[that.data.pastDate].result = pastDayResult
      wx.setStorage({
        key: 'pastGame',
        data: pastGame
      })

      // 展示排名信息，打开win弹窗
      this.showWinAlert(result.myRank, result.rankResult)
    }).catch(err => {
      console.error('更新过往答题结果失败:', err)
    }).finally(() => {
      // 无论请求成功与否，都会执行
      wx.hideLoading();  // 隐藏 loading
    })
  },
  replay: function () {
    wx.showModal({
      title: 'Confirm To Replay',
      content: 'Replaying will clear all the words you just combined but not the ranking score you just made untill you success again, are you sure to replay?',
      cancelText: 'No',
      confirmText: 'Yes',
      complete: (res) => {
        if (res.cancel) {
          this.closeWinAlert()
        }
    
        if (res.confirm) {
          let pastGame = wx.getStorageSync('pastGame')
          let result = pastGame[this.data.pastDate].result
          let todayResult = {
            words: [],
            rank_score: 0,
            bonusIndex: 0,
            _id: result._id
          }
          pastGame[this.data.pastDate].result = todayResult
          wx.setStorageSync('pastGame', pastGame)
          this.setData({
            bonusIndex: 0,
            myWords: [],
            points: 0,
          })
          this.closeWinAlert()
        }
      }
    })
  }
})