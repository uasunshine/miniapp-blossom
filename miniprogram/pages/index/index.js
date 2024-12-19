// pages/index.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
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
    letterCenter: "O",
    letterOne: "E",
    letterTwo: "L",
    letterThree: "P",
    letterFour: "R",
    letterFive: "S",
    letterSix: "V",
    letters: "ELPRSV",
    fullLetterWords: ["oversleep", "oversleeps"],
    hasFullterWord: false,
    wordsList: [
      "ellops",
      "ellopses",
      "elope",
      "eloper",
      "elopers",
      "elopes",
      "elops",
      "elopses",
      "epopee",
      "epopees",
      "epos",
      "eposes",
      "Eros",
      "erose",
      "error",
      "errorless",
      "errors",
      "espresso",
      "espressos",
      "evolve",
      "evolves",
      "EVOO",
      "EVOOs",
      "lepero",
      "leperos",
      "leprose",
      "lessor",
      "lessors",
      "levo",
      "loess",
      "loesses",
      "loll",
      "loller",
      "lollers",
      "lollop",
      "lollops",
      "lolls",
      "loop",
      "looper",
      "loopers",
      "loops",
      "loos",
      "loose",
      "looser",
      "looses",
      "lope",
      "loper",
      "lopers",
      "lopes",
      "lopper",
      "loppers",
      "lops",
      "lore",
      "lorel",
      "loreless",
      "lorels",
      "lores",
      "loro",
      "loros",
      "lose",
      "losel",
      "losels",
      "loser",
      "losers",
      "loses",
      "loss",
      "losser",
      "lossers",
      "losses",
      "lossless",
      "love",
      "loveless",
      "lover",
      "loverless",
      "lovers",
      "loves",
      "oleo",
      "oleos",
      "oleose",
      "oles",
      "oloroso",
      "olorosos",
      "olpe",
      "olpes",
      "oops",
      "oospore",
      "oospores",
      "opepe",
      "opepes",
      "operose",
      "opes",
      "oppo",
      "oppos",
      "oppose",
      "opposeless",
      "opposer",
      "opposers",
      "opposes",
      "oppress",
      "oppresses",
      "oppressor",
      "oppressors",
      "oreless",
      "ores",
      "orle",
      "orles",
      "orlo",
      "orlos",
      "orps",
      "orselle",
      "orselles",
      "osse",
      "osses",
      "over",
      "overlove",
      "overloves",
      "overpeer",
      "overpeers",
      "overpole",
      "overpoles",
      "overpress",
      "overpresses",
      "overprove",
      "overproves",
      "overs",
      "oversee",
      "overseer",
      "overseers",
      "oversees",
      "oversell",
      "oversells",
      "overserve",
      "overserves",
      "oversleep",
      "oversleeps",
      "oversleeve",
      "oversleeves",
      "overslope",
      "overslopes",
      "ovolo",
      "ovolos",
      "people",
      "peopleless",
      "peopler",
      "peoplers",
      "peoples",
      "peplos",
      "peploses",
      "pepo",
      "pepos",
      "peroses",
      "peso",
      "pesos",
      "plessor",
      "plessors",
      "ploo",
      "plop",
      "plops",
      "plover",
      "plovers",
      "poes",
      "pole",
      "poleless",
      "poler",
      "polers",
      "poles",
      "poll",
      "pollee",
      "pollees",
      "poller",
      "pollers",
      "polls",
      "polo",
      "polos",
      "pols",
      "pooer",
      "pool",
      "pools",
      "poop",
      "poops",
      "poor",
      "poore",
      "poorer",
      "poos",
      "poove",
      "pooves",
      "pope",
      "popes",
      "popess",
      "popesses",
      "popover",
      "popovers",
      "popper",
      "poppers",
      "popple",
      "popples",
      "pops",
      "pore",
      "porer",
      "porers",
      "pores",
      "poroporo",
      "poroporos",
      "poros",
      "porose",
      "poroses",
      "pose",
      "poser",
      "posers",
      "poses",
      "posol",
      "posole",
      "posoles",
      "posols",
      "posse",
      "posses",
      "possess",
      "possesses",
      "possessor",
      "possessoress",
      "possessoresses",
      "possessors",
      "preop",
      "prepose",
      "preposes",
      "prepossess",
      "prepossesses",
      "preresolve",
      "preresolves",
      "pressor",
      "prole",
      "prolepses",
      "proles",
      "prop",
      "propel",
      "propeller",
      "propellers",
      "propellor",
      "propellors",
      "propels",
      "proper",
      "properer",
      "propers",
      "propless",
      "propose",
      "proposer",
      "proposers",
      "proposes",
      "propper",
      "proppers",
      "props",
      "prore",
      "prores",
      "pros",
      "prose",
      "proser",
      "prosers",
      "proses",
      "proso",
      "prosos",
      "prosper",
      "prospers",
      "pross",
      "prosses",
      "prove",
      "prover",
      "provers",
      "proves",
      "Provo",
      "psoroses",
      "relessor",
      "relessors",
      "repeople",
      "repeoples",
      "repo",
      "repoll",
      "repolls",
      "repos",
      "repose",
      "reposes",
      "repossess",
      "repossesses",
      "repossessor",
      "repossessors",
      "repressor",
      "repressors",
      "repro",
      "repros",
      "reprove",
      "reprover",
      "reprovers",
      "reproves",
      "reroll",
      "reroller",
      "rerollers",
      "rerolls",
      "resol",
      "resole",
      "resoles",
      "resols",
      "resolve",
      "resolver",
      "resolvers",
      "resolves",
      "respool",
      "respooler",
      "respoolers",
      "respools",
      "reverso",
      "reversos",
      "revolve",
      "revolver",
      "revolvers",
      "revolves",
      "roer",
      "roers",
      "roes",
      "role",
      "roleo",
      "roleos",
      "roles",
      "roll",
      "roller",
      "rollers",
      "rollover",
      "rollovers",
      "rolls",
      "roop",
      "roos",
      "roose",
      "rooses",
      "roove",
      "rooves",
      "rope",
      "roper",
      "ropers",
      "ropes",
      "rose",
      "rosel",
      "roseless",
      "roselle",
      "rosels",
      "roses",
      "rosser",
      "rossers",
      "rove",
      "rover",
      "rovers",
      "roves",
      "sepose",
      "seposes",
      "servo",
      "servos",
      "sessor",
      "sessors",
      "sleepover",
      "sleepovers",
      "sloe",
      "sloes",
      "sloop",
      "sloops",
      "slop",
      "slope",
      "sloper",
      "slopers",
      "slopes",
      "slops",
      "slopseller",
      "slopsellers",
      "slorp",
      "slove",
      "soes",
      "soever",
      "sole",
      "soleless",
      "soler",
      "solers",
      "soles",
      "soller",
      "solo",
      "solos",
      "sols",
      "solve",
      "solver",
      "solvers",
      "solves",
      "sool",
      "sools",
      "soop",
      "soor",
      "soors",
      "sope",
      "sopes",
      "sopor",
      "soporose",
      "sopper",
      "soppers",
      "sops",
      "sore",
      "sorel",
      "sorels",
      "sorer",
      "sores",
      "sorose",
      "soroses",
      "sorrel",
      "sorrels",
      "sovs",
      "speos",
      "speoses",
      "splore",
      "splores",
      "spool",
      "spooler",
      "spoolers",
      "spools",
      "spoor",
      "spoorer",
      "spoorers",
      "spoors",
      "spore",
      "spores",
      "velo",
      "velos",
      "verso",
      "versos",
      "voes",
      "vole",
      "voles",
      "volve",
      "volvell",
      "volvelle",
      "volvelles",
      "volvells",
      "volves"
    ],
    myWords: [],
    existsWordClass: "",
    existsWordIndex: -1,
    bonusIndex: 0,
    canCheck: false,
    sound: true,
    showWinAlert: false,
    showRankType: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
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

    // 在这里初始化节流变量
    this.isThrottled = false;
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
    console.log(currentPage)
    const pagePath = currentPage[currentPage.length - 1].route; // 当前页面的路径
    const params = `param=ok`; // 自定义参数

    return {
      title: '我发现了一个有趣的内容！',
      path: `${pagePath}?${params}`, // 带有自定义参数的页面路径
      imageUrl: '', // 可以设置分享图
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
    this.calculatePoints(inputWord, bonusLetter)

    if (this.data.myWords.length == 1) {
      this.showWinAlert()
    }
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

  toHelp: function () {
    wx.navigateTo({
      url: '/pages/help/index',
    })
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

  showWinAlert: function () {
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

  toHistory: function () {
    wx.navigateTo({
      url: '/pages/history/index',
    })
  },
})