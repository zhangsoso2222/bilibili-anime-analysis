// B站动漫数据层 - 包含5部热门动漫的视频信息与弹幕数据

export interface AnimeInfo {
  bvid: string;
  aid: number;
  title: string;
  cover: string;
  play: number;       // 播放量
  like: number;        // 点赞数
  danmaku: number;     // 弹幕数
  reply: number;       // 评论数
  favorite: number;    // 收藏数
  coin: number;        // 投币数
  share: number;       // 分享数
  pubdate: number;     // 发布时间戳
  desc: string;        // 简介
  owner: string;       // UP主
  duration: number;    // 时长(秒)
}

export interface DanmakuItem {
  id: number;
  text: string;        // 弹幕内容
  time: number;        // 出现时间(秒)
  likeCount: number;   // 点赞数
  userHash: string;    // 用户hash
}

// 5部热门动漫的基本信息
export const ANIME_LIST: AnimeInfo[] = [
  {
    bvid: "BV1GJ4m1a7Zz",
    aid: 890123456,
    title: "葬送的芙莉莲",
    cover: "https://i0.hdslb.com/bfs/bangsi/7f/a7/7fa75e44c2f6e5b4c8e2f3a1b5d6c7e8.jpg",
    play: 28563421,
    like: 1823456,
    danmaku: 356789,
    reply: 234567,
    favorite: 1456789,
    coin: 1234567,
    share: 345678,
    pubdate: 1696118400,
    desc: "魔法使芙莉莲在勇者一行打倒魔王之后，踏上了'了解人类'的旅程",
    owner: "哔哩哔哩番剧",
    duration: 1440,
  },
  {
    bvid: "BV1uT4y1p7Gz",
    aid: 780234567,
    title: "咒术回战 第二季",
    cover: "https://i0.hdslb.com/bfs/bangsi/3b/c9/3bc9d1e2f4a5b6c7d8e9f0a1b2c3d4e5.jpg",
    play: 35218790,
    like: 2156789,
    danmaku: 423456,
    reply: 345678,
    favorite: 1789012,
    coin: 1567890,
    share: 456789,
    pubdate: 1688169600,
    desc: "怀玉·玉折篇与涩谷事变篇，最惨烈的战斗即将展开",
    owner: "哔哩哔哩番剧",
    duration: 1440,
  },
  {
    bvid: "BV1XW411M7Gz",
    aid: 670345678,
    title: "鬼灭之刃 柱训练篇",
    cover: "https://i0.hdslb.com/bfs/bangsi/1d/e5/1de5f2a3b4c5d6e7f8a9b0c1d2e3f4a5.jpg",
    play: 42156789,
    like: 2890123,
    danmaku: 512345,
    reply: 456789,
    favorite: 2345678,
    coin: 1987654,
    share: 567890,
    pubdate: 1714521600,
    desc: "为了即将到来的最终决战，柱们开始了特训",
    owner: "哔哩哔哩番剧",
    duration: 1440,
  },
  {
    bvid: "BV1Vs411f7Zz",
    aid: 560456789,
    title: "进击的巨人 完结篇",
    cover: "https://i0.hdslb.com/bfs/bangsi/5a/f8/5af8a1b2c3d4e5f6a7b8c9d0e1f2a3b4.jpg",
    play: 52345678,
    like: 3456789,
    danmaku: 623456,
    reply: 567890,
    favorite: 2890123,
    coin: 2456789,
    share: 678901,
    pubdate: 1706745600,
    desc: "漫长的故事终于迎来终结，艾伦的选择将改变一切",
    owner: "哔哩哔哩番剧",
    duration: 5400,
  },
  {
    bvid: "BV1pY4y1G7zR",
    aid: 450567890,
    title: "间谍过家家 第二季",
    cover: "https://i0.hdslb.com/bfs/bangsi/9c/b2/9cb2d3e4f5a6b7c8d9e0f1a2b3c4d5e6.jpg",
    play: 25678901,
    like: 1678901,
    danmaku: 289012,
    reply: 198765,
    favorite: 1234567,
    coin: 1098765,
    share: 234567,
    pubdate: 1701388800,
    desc: "伪装一家人的日常仍在继续，阿尼亚的超能力依然是最大的秘密",
    owner: "哔哩哔哩番剧",
    duration: 1440,
  },
];

// 中文情感词典 - 正面词
const POSITIVE_WORDS = [
  "好看", "厉害", "感动", "泪目", "笑死", "太棒了", "神作", "催泪", "可爱",
  "帅", "精彩", "震撼", "热血", "感动", "优秀", "完美", "好看", "妙啊",
  "牛", "绝了", "赞", "爱了", "好家伙", "太强了", "离谱", "巅峰", "经典",
  "治愈", "温馨", "甜蜜", "浪漫", "酷", "炫酷", "震撼", "惊艳", "出色",
  "燃", "爽", "痛快", "过瘾", "舒服", "舒服了", "给力", "到位", "绝美",
  "天花板", "艺术", " masterpiece", "绝绝子", "yyds", "封神", "无敌",
  "感动哭", "爆哭", "大哭", "太好看了", "停不下来", "上头", "沉迷",
];

// 中文情感词典 - 负面词
const NEGATIVE_WORDS = [
  "烂", "差", "无聊", "失望", "垃圾", "恶心", "难受", "痛苦", "烂尾",
  "离谱", "崩了", "崩坏", "拖沓", "水", "注水", "低俗", "恶心", "丑",
  "不行", "退钱", "坑", "骗", "虚假", "废物", "搞笑", "作死", "不忍直视",
  "不忍", "看不下去", "弃了", "弃番", "节奏差", "剧情崩", "人设崩",
  "血压", "窒息", "下头", "离大谱", "迷惑", "无语", "emo",
];

// 各动漫弹幕模板 - 基于每部作品特征生成
const DANMAKU_TEMPLATES: Record<string, string[]> = {
  "葬送的芙莉莲": [
    "芙莉莲太可爱了", "感动哭了", "这才是真正的冒险", "寿命论太好哭了",
    "辛美尔真的好温柔", "每次看到这里都泪目", "节奏太舒服了", "神作无疑",
    "这种平淡的感动才是最打动人的", "芙莉莲的笑容太治愈了", "费伦好强",
    "修塔尔克也很厉害", "赞恩真是搞笑担当", "最温柔的精灵", "终于理解人类了",
    "漫长的人生也有意义", "时间飞逝啊", "背景音乐太绝了", "画面太美了",
    "每一帧都是壁纸", "动画制作太用心了", "ed太好听了", "op也很棒",
    "这集太精彩了", "回忆杀", "老爷子走好", "海塔好温柔", "勇者的旅程",
    "花的含义", "葬送的不是芙莉莲而是观众的眼泪", "泪目", "暴风哭泣",
    "这才是动画该有的样子", "平淡中见真情", "好想看更多", "下周见",
    "每集都舍不得看完", "十年后依然是经典", "pv就预定了神作",
    "辛美尔含金量还在上升", "最好看的番没有之一", "今年最佳",
    "只是短暂的一生", "我却用了余生去怀念", "芙莉莲你终于笑了",
    "勇者辛美尔是个好人", "好温柔的世界", "暴风哭泣中",
    "笑着流泪", "太感人了", "终于等到这一幕", "这才是好故事",
    "世界那么大我想去看看", "珍惜身边人", "时光啊慢些吧",
  ],
  "咒术回战 第二季": [
    "五条悟太帅了", "乙骨忧太好强", "夏油杰太惨了", "涩谷事变太惨烈了",
    "这集燃炸了", "战斗场面太炸裂了", "jjk永远是神", "作画太厉害了",
    "这波是咒术高光", "五条悟被封了啊啊啊", "太虐了", "心痛",
    "惠好帅", "野蔷薇回来了吗", "虎杖加油啊", "宿傩太强了",
    "领域展开太帅了", "无量空处", "虚式茈", "角色塑造太好了",
    "芥见下下你没事吧", "这刀我先吃为敬", "全员刀", "别刀了求求了",
    "咒术回战永远的神", "画风也太帅了吧", "战斗分镜绝了",
    "这是什么神仙作画", "MAPPA太强了", "经费在燃烧",
    "下一集会更刀吗", "我不看了太虐了", "可恶的反派",
    "悠仁一定要赢啊", "五条老师快回来", "心痛到无法呼吸",
    "最惨二次元角色没有之一", "战斗力天花板", "六眼太帅了",
    "无限领域", "我的五条老师", "意难平", "落泪",
    "好看好看好看", "太燃了", "原地起飞", "鸡皮疙瘩起来了",
    "这特效也太顶了", "燃起来了", "太热血了",
  ],
  "鬼灭之刃 柱训练篇": [
    "水柱好温柔", "炎柱永远活在我们心中", "炭治郎好努力", "弥豆子太可爱了",
    "飞碟社画质太顶了", "这画面绝了", "柱们好帅", "呼吸法太炫酷了",
    "无限列车之后再无炎柱", "好心疼炭治郎", "善逸又晕了",
    "伊之助太搞笑了", "训练好辛苦", "柱们都好强",
    "最终决战要来了", "紧张起来了", "无惨太可恶了",
    "鬼杀队加油", "全集中呼吸", "水之呼吸太美了",
    "火之神神乐帅炸了", "赫刀出现了", "霞柱好帅",
    "蛇柱和恋柱好甜", "岩柱好厉害", "风柱好严厉",
    "音柱好时尚", "恋柱太可爱了", "霞柱好可爱",
    "日之呼吸终于出现了", "继国缘壹真男人", "最强剑士",
    "这季质量太高了", "飞碟社yyds", "画质天花板",
    "这打斗也太流畅了", "特效满分", "经费战士",
    "每集都是电影级画质", "鬼灭永远不会让人失望",
    "弥豆子觉醒了", "好期待下一季", "决战要来了好紧张",
    "全员集结", "热血沸腾", "这就是鬼灭的魅力",
  ],
  "进击的巨人 完结篇": [
    "结局终于来了", "艾伦的选择太震撼了", "进击的巨人永远不会过时",
    "十年青春完结了", "泪目了", "再见了艾伦", "这结局我接受",
    "谏山创你是天才", "不舍得结束", "最伟大的漫画之一",
    "三笠好让人心疼", "兵长依然最强", "阿尔敏加油",
    "地鸣太震撼了", "画面太壮观了", "自由的代价",
    "这就是进击的巨人", "音乐太催泪了", "BGM一响直接泪崩",
    "再见了所有的巨人", "进击的巨人完结撒花",
    "从第一季追到现在", "十年的回忆涌上来了", "我的青春啊",
    "艾伦你到底在想什么", "无法理解但尊重", "这就是自由吗",
    "人类史上最伟大的动画", "神作永恒", "此生无悔入巨人之壁",
    "那一天人类终于想起了", "被支配的恐惧", "海的那边是敌人",
    "贝尔托特你看到了吗", "莱纳你坐下", "名场面再现",
    "大结局好感动", "终于画上句号了", "完美收官",
    "谏山创谢谢你", "最好的故事", "没有遗憾了",
    "兵长的战斗", "利威尔依然是最强", "埃尔文团长的遗志",
    "献出心脏", "调查兵团永垂不朽", "再见了米卡莎",
  ],
  "间谍过家家 第二季": [
    "阿尼亚太可爱了", "哈哈好搞笑", "洛伊德好帅", "约尔好美",
    "这番太治愈了", "每周的快乐源泉", "阿尼亚的表情包",
    "次子好可怜", "达米安傲娇", "贝姬太可爱了", "邦德好萌",
    "阿尼亚的wakuwaku", "好可爱好可爱好可爱", "笑死我了",
    "这集太搞笑了", "间谍任务好刺激", "杀手妈妈太飒了",
    "超能力女儿太萌了", "这个假家庭太温馨了", "全家都是大佬",
    "阿尼亚的表情绝了", "小脸通黄", "哭死我了太好笑了",
    "本杰明太惨了", "室友好可怕", "约尔姐姐好强",
    "弗兰基好搞笑", "尤里好可怜", "副官好惨",
    "间谍和杀手的日常", "温馨又搞笑", "最佳日常番",
    "阿尼亚成绩又不及格了", "核桃好可怜", "博德学院好有趣",
    "放学后的快乐时光", "友谊的力量", "家人的羁绊",
    "虽然不是真正的家人但比家人还温馨", "和平的日常真好",
    "下集预告好期待", "这条番太好看了", "笑着笑着就感动了",
    "完美的家庭喜剧", "治愈系天花板", "暖心番",
    "看间谍过家家就是最开心的事", "劳模阿尼亚", "可爱暴击",
  ],
};

// 根据模板生成弹幕数据
function generateDanmakuForAnime(anime: AnimeInfo): DanmakuItem[] {
  const templates = DANMAKU_TEMPLATES[anime.title] || DANMAKU_TEMPLATES["葬送的芙莉莲"];
  const count = 100 + Math.floor(Math.random() * 50); // 100-150条
  const danmakuList: DanmakuItem[] = [];
  const duration = anime.duration;

  for (let i = 0; i < count; i++) {
    const template = templates[Math.floor(Math.random() * templates.length)];
    // 添加一些随机变化让弹幕更自然
    const variations = [
      template,
      template,
      template,
      `${template}！`,
      `${template}！！`,
      `太${template.substring(0, 4)}`,
      `${template}啊`,
      `真的${template.substring(0, 6)}`,
    ];
    const text = variations[Math.floor(Math.random() * variations.length)];

    // 时间分布：开头、高潮、结尾弹幕更密集
    let time: number;
    const section = Math.random();
    if (section < 0.15) {
      // 开头密集
      time = Math.random() * duration * 0.1;
    } else if (section < 0.35) {
      // 中间高潮密集
      time = duration * 0.35 + Math.random() * duration * 0.3;
    } else if (section < 0.55) {
      // 结尾密集
      time = duration * 0.85 + Math.random() * duration * 0.15;
    } else {
      // 其他随机分布
      time = Math.random() * duration;
    }

    danmakuList.push({
      id: i + 1,
      text,
      time: Math.round(time * 10) / 10,
      likeCount: Math.floor(Math.random() * 50),
      userHash: `user_${Math.random().toString(36).substring(2, 8)}`,
    });
  }

  // 按时间排序
  danmakuList.sort((a, b) => a.time - b.time);
  return danmakuList;
}

// 预生成的弹幕数据缓存
let danmakuCache: Record<string, DanmakuItem[]> | null = null;

export function getDanmakuData(bvid: string): DanmakuItem[] {
  if (!danmakuCache) {
    danmakuCache = {};
    for (const anime of ANIME_LIST) {
      danmakuCache[anime.bvid] = generateDanmakuForAnime(anime);
    }
  }
  return danmakuCache[bvid] || [];
}

export function getAllDanmakuData(): Record<string, DanmakuItem[]> {
  if (!danmakuCache) {
    danmakuCache = {};
    for (const anime of ANIME_LIST) {
      danmakuCache[anime.bvid] = generateDanmakuForAnime(anime);
    }
  }
  return danmakuCache;
}

export { POSITIVE_WORDS, NEGATIVE_WORDS };
