"use client";

import { useMemo } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TimeBucket {
  timeStart: number;
  timeEnd: number;
  timeLabel: string;
  count: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
}

interface HeatmapChartProps {
  timeline: TimeBucket[];
  heatmap: { x: number; y: number; value: number; xLabel: string; yLabel: string }[];
  color: string;
}

export default function HeatmapChart({ timeline, heatmap, color }: HeatmapChartProps) {
  // 找到最大值用于颜色映射
  const maxValue = useMemo(
    () => Math.max(...heatmap.map((c) => c.value), 1),
    [heatmap]
  );

  const yLabels = ["正面", "中性", "负面"];
  const yColors = ["#4ade80", "#fbbf24", "#f87171"];

  // 获取颜色（值越大颜色越深）
  function getCellColor(value: number, baseColor: string): string {
    const intensity = value / maxValue;
    if (intensity === 0) return "rgba(255,255,255,0.03)";
    const alpha = 0.15 + intensity * 0.85;
    return baseColor.replace(")", `,${alpha})`).replace("rgb", "rgba");
  }

  function getCellBg(value: number, baseColor: string): string {
    const intensity = value / maxValue;
    if (intensity === 0) return "rgba(255,255,255,0.03)";
    const alpha = Math.min(0.2 + intensity * 0.8, 1);
    // Parse hex color
    const r = parseInt(baseColor.slice(1, 3), 16);
    const g = parseInt(baseColor.slice(3, 5), 16);
    const b = parseInt(baseColor.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // 只显示部分x轴标签避免重叠
  const showEvery = Math.max(1, Math.floor(timeline.length / 10));

  return (
    <TooltipProvider>
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          {/* Y轴标签 */}
          <div className="flex">
            <div className="w-12 shrink-0">
              {yLabels.map((label, i) => (
                <div
                  key={label}
                  className="h-10 flex items-center justify-end pr-2 text-xs text-gray-300"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* 热力图网格 */}
            <div className="flex-1">
              <div className="relative">
                {yLabels.map((label, yi) => (
                  <div key={label} className="flex h-10">
                    {timeline.map((bucket, xi) => {
                      const cell = heatmap.find(
                        (c) => c.x === xi && c.y === yi
                      );
                      const value = cell?.value || 0;
                      return (
                        <Tooltip key={`${xi}-${yi}`}>
                          <TooltipTrigger asChild>
                            <div
                              className="flex-1 min-w-[18px] border border-white/5 cursor-pointer transition-colors hover:border-white/20"
                              style={{
                                backgroundColor: getCellBg(value, yColors[yi]),
                              }}
                            />
                          </TooltipTrigger>
                          <TooltipContent
                            side="top"
                            className="bg-[#1a1d2e] border-white/10 text-white"
                          >
                            <p className="text-xs">
                              时间：{bucket.timeLabel} | 情感：{label}
                            </p>
                            <p className="text-xs font-bold">
                              弹幕数：{value}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* X轴标签 */}
              <div className="flex h-6">
                <div className="flex-1">
                  <div className="flex">
                    {timeline.map((bucket, i) => (
                      <div
                        key={i}
                        className="flex-1 min-w-[18px] text-center text-[10px] text-gray-400"
                      >
                        {i % showEvery === 0 ? bucket.timeLabel : ""}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 图例 */}
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-300">
            {yLabels.map((label, i) => (
              <div key={label} className="flex items-center gap-1.5">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: yColors[i] }}
                />
                <span>{label}</span>
              </div>
            ))}
            <span className="text-gray-500">|</span>
            <span>颜色越深 = 弹幕越密集</span>
          </div>

          {/* 色阶条 */}
          <div className="flex items-center justify-center gap-2 mt-2 text-xs text-gray-400">
            <span>少</span>
            <div className="flex h-3 w-32 rounded overflow-hidden">
              {[0, 0.2, 0.4, 0.6, 0.8, 1].map((intensity, i) => (
                <div
                  key={i}
                  className="flex-1"
                  style={{ backgroundColor: `rgba(251,114,153,${0.1 + intensity * 0.9})` }}
                />
              ))}
            </div>
            <span>多</span>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
