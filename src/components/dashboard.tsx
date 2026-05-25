"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Play,
  ThumbsUp,
  MessageSquare,
  Heart,
  TrendingUp,
  Eye,
  Loader2,
  Sparkles,
  Flame,
  BarChart3,
} from "lucide-react";
import FrequencyChart from "@/components/charts/frequency-chart";
import HeatmapChart from "@/components/charts/heatmap-chart";
import SentimentChart from "@/components/charts/sentiment-chart";
import WordCloudChart from "@/components/charts/word-cloud-chart";
import AnimeOverview from "@/components/charts/anime-overview";

// ============ 类型定义 ============

interface AnimeInfo {
  bvid: string;
  aid: number;
  title: string;
  cover: string;
  play: number;
  like: number;
  danmaku: number;
  reply: number;
  favorite: number;
  coin: number;
  share: number;
  desc: string;
  owner: string;
  duration: number;
  pubdate: number;
}

interface WordFrequency {
  word: string;
  count: number;
  percentage: number;
}

interface TimeBucket {
  timeStart: number;
  timeEnd: number;
  timeLabel: string;
  count: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
}

interface HeatmapCell {
  x: number;
  y: number;
  value: number;
  xLabel: string;
  yLabel: string;
}

interface AnimeAnalysis {
  anime: AnimeInfo;
  danmakuList: { id: number; text: string; time: number; likeCount: number }[];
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

interface GlobalSummary {
  totalDanmaku: number;
  totalPositive: number;
  totalNegative: number;
  totalNeutral: number;
  averageSentiment: number;
  mostPopularAnime: string;
  mostPositiveAnime: string;
  globalTopWords: WordFrequency[];
}

interface AnalysisData {
  animeList: AnimeInfo[];
  analyses: AnimeAnalysis[];
  globalSummary: GlobalSummary;
}

// ============ 格式化工具 ============

function formatNumber(num: number): string {
  if (num >= 100000000) return (num / 100000000).toFixed(1) + "亿";
  if (num >= 10000) return (num / 10000).toFixed(1) + "万";
  return num.toLocaleString();
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}小时${minutes}分钟`;
  return `${minutes}分钟`;
}

// ============ 主题色 ============

const ANIME_COLORS = ["#fb7299", "#23ade5", "#fbbf24", "#a78bfa", "#4ade80"];

// ============ 主组件 ============

export default function Dashboard() {
  const [data, setData] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnime, setSelectedAnime] = useState(0);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/analysis");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        setError(json.error || "获取数据失败");
      }
    } catch (err) {
      setError("网络请求失败，请稍后重试");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 加载状态
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-[#fb7299] animate-spin mx-auto" />
          <p className="text-gray-400 text-lg">正在爬取B站动漫数据并分析...</p>
          <p className="text-gray-500 text-sm">获取视频信息、弹幕数据、进行情感分析</p>
        </div>
      </div>
    );
  }

  // 错误状态
  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-lg">{error || "数据加载失败"}</p>
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-[#fb7299] text-white rounded-lg hover:bg-[#fb7299]/80 transition-colors"
          >
            重新加载
          </button>
        </div>
      </div>
    );
  }

  const { animeList, analyses, globalSummary } = data;
  const currentAnalysis = analyses[selectedAnime];

  return (
    <div className="min-h-screen bg-[#0f1117] text-white">
      {/* 顶部标题栏 */}
      <header className="border-b border-white/10 bg-[#0f1117]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#fb7299] rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">B站动漫弹幕分析</h1>
              <p className="text-sm text-gray-400">
                爬取5部动漫视频信息与弹幕数据，进行情感分析与可视化
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className="border-[#fb7299]/50 text-[#fb7299] text-sm"
          >
            <Sparkles className="w-3 h-3 mr-1" />
            数据分析完成
          </Badge>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* 全局概览统计 */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-[#1a1d2e] border-white/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#fb7299]/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#fb7299]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">总弹幕数</p>
                  <p className="text-xl font-bold">{formatNumber(globalSummary.totalDanmaku)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1d2e] border-white/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4ade80]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#4ade80]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">正面弹幕占比</p>
                  <p className="text-xl font-bold text-[#4ade80]">
                    {((globalSummary.totalPositive / globalSummary.totalDanmaku) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1d2e] border-white/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#23ade5]/10 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-[#23ade5]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">最热门</p>
                  <p className="text-lg font-bold">{globalSummary.mostPopularAnime}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1d2e] border-white/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#fbbf24]/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-[#fbbf24]" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">最正向口碑</p>
                  <p className="text-lg font-bold">{globalSummary.mostPositiveAnime}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 5部动漫概览卡片 */}
        <section>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#fb7299]" />
            动漫视频概览（爬取数据）
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {animeList.map((anime, index) => (
              <Card
                key={anime.bvid}
                className={`bg-[#1a1d2e] border-white/5 cursor-pointer transition-all duration-300 hover:translate-y-[-2px] hover:border-[#fb7299]/30 ${
                  selectedAnime === index ? "border-[#fb7299]/50 ring-1 ring-[#fb7299]/20" : ""
                }`}
                onClick={() => setSelectedAnime(index)}
              >
                <CardHeader className="p-3 pb-2">
                  <div
                    className="w-full h-24 rounded-lg flex items-center justify-center text-3xl mb-2"
                    style={{ background: `linear-gradient(135deg, ${ANIME_COLORS[index]}22, ${ANIME_COLORS[index]}44)` }}
                  >
                    <span className="text-4xl">{["🌸", "🔥", "⚔️", "🏰", "🕵️"][index]}</span>
                  </div>
                  <CardTitle className="text-sm leading-tight">{anime.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Play className="w-3 h-3" /> {formatNumber(anime.play)}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="w-3 h-3" /> {formatNumber(anime.like)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" /> {formatNumber(anime.danmaku)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" /> {formatNumber(anime.favorite)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 pt-1 border-t border-white/5">
                    BV: {anime.bvid}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="bg-white/10" />

        {/* 选中动漫的详细信息 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span className="text-2xl">{["🌸", "🔥", "⚔️", "🏰", "🕵️"][selectedAnime]}</span>
              {currentAnalysis.anime.title} - 弹幕深度分析
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Badge variant="outline" className="border-white/10 text-gray-300">
                {currentAnalysis.danmakuList.length} 条弹幕
              </Badge>
              <Badge variant="outline" className="border-white/10 text-gray-300">
                {formatDuration(currentAnalysis.anime.duration)}
              </Badge>
            </div>
          </div>

          {/* 动漫视频统计概览 */}
          <AnimeOverview anime={currentAnalysis.anime} color={ANIME_COLORS[selectedAnime]} />

          {/* 分析图表区 */}
          <Tabs defaultValue="frequency" className="mt-6">
            <TabsList className="bg-[#1a1d2e] border border-white/10">
              <TabsTrigger value="frequency" className="data-[state=active]:bg-[#fb7299]/20 data-[state=active]:text-[#fb7299]">
                弹幕频率曲线
              </TabsTrigger>
              <TabsTrigger value="heatmap" className="data-[state=active]:bg-[#fb7299]/20 data-[state=active]:text-[#fb7299]">
                情感热力图
              </TabsTrigger>
              <TabsTrigger value="sentiment" className="data-[state=active]:bg-[#fb7299]/20 data-[state=active]:text-[#fb7299]">
                情感分析
              </TabsTrigger>
              <TabsTrigger value="wordcloud" className="data-[state=active]:bg-[#fb7299]/20 data-[state=active]:text-[#fb7299]">
                高频词分析
              </TabsTrigger>
            </TabsList>

            <TabsContent value="frequency" className="mt-4">
              <Card className="bg-[#1a1d2e] border-white/5">
                <CardHeader>
                  <CardTitle className="text-base">弹幕频率曲线（按时间轴）</CardTitle>
                  <CardDescription className="text-gray-400">
                    横轴为视频播放时间，纵轴为该时间段内的弹幕数量。峰值处为视频高潮或名场面时刻
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FrequencyChart
                    timeline={currentAnalysis.timeline}
                    color={ANIME_COLORS[selectedAnime]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="heatmap" className="mt-4">
              <Card className="bg-[#1a1d2e] border-white/5">
                <CardHeader>
                  <CardTitle className="text-base">弹幕情感热力图</CardTitle>
                  <CardDescription className="text-gray-400">
                    横轴为视频时间，纵轴为情感类型，颜色深浅表示弹幕密度。可直观看出各时段观众的情感倾向
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <HeatmapChart
                    timeline={currentAnalysis.timeline}
                    heatmap={currentAnalysis.heatmap}
                    color={ANIME_COLORS[selectedAnime]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sentiment" className="mt-4">
              <Card className="bg-[#1a1d2e] border-white/5">
                <CardHeader>
                  <CardTitle className="text-base">弹幕情感分析</CardTitle>
                  <CardDescription className="text-gray-400">
                    基于中文情感词典对弹幕进行正/中/负分类，统计各情感占比
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SentimentChart
                    sentiment={currentAnalysis.sentimentSummary}
                    danmakuList={currentAnalysis.danmakuList}
                    color={ANIME_COLORS[selectedAnime]}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wordcloud" className="mt-4">
              <Card className="bg-[#1a1d2e] border-white/5">
                <CardHeader>
                  <CardTitle className="text-base">高频词汇提取</CardTitle>
                  <CardDescription className="text-gray-400">
                    对弹幕文本进行分词和词频统计，提取出现频率最高的关键词
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <WordCloudChart
                    words={currentAnalysis.topWords}
                    color={ANIME_COLORS[selectedAnime]}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="bg-white/10" />

        {/* 用户兴趣焦点解读 */}
        <section>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#fbbf24]" />
            用户兴趣焦点解读
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analyses.map((analysis, index) => (
              <Card key={analysis.anime.bvid} className="bg-[#1a1d2e] border-white/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span>{["🌸", "🔥", "⚔️", "🏰", "🕵️"][index]}</span>
                    {analysis.anime.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {analysis.interestFocus.map((focus, fi) => (
                    <div key={fi} className="flex gap-2 text-sm">
                      <Badge
                        variant="outline"
                        className="shrink-0 border-[#fb7299]/30 text-[#fb7299] text-xs h-5"
                      >
                        {fi + 1}
                      </Badge>
                      <p className="text-gray-300 leading-relaxed">{focus}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 全局高频词排名 */}
        <section>
          <Card className="bg-[#1a1d2e] border-white/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#fb7299]" />
                全局高频词 TOP 20（5部动漫汇总）
              </CardTitle>
              <CardDescription className="text-gray-400">
                汇总5部动漫所有弹幕中最高频的关键词
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {globalSummary.globalTopWords.map((word, index) => (
                  <Badge
                    key={word.word}
                    variant="outline"
                    className="border-white/10 text-gray-300 px-3 py-1.5 text-sm"
                    style={{
                      fontSize: `${Math.max(12, 20 - index * 0.5)}px`,
                      borderColor: index < 3 ? "#fb729950" : index < 8 ? "#23ade530" : "rgba(255,255,255,0.1)",
                      color: index < 3 ? "#fb7299" : index < 8 ? "#23ade5" : "#9ca3af",
                    }}
                  >
                    <span className="text-gray-500 mr-1">#{index + 1}</span>
                    {word.word}
                    <span className="text-gray-500 ml-1 text-xs">({word.count})</span>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 页脚 */}
        <footer className="text-center py-8 text-gray-500 text-sm">
          <p>B站动漫弹幕分析仪表盘 | 数据来源：B站 API 爬取 | 情感分析：中文情感词典</p>
          <p className="mt-1">共分析 {animeList.length} 部动漫，{globalSummary.totalDanmaku} 条弹幕</p>
        </footer>
      </main>
    </div>
  );
}
