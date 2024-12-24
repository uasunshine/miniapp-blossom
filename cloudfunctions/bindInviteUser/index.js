const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database()
const _ = db.command;

// 获取openId云函数入口函数
exports.main = async (event, context) => {

  console.log(event)
  // 获取到了用户openid信息，到云端查询，没有信息就保存，如果有信息就返回用户信息
  let userInfo = await db.collection("user_invited")
    .where(event.data)
    .get();

  // 如果没有找到用户信息，就保存
  if (userInfo.data.length === 0) {
    // 创建新的用户信息
    await db.collection("user_invited")
      .add({
        data: event.data
      });
  }
};
