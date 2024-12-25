const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database()
const _ = db.command;

exports.main = async (event, context) => {
  console.log(event)
  const pageNo = event.pageNo
  const pageSize = event.pageSize

  const justFriend = event.justFriend
  
  let rankList
  if (justFriend === true) {
    // 得到我邀请的人集合
    let myInvitedFriend = await db.collection('user_invited')
      .where({
        from_user_id: event.fromUserId
      })
      .get();
    
    const invitedUserIds = myInvitedFriend.data.map(item => item.to_user_id);  // 提取 邀请的user_id

    rankList = await db.collection('user_blossom')
      .field({
        words: false
      })
      .where({
        blossom_id: event.blossomId,
        user_id: _.in(invitedUserIds)
      })
      .limit(pageSize)
      .skip((pageNo - 1) * pageSize)
      .orderBy('rank_score', 'desc')
      .orderBy('updated_at', 'asc')
      .get();
  } else {
    // 获取今日用户的排行顺序
    rankList = await db.collection('user_blossom')
      .field({
        words: false
      })
      .where({
        blossom_id: event.blossomId,
      })
      .limit(pageSize)
      .skip((pageNo - 1) * pageSize)
      .orderBy('rank_score', 'desc')
      .orderBy('updated_at', 'asc')
      .get();
  }

  console.log(rankList)
  if (rankList.data.length === 0) {
    return null
  }

  rankBlossomList = rankList.data

  const userIds = rankBlossomList.map(item => item.user_id);  // 提取 user_id
  // 获取对应的用户信息（头像、昵称等）
  const userInfoResult = await db.collection("user")
    .where({
      _id: _.in(userIds)
    })
    .get();

  // 合并排名数据和用户信息
  const mergedResult = rankBlossomList.map((userBlossom, index) => {
    const userInfo = userInfoResult.data.find(u => u._id === userBlossom.user_id);
    return {
      ...userBlossom,
      user_avatar: userInfo ? userInfo.avatar : '',  // 用户头像
      user_nickname: userInfo ? userInfo.nickname : '',  // 用户昵称
      rank_num: index + 1
    };
  });

  return mergedResult

};
