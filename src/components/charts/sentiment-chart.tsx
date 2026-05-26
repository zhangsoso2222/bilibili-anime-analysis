"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface SentimentSummary {
  positive: number;
  negative: number;
  neutral: number;
  averageScore: number;
}

interface DanmakuItem {
  id: number;
  text: string;
  time: number;
  likeCount: number;
}

interface SentimentChartProps {
  sentiment: SentimentSummary;
  danmakuList: DanmakuItem[];
  color: string;
}

const POSITIVE_WORDS = [
  "好看", "厉害", "感动", "泪目", "笑死", "太棒了", "神作", "催泪", "可爱",
  "帅", "精彩", "震撼", "热血", "优秀", "完美", "妙啊", "牛", "绝了", "赞",
  "爱了", "好家伙", "太强了", "巅峰", "经典", "治愈", "温馨", "甜蜜", "浪漫",
  "酷", "炫酷", "惊艳", "出色", "燃", "爽", "痛快", "过瘾", "给力", "到位",
  "绝美", "天花板", "艺术", "封神", "无敌", "爆哭", "太好看了", "停不下来", "上头",
];

const NEGATIVE_WORDS = [
  "烂", "差", "无聊", "失望", "垃圾", "恶心", "难受", "痛苦", "烂尾",
  "崩了", "崩坏", "拖沓", "水", "注水", "低俗", "不行", "退钱", "坑",
  "弃了", "弃番", "血压", "窒息", "下头", "离大谱", "迷惑", "无语",
];

const SENTIMENT_COLORS = {
  positive: "#4ade80",
  negative: "#f87171",
  neutral: "#fbbf24",
};

function analyzeSentiment(text: string): "positive" | "negative" | "neutral" {
  let posScore = 0;
  let negScore = 0;
  for (const word of POSITIVE_WORDS) {
    if (text.includes(word)) posScore++;
  }
  for (const word of NEGATIVE_WORDS) {
    if (text.includes(word)) negScore++;
  }
  if (posScore > negScore) return "positive";
  if (negScore > posScore) return "negative";
  return "neutral";
}

export default function SentimentChart({ sentiment, danmakuList, color }: SentimentChartProps) {
  const total = sentiment.positive + sentiment.negative + sentiment.neutral;

  // 饼图数据
  const pieData = [
    { name: "正面", value: sentiment.positive, color: SENTIMENT_COLORS.positive },
    { name: "中性", value: sentiment.neutral, color: SENTIMENT_COLORS.neutral },
    { name: "负面", value: sentiment.negative, color: SENTIMENT_COLORS.negative },
  ];

  // 按时间段统计情感分布（每10秒为一个单位取前10个时间段的柱状图）
  const segmentCount = 10;
  const duration = danmakuList.length > 0
    ? Math.max(...danmakuList.map((d) => d.time))
    : 100;
  const segmentSize = duration / segmentCount;

  const barData = Array.from({ length: segmentCount }, (_, i) => {
    const segmentDanmaku = danmakuList.filter(
      (d) => d.time >= i * segmentSize && d.time < (i + 1) * segmentSize
    );
    return {
      时间段: `${Math.floor((i * segmentSize) / 60)}:${Math.floor((i * segmentSize) % 60).toString().padStart(2, "0")}`,
      正面: segmentDanmaku.filter((d) => analyzeSentiment(d.text) === "positive").length,
      中性: segmentDanmaku.filter((d) => analyzeSentiment(d.text) === "neutral").length,
      负面: segmentDanmaku.filter((d) => analyzeSentiment(d.text) === "negative").length,
    };
  });

  // 弹幕情感示例
  const positiveExamples = danmakuList
    .filter((d) => analyzeSentiment(d.text) === "positive")
    .slice(0, 5);
  const negativeExamples = danmakuList
    .filter((d) => analyzeSentiment(d.text) === "negative")
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* 情感汇总指标 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 rounded-lg" style={{ background: "rgba(74,222,128,0.1)" }}>
          <p className="text-3xl font-bold text-[#4ade80]">
            {((sentiment.positive / total) * 100).toFixed(1)}%
          </p>
          <p className="text-sm text-gray-300 mt-1">正面情感</p>
          <p className="text-xs text-gray-400">{sentiment.positive} 条</p>
        </div>
        <div className="text-center p-4 rounded-lg" style={{ background: "rgba(251,191,36,0.1)" }}>
          <p className="text-3xl font-bold text-[#fbbf24]">
            {((sentiment.neutral / total) * 100).toFixed(1)}%
          </p>
          <p className="text-sm text-gray-300 mt-1">中性情感</p>
          <p className="text-xs text-gray-400">{sentiment.neutral} 条</p>
        </div>
        <div className="text-center p-4 rounded-lg" style={{ background: "rgba(248,113,113,0.1)" }}>
          <p className="text-3xl font-bold text-[#f87171]">
            {((sentiment.negative / total) * 100).toFixed(1)}%
          </p>
          <p className="text-sm text-gray-300 mt-1">负面情感</p>
          <p className="text-xs text-gray-400">{sentiment.negative} 条</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 饼图 */}
        <div>
          <h4 className="text-sm font-medium text-gray-200 mb-2">情感占比分布</h4>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1d2e",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number, name: string) => [
                    `${value} 条 (${((value / total) * 100).toFixed(1)}%)`,
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 text-xs text-gray-300">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* 柱状图 - 按时间段 */}
        <div>
          <h4 className="text-sm font-medium text-gray-200 mb-2">各时段情感分布</h4>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  dataKey="时间段"
                  stroke="rgba(255,255,255,0.4)"
                  tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 10 }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.4)"
                  tick={{ fill: "rgba(255,255,255,0.8)", fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1d2e",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="正面" fill="#4ade80" radius={[2, 2, 0, 0]} />
                <Bar dataKey="中性" fill="#fbbf24" radius={[2, 2, 0, 0]} />
                <Bar dataKey="负面" fill="#f87171" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 弹幕情感示例 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-medium text-[#4ade80] mb-2">正面弹幕示例</h4>
          <div className="space-y-1.5">
            {positiveExamples.map((d) => (
              <div
                key={d.id}
                className="px-3 py-1.5 rounded text-sm bg-[#4ade80]/10 text-[#4ade80] border border-[#4ade80]/20"
              >
                {d.text}
              </div>
            ))}
            {positiveExamples.length === 0 && (
              <p className="text-sm text-gray-400">暂无正面弹幕</p>
            )}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium text-[#f87171] mb-2">负面弹幕示例</h4>
          <div className="space-y-1.5">
            {negativeExamples.map((d) => (
              <div
                key={d.id}
                className="px-3 py-1.5 rounded text-sm bg-[#f87171]/10 text-[#f87171] border border-[#f87171]/20"
              >
                {d.text}
              </div>
            ))}
            {negativeExamples.length === 0 && (
              <p className="text-sm text-gray-400">暂无负面弹幕</p>
            )}
          </div>
        </div>
      </div>

      {/* 情感评分 */}
      <div className="p-4 rounded-lg bg-white/5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-300">综合情感评分</span>
          <span
            className="text-2xl font-bold"
            style={{
              color:
                sentiment.averageScore > 0.2
                  ? "#4ade80"
                  : sentiment.averageScore < -0.2
                  ? "#f87171"
                  : "#fbbf24",
            }}
          >
            {sentiment.averageScore > 0 ? "+" : ""}
            {sentiment.averageScore.toFixed(2)}
          </span>
        </div>
        <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${((sentiment.averageScore + 1) / 2) * 100}%`,
              backgroundColor:
                sentiment.averageScore > 0.2
                  ? "#4ade80"
                  : sentiment.averageScore < -0.2
                  ? "#f87171"
                  : "#fbbf24",
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>-1 (极端负面)</span>
          <span>0 (中性)</span>
          <span>+1 (极端正面)</span>
        </div>
      </div>
    </div>
  );
}
