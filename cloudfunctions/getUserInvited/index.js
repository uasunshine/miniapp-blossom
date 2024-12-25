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
  let invitedUser = await db.collection("user_invited")
    .where({
      from_user_id: event.fromUserId
    })
    .get();

  // 如果没有找到用户信息，就保存
  if (invitedUser.data.length === 0) {
    return null
  }

  const invitedUserIds = invitedUser.data.map(item => item.to_user_id);  // 提取 邀请的user_id
  // 获取对应的用户信息（头像、昵称等）
  const invitedUserInfo = await db.collection("user")
    .where({
      _id: _.in(invitedUserIds)
    })
    .get();

  if (invitedUserInfo.data.length === 0) {
    return null
  }

  return invitedUserInfo.data
};
