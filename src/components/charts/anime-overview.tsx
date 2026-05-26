"use client";

import { type AnimeInfo } from "@/lib/bilibili-data";
import {
  Play,
  ThumbsUp,
  MessageSquare,
  Heart,
  Share2,
  Coins,
} from "lucide-react";

/** Anime video stats overview */

interface AnimeOverviewProps {
  anime: AnimeInfo;
  color: string;
}

function formatNumber(num: number): string {
  if (num >= 100000000) return (num / 100000000).toFixed(1) + "亿";
  if (num >= 10000) return (num / 10000).toFixed(1) + "万";
  return num.toLocaleString();
}

export default function AnimeOverview({ anime, color }: AnimeOverviewProps) {
  const stats = [
    { icon: Play, label: "播放量", value: anime.play, color: "#fb7299" },
    { icon: ThumbsUp, label: "点赞数", value: anime.like, color: "#23ade5" },
    { icon: MessageSquare, label: "弹幕数", value: anime.danmaku, color: "#fbbf24" },
    { icon: Heart, label: "收藏数", value: anime.favorite, color: "#a78bfa" },
    { icon: Coins, label: "投币数", value: anime.coin, color: "#4ade80" },
    { icon: Share2, label: "分享数", value: anime.share, color: "#f97316" },
  ];

  return (
    <div className="space-y-4">
      {/* 描述 */}
      <div
        className="p-4 rounded-lg border border-white/5"
        style={{ background: `linear-gradient(135deg, ${color}08, ${color}15)` }}
      >
        <p className="text-gray-100 text-sm">{anime.desc}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
          <span>UP主：{anime.owner}</span>
          <span>BV号：{anime.bvid}</span>
        </div>
      </div>

      {/* 数据指标 */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-[#1a1d2e] rounded-lg p-3 text-center border border-white/5"
          >
            <stat.icon className="w-4 h-4 mx-auto mb-1" style={{ color: stat.color }} />
            <p className="text-lg font-bold">{formatNumber(stat.value)}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
