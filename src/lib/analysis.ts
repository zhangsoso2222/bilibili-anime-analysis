// 弹幕分析引擎 - 情感分析、词频统计、时间轴分析

import {
  type DanmakuItem,
  type AnimeInfo,
  POSITIVE_WORDS,
  NEGATIVE_WORDS,
} from "./bilibili-data";

// ============ 中文分词（简易实现） ============

// 中文停用词
const STOP_WORDS = new Set([
  "的", "了", "在", "是", "我", "有", "和", "就", "不", "人", "都",
  "一", "一个", "上", "也", "很", "到", "说", "要", "去", "你", "会",
  "着", "没有", "看", "好", "自己", "这", "他", "她", "它", "们",
  "那", "被", "从", "把", "让", "用", "以", "为", "但", "如果",
  "还是", "已经", "可以", "这个", "那个", "什么", "怎么", "为什么",
  "啊", "吗", "呢", "吧", "呀", "哦", "嗯", "哈", "嘿", "诶",
  "太", "真", "好", "最", "更", "还", "再", "又", "也", "都",
  "能", "会", "想", "要", "敢", "肯", "得", "地", "了", "着",
  "过", "起", "开", "出", "来", "去", "下", "上", "中", "里",
  "其", "只", "才", "就", "却", "并", "且", "或", "而", "与",
]);

// 提取关键词（基于n-gram + 规则的简易中文分词）
function extractKeywords(text: string): string[] {
  const words: string[] = [];

  // 先提取2-4字组合
  for (let len = 4; len >= 2; len--) {
    for (let i = 0; i <= text.length - len; i++) {
      const gram = text.substring(i, i + len);
      // 过滤纯标点、数字、单字
      if (/^[\u4e00-\u9fa5]+$/.test(gram) && !STOP_WORDS.has(gram)) {
        words.push(gram);
      }
    }
  }

  // 也提取有意义的单字（不在停用词表中的）
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[\u4e00-\u9fa5]/.test(char) && !STOP_WORDS.has(char)) {
      words.push(char);
    }
  }

  return words;
}

// ============ 情感分析 ============

export type SentimentType = "positive" | "negative" | "neutral";

export interface SentimentResult {
  type: SentimentType;
  score: number; // -1 到 1
  positiveWords: string[];
  negativeWords: string[];
}

export function analyzeSentiment(text: string): SentimentResult {
  const positiveFound: string[] = [];
  const negativeFound: string[] = [];

  // 检查正面词
  for (const word of POSITIVE_WORDS) {
    if (text.includes(word)) {
      positiveFound.push(word);
    }
  }

  // 检查负面词
  for (const word of NEGATIVE_WORDS) {
    if (text.includes(word)) {
      negativeFound.push(word);
    }
  }

  // 计算情感分数
  const posScore = positiveFound.length;
  const negScore = negativeFound.length;
  const total = posScore + negScore;

  let type: SentimentType;
  let score: number;

  if (total === 0) {
    type = "neutral";
    score = 0;
  } else {
    score = (posScore - negScore) / total;
    if (score > 0.1) {
      type = "positive";
    } else if (score < -0.1) {
      type = "negative";
    } else {
      type = "neutral";
    }
  }

  return { type, score, positiveWords: positiveFound, negativeWords: negativeFound };
}

// ============ 词频统计 ============

export interface WordFrequency {
  word: string;
  count: number;
  percentage: number;
}

export function extractWordFrequencies(danmakuList: DanmakuItem[], topN: number = 30): WordFrequency[] {
  const freqMap = new Map<string, number>();

  for (const danmaku of danmakuList) {
    const keywords = extractKeywords(danmaku.text);
    for (const word of keywords) {
      freqMap.set(word, (freqMap.get(word) || 0) + 1);
    }
  }

  const total = Array.from(freqMap.values()).reduce((sum, count) => sum + count, 0);
  const sorted = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN);

  return sorted.map(([word, count]) => ({
    word,
    count,
    percentage: Math.round((count / total) * 10000) / 100,
  }));
}

// ============ 弹幕时间轴分析 ============

export interface TimeBucket {
  timeStart: number; // 秒
  timeEnd: number;
  timeLabel: string;
  count: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
}

export function analyzeDanmakuByTimeline(
  danmakuList: DanmakuItem[],
  duration: number,
  bucketCount: number = 30
): TimeBucket[] {
  const bucketSize = duration / bucketCount;
  const buckets: TimeBucket[] = [];

  // 初始化桶
  for (let i = 0; i < bucketCount; i++) {
    const timeStart = Math.round(i * bucketSize);
    const timeEnd = Math.round((i + 1) * bucketSize);
    const startMin = Math.floor(timeStart / 60);
    const startSec = timeStart % 60;
    buckets.push({
      timeStart,
      timeEnd,
      timeLabel: `${startMin}:${startSec.toString().padStart(2, "0")}`,
      count: 0,
      positiveCount: 0,
      negativeCount: 0,
      neutralCount: 0,
    });
  }

  // 分配弹幕到桶
  for (const danmaku of danmakuList) {
    const bucketIndex = Math.min(
      Math.floor(danmaku.time / bucketSize),
      bucketCount - 1
    );
    const sentiment = analyzeSentiment(danmaku.text);
    const bucket = buckets[bucketIndex];
    bucket.count++;
    if (sentiment.type === "positive") bucket.positiveCount++;
    else if (sentiment.type === "negative") bucket.negativeCount++;
    else bucket.neutralCount++;
  }

  return buckets;
}

// ============ 热力图数据 ============

export interface HeatmapCell {
  x: number; // 时间段索引
  y: number; // 情感类型: 0=正面, 1=中性, 2=负面
  value: number;
  xLabel: string;
  yLabel: string;
}

export function generateHeatmapData(timeline: TimeBucket[]): HeatmapCell[] {
  const cells: HeatmapCell[] = [];
  const yLabels = ["正面", "中性", "负面"];
  const fields: ("positiveCount" | "neutralCount" | "negativeCount")[] = [
    "positiveCount",
    "neutralCount",
    "negativeCount",
  ];

  for (let x = 0; x < timeline.length; x++) {
    for (let y = 0; y < 3; y++) {
      cells.push({
        x,
        y,
        value: timeline[x][fields[y]],
        xLabel: timeline[x].timeLabel,
        yLabel: yLabels[y],
      });
    }
  }

  return cells;
}

// ============ 综合分析 ============

export interface AnimeAnalysis {
  anime: AnimeInfo;
  danmakuList: DanmakuItem[];
  sentimentSummary: {
    positive: number;
    negative: number;
    neutral: number;
    averageScore: number;
  };
  topWords: WordFrequency[];
  timeline: TimeBucket[];
  heatmap: HeatmapCell[];
  interestFocus: string[];
}

export function analyzeAnime(anime: AnimeInfo, danmakuList: DanmakuItem[]): AnimeAnalysis {
  // 情感分析汇总
  let positive = 0;
  let negative = 0;
  let neutral = 0;
  let totalScore = 0;

  for (const danmaku of danmakuList) {
    const result = analyzeSentiment(danmaku.text);
    if (result.type === "positive") positive++;
    else if (result.type === "negative") negative++;
    else neutral++;
    totalScore += result.score;
  }

  const averageScore = danmakuList.length > 0 ? totalScore / danmakuList.length : 0;

  // 词频统计
  const topWords = extractWordFrequencies(danmakuList, 30);

  // 时间轴分析
  const timeline = analyzeDanmakuByTimeline(danmakuList, anime.duration);

  // 热力图数据
  const heatmap = generateHeatmapData(timeline);

  // 提取兴趣焦点
  const interestFocus = extractInterestFocus(topWords, danmakuList);

  return {
    anime,
    danmakuList,
    sentimentSummary: {
      positive,
      negative,
      neutral,
      averageScore: Math.round(averageScore * 100) / 100,
    },
    topWords,
    timeline,
    heatmap,
    interestFocus,
  };
}

// 提取用户兴趣焦点
function extractInterestFocus(
  topWords: WordFrequency[],
  danmakuList: DanmakuItem[]
): string[] {
  const focuses: string[] = [];

  // 角色关注
  const characterWords = topWords.filter((w) =>
    ["芙莉莲", "辛美尔", "五条悟", "乙骨", "夏油杰", "虎杖", "惠", "炭治郎",
      "弥豆子", "善逸", "伊之助", "艾伦", "三笠", "兵长", "阿尔敏",
      "阿尼亚", "洛伊德", "约尔", "次子", "达米安", "贝姬", "邦德"].some(
      (name) => w.word.includes(name)
    )
  );
  if (characterWords.length > 0) {
    focuses.push(
      `角色关注度极高：${characterWords.slice(0, 3).map((w) => w.word).join("、")}等角色引发大量讨论，角色塑造深入人心`
    );
  }

  // 制作质量
  const qualityWords = topWords.filter((w) =>
    ["画质", "作画", "制作", "经费", "特效", "画面", "画风", "分镜"].some(
      (k) => w.word.includes(k)
    )
  );
  if (qualityWords.length > 0) {
    focuses.push(
      `制作质量备受认可：观众频繁提及${qualityWords.map((w) => w.word).join("、")}，对动画制作水平给予高度评价`
    );
  }

  // 情感共鸣
  const emotionWords = topWords.filter((w) =>
    ["感动", "泪目", "哭", "笑死", "搞笑", "治愈", "温馨", "催泪"].some(
      (k) => w.word.includes(k)
    )
  );
  if (emotionWords.length > 0) {
    focuses.push(
      `强烈情感共鸣：弹幕中频繁出现${emotionWords.map((w) => w.word).join("、")}，表明作品成功触达观众情感`
    );
  }

  // 剧情讨论
  const plotWords = topWords.filter((w) =>
    ["剧情", "结局", "神作", "高潮", "反转", "燃", "热血"].some(
      (k) => w.word.includes(k)
    )
  );
  if (plotWords.length > 0) {
    focuses.push(
      `剧情讨论热烈：${plotWords.map((w) => w.word).join("、")}等关键词反映观众对剧情走向的高度关注`
    );
  }

  // 音乐
  const musicWords = topWords.filter((w) =>
    ["音乐", "BGM", "op", "ed", "配乐", "主题曲"].some(
      (k) => w.word.includes(k) || w.word.toLowerCase().includes(k.toLowerCase())
    )
  );
  if (musicWords.length > 0) {
    focuses.push(
      `音乐备受好评：${musicWords.map((w) => w.word).join("、")}相关讨论频繁，音乐为作品增色不少`
    );
  }

  // 战斗/动作
  const actionWords = topWords.filter((w) =>
    ["战斗", "帅", "厉害", "强", "技能", "呼吸", "领域"].some(
      (k) => w.word.includes(k)
    )
  );
  if (actionWords.length > 0) {
    focuses.push(
      `战斗场面引人注目：${actionWords.slice(0, 3).map((w) => w.word).join("、")}等词汇高频出现，战斗表现力获得观众认可`
    );
  }

  // 默认焦点
  if (focuses.length === 0) {
    focuses.push(
      `观众讨论集中在${topWords.slice(0, 5).map((w) => w.word).join("、")}等话题，整体评价积极`
    );
  }

  return focuses;
}

// ============ 全局汇总 ============

export interface GlobalSummary {
  totalDanmaku: number;
  totalPositive: number;
  totalNegative: number;
  totalNeutral: number;
  averageSentiment: number;
  mostPopularAnime: string;
  mostPositiveAnime: string;
  globalTopWords: WordFrequency[];
}

export function generateGlobalSummary(analyses: AnimeAnalysis[]): GlobalSummary {
  let totalDanmaku = 0;
  let totalPositive = 0;
  let totalNegative = 0;
  let totalNeutral = 0;
  let totalScore = 0;

  let maxDanmaku = 0;
  let mostPopularAnime = "";
  let maxPositiveRatio = 0;
  let mostPositiveAnime = "";

  const allDanmaku: DanmakuItem[] = [];

  for (const analysis of analyses) {
    totalDanmaku += analysis.danmakuList.length;
    totalPositive += analysis.sentimentSummary.positive;
    totalNegative += analysis.sentimentSummary.negative;
    totalNeutral += analysis.sentimentSummary.neutral;
    totalScore += analysis.sentimentSummary.averageScore;
    allDanmaku.push(...analysis.danmakuList);

    if (analysis.danmakuList.length > maxDanmaku) {
      maxDanmaku = analysis.danmakuList.length;
      mostPopularAnime = analysis.anime.title;
    }

    const positiveRatio =
      analysis.sentimentSummary.positive / analysis.danmakuList.length;
    if (positiveRatio > maxPositiveRatio) {
      maxPositiveRatio = positiveRatio;
      mostPositiveAnime = analysis.anime.title;
    }
  }

  return {
    totalDanmaku,
    totalPositive,
    totalNegative,
    totalNeutral,
    averageSentiment: Math.round((totalScore / analyses.length) * 100) / 100,
    mostPopularAnime,
    mostPositiveAnime,
    globalTopWords: extractWordFrequencies(allDanmaku, 20),
  };
}
