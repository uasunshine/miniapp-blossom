const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()

exports.main = async (event, context) => {
  console.log('Event:', event)

  try {
    // 获取今天的题目
    const todayBlossom = await db.collection('blossom').where({
      published_date: event.published_date
    }).get()

    console.log('Today Blossom:', todayBlossom)
    if (todayBlossom.data.length === 0) {
      return {
        todayBlossom: null,
        todayResult: null
      }
    }

    // 获取今天的答题结果
    const todayResult = await db.collection('user_blossom').where({
      published_date: event.published_date,
      user_id: event.user_id
    }).get()

    console.log('Today Result:', todayResult)
    let resultData = null
    if (todayResult.data.length > 0) {
      resultData = todayResult.data[0]
    }

    return {
      todayBlossom: todayBlossom.data[0],
      todayResult: resultData
    }
  } catch (e) {
    console.error('Error:', e)
    return {
      todayBlossom: null,
      todayResult: null
    }
  }
}
