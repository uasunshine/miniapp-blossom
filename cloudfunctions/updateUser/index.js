const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()
const _ = db.command;

// 保存用户信息
exports.main = async (event, context) => {
  console.log(event.data)

  try {
    // 1. 存储数据
    let saveResult;
    // 1. 检查是否有 _id，如果没有就插入新数据
    if (event._id) {
      // 通过 _id 更新已有文档
      saveResult = await db.collection("user")
        .doc(event._id)  // 通过传入的 _id 进行文档更新
        .set({
          data: event.data
        });
    } else {
      // 没有 _id，插入新数据
      saveResult = await db.collection("user")
        .add({
          data: event.data
        });
    }
    console.log('保存数据结果:', saveResult);
  } catch (error) {
    console.error('发生错误:', error);
    return {
      error: error.message  // 返回错误信息
    };
  }
}