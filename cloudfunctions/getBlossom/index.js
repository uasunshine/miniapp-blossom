const cloud = require('wx-server-sdk');
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  console.log('查询日期：', event.todayDate);

  // 获取过去15天内的 Blossom 数据
  const blossom = await db.collection('blossom')
    .where({
      published_date: _.lte(event.todayDate)  // 日期条件， <= 当前日期
    })
    .orderBy('published_date', 'desc')  // 按照发布时间降序排序
    .limit(15)  // 只获取前15条数据
    .get();

  if (blossom.data.length === 0) {
    return null;  // 如果没有数据，返回空
  }

  // 获取用户得分信息并添加到每个blossom记录中
  const result = await Promise.all(blossom.data.map(async (blossomItem) => {
    // 查询对应的 user_blossom 数据，获取得分
    const userBlossom = await db.collection('user_blossom')
      .where({
        blossom_id: blossomItem._id,  // 查找与当前blossom记录匹配的user_blossom记录
        user_id: event.user_id
      })
      .get();

    // 获取得分，假设这里取第一个匹配的记录
    const rankScore = userBlossom.data.length > 0 ? userBlossom.data[0].rank_score : 0;

    // 返回合并后的数据
    return {
      ...blossomItem,
      rank_score: rankScore  // 添加用户的得分信息
    };
  }));

  return result;  // 返回带有得分信息的blossom数据
};
