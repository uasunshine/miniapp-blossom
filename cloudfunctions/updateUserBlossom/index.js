// 1. 获取数据库引用
const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()
const _ = db.command;

// 存放结果，并返回最新的排行预览信息
exports.main = async (event, context) => {
  console.log(event.data)

  try {

    let saveResult;
    let saveResultId;
    // 1. 检查是否有 _id，如果没有就插入新数据
    if (event.data._id) {
      // 通过 _id 更新已有文档
      const docId = event.data._id
      delete event.data._id
      saveResult = await db.collection("user_blossom")
        .doc(docId)  // 通过传入的 _id 进行文档更新
        .set({
          data: event.data
        });
      
      saveResultId = event.data._id
    } else {
      // 没有 _id，插入新数据
      saveResult = await db.collection("user_blossom")
        .add({
          data: event.data
        });

      saveResultId = saveResult._id
    }
    console.log('保存数据结果:', saveResult);

    // 2. 获取排名前 3 的数据
    const rankResult = await db.collection("user_blossom")
      .where({
        blossom_id: event.data.blossom_id
      })
      .orderBy("rank_score", "desc")  // 排序条件，按分数降序
      .orderBy('updated_at', 'asc') // 根据更新时间，最先到相同分数的排名在前
      .limit(3)  // 返回前 3 名
      .get();

    const topUserBlossom = rankResult.data;  // 排名前 3 名的用户数据
    const userIds = topUserBlossom.map(item => item.user_id);  // 提取 user_id

    // 3. 获取对应的用户信息（头像、昵称等）
    const userInfoResult = await db.collection("user")
      .where({
        _id: _.in(userIds)  // 查询 users_id 在前 3 名的用户 ID 中的用户信息
      })
      .get();

    // 4. 合并排名数据和用户信息
    const mergedResult = topUserBlossom.map((userBlossom, index) => {
      const userInfo = userInfoResult.data.find(u => u._id === userBlossom.user_id);
      return {
        ...userBlossom,
        user_avatar: userInfo ? userInfo.avatar : '',  // 用户头像
        user_nickname: userInfo ? userInfo.nickname : '',  // 用户昵称
        rank_num: index + 1
      };
    });

    // 5. 获取我当前分数的排名位数
    const myRank = await db.collection("user_blossom")
      .where({
        blossom_id: event.data.blossom_id, // 当前题目ID
        rank_score: _.gte(event.data.rank_score), // 大于等于我的分数
        updated_at: _.lte(event.data.updated_at), // 同时更新时间小于我的
        user_id: _.neq(event.user_id) // 排除自己
      })
      .orderBy("rank_score", "desc")  // 排序条件，按分数降序
      .orderBy('updated_at', 'asc') // 根据更新时间，最先到相同分数的排名在前
      .count(); 
    
    let myRankNum = myRank.total + 1 // 在我前面的人数 + 1 是我当前的排名

    // 6. 返回结果
    return {
      saveResultId: saveResultId,   // 保存数据的结果
      rankResult: mergedResult, // 排行榜数据,
      myRank: myRankNum // 我的名次
    };
  } catch (error) {
    console.error('发生错误:', error);
    return null;
  }
}