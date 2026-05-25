"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface WordFrequency {
  word: string;
  count: number;
  percentage: number;
}

interface WordCloudChartProps {
  words: WordFrequency[];
  color: string;
}

export default function WordCloudChart({ words, color }: WordCloudChartProps) {
  // 取TOP 20做柱状图
  const topWords = words.slice(0, 20);

  // 词云可视化 - 用不同大小的文字块模拟
  const allWords = words.slice(0, 40);

  return (
    <div className="space-y-8">
      {/* 词云模拟 */}
      <div>
        <h4 className="text-sm font-medium text-gray-400 mb-4">词云图</h4>
        <div className="flex flex-wrap gap-2 justify-center p-6 rounded-lg bg-white/[0.02] border border-white/5 min-h-[200px] items-center">
          {allWords.map((word, index) => {
            const maxCount = allWords[0]?.count || 1;
            const sizeRatio = word.count / maxCount;
            const fontSize = Math.max(12, Math.round(sizeRatio * 36));
            const opacity = 0.4 + sizeRatio * 0.6;
            const hue = index < 5 ? color : index < 10 ? "#23ade5" : index < 20 ? "#fbbf24" : "#a78bfa";

            return (
              <span
                key={word.word}
                className="cursor-default transition-all duration-200 hover:scale-110"
                style={{
                  fontSize: `${fontSize}px`,
                  color: hue,
                  opacity,
                  fontWeight: index < 5 ? 700 : index < 15 ? 500 : 400,
                  lineHeight: 1.2,
                }}
              >
                {word.word}
              </span>
            );
          })}
        </div>
      </div>

      {/* 柱状图 TOP 20 */}
      <div>
        <h4 className="text-sm font-medium text-gray-400 mb-2">词频排名 TOP 20</h4>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topWords}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis
                type="number"
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
              />
              <YAxis
                type="category"
                dataKey="word"
                stroke="rgba(255,255,255,0.3)"
                tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                width={55}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1d2e",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value: number) => [`出现 ${value} 次`, "频次"]}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {topWords.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      index < 3
                        ? color
                        : index < 8
                        ? "#23ade5"
                        : index < 15
                        ? "#a78bfa"
                        : "#6b7280"
                    }
                    fillOpacity={0.8 + (1 - index / topWords.length) * 0.2}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 详细词频表 */}
      <div>
        <h4 className="text-sm font-medium text-gray-400 mb-2">详细词频统计</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {words.slice(0, 20).map((word, index) => (
            <div
              key={word.word}
              className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-bold w-5 h-5 rounded flex items-center justify-center"
                  style={{
                    backgroundColor:
                      index < 3 ? `${color}30` : index < 8 ? "#23ade520" : "rgba(255,255,255,0.05)",
                    color: index < 3 ? color : index < 8 ? "#23ade5" : "#6b7280",
                  }}
                >
                  {index + 1}
                </span>
                <span className="text-sm text-gray-300">{word.word}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-gray-200">{word.count}</span>
                <span className="text-xs text-gray-500 ml-1">({word.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
