const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()
const _ = db.command;

// 保存用户信息
exports.main = async (event, context) => {
  console.log(event)

  try {
    let docId = event.data._id
    delete event.data._id
    if (docId) {
      saveResult = await db.collection("user")
        .doc(docId)
        .update({
          data: event.data
        });
    }
    return saveResult
  } catch (error) {
    console.error('发生错误:', error);
    return {
      error: error.message  // 返回错误信息
    };
  }
}