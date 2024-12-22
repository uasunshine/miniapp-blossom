const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()
const _ = db.command;
exports.main = async (event, context) => {
  console.log(event.todayDate)
  const blossom = await db.collection('blossom').where({
    published_date: _.lte(event.todayDate)
  })
  .orderBy('published_date', 'desc')
  .limit(7)
  .get()

  if (blossom.data.length === 0) {
    return null
  } else {
    return blossom.data
  }
}
