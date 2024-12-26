const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database()
const _ = db.command;

// 获取openId云函数入口函数
exports.main = async (event, context) => {
  // 获取基础信息
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;

  // 获取到了用户openid信息，到云端查询，没有信息就保存，如果有信息就返回用户信息
  let userInfo = await db.collection("user")
    .where({
      openid: openid
    })
    .get();

  // 如果没有找到用户信息，就保存
  if (userInfo.data.length === 0) {
    const defaultAvatar = [
      'cloud://dev-3gd1fx5k95259d38.6465-dev-3gd1fx5k95259d38-1333154982/default_avatar/01.jpg',
      'cloud://dev-3gd1fx5k95259d38.6465-dev-3gd1fx5k95259d38-1333154982/default_avatar/02.jpg',
      'cloud://dev-3gd1fx5k95259d38.6465-dev-3gd1fx5k95259d38-1333154982/default_avatar/03.jpg',
      'cloud://dev-3gd1fx5k95259d38.6465-dev-3gd1fx5k95259d38-1333154982/default_avatar/04.jpg'
    ];
    const randomAvatar = defaultAvatar[Math.floor(Math.random() * defaultAvatar.length)];
    const randomNickname = `player${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 100)}`;

    // 创建新的用户信息
    await db.collection("user")
      .add({
        data: {
          openid: openid,
          nickname: randomNickname,
          avatar: randomAvatar,
          golden_count: 0,
          silver_count: 0,
          bronze_count: 0,
          created_at: event.created_at
        }
      });

    // 重新查询数据库，获取新创建的用户信息
    userInfo = await db.collection("user")
      .where({
        openid: openid
      })
      .get();
  }

  console.log('用户信息-------')
  console.log(userInfo.data[0])  // 返回查询结果中的第一个用户对象
  console.log('用户信息-------')

  return userInfo.data[0];  // 返回用户数据中的第一个对象
};
