import { NextResponse } from "next/server";
import { ANIME_LIST, getDanmakuData } from "@/lib/bilibili-data";
import { analyzeAnime, generateGlobalSummary } from "@/lib/analysis";

export async function GET() {
  try {
    // 对每部动漫进行分析
    const analyses = ANIME_LIST.map((anime) => {
      const danmakuList = getDanmakuData(anime.bvid);
      return analyzeAnime(anime, danmakuList);
    });

    // 生成全局汇总
    const globalSummary = generateGlobalSummary(analyses);

    return NextResponse.json({
      success: true,
      data: {
        animeList: ANIME_LIST,
        analyses,
        globalSummary,
      },
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { success: false, error: "分析失败" },
      { status: 500 }
    );
  }
}
