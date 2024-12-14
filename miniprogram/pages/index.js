// pages/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    word: "Click Petals",
    noWordClass: "no-word",
    noCenterLetterClass: "",
    notRightClass: "",
    letterCenter: "L",
    letterOne: "O",
    letterTwo: "N",
    letterThree: "T",
    letterFour: "D",
    letterFive: "E",
    letterSix: "I",
    wordsList: ["lion", "loine"],
    myWords: [],
    existsWordClass: "",
    existsWordIndex: -1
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


  setLetter: function (e) {
    let letter = e.currentTarget.dataset.letter
    let that = this
    if (that.data.word == "Click Petals") {
      that.data.word = ""
    }
    that.data.word += letter
    this.setData({
      word: that.data.word,
      noWordClass: ""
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
    this.setData({
      word: that.data.word
    })

    if (that.data.word == "") {
      that.data.word = "Click Petals"
      this.setData({
        word: that.data.word,
        noWordClass: 'no-word'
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
      this.alertExistsWord()
      this.setData({
        existsWordIndex: this.data.myWords.indexOf(inputWord)
      })
      return;
    }

    this.data.myWords.push(inputWord)
    this.data.word = "Click Petals"
    this.setData({
      word: "Click Petals",
      noWordClass: "no-word",
      myWords: this.data.myWords,
      existsWordIndex: this.data.myWords.indexOf(inputWord)
    })
    this.alertExistsWord()
  },

  alertNoCenterLetter: function () {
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
  }
})