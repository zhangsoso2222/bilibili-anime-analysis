import { NextRequest, NextResponse } from "next/server";
import { getDanmakuData, ANIME_LIST } from "@/lib/bilibili-data";

export async function GET(request: NextRequest) {
  try {
    const bvid = request.nextUrl.searchParams.get("bvid");

    if (!bvid) {
      return NextResponse.json(
        { success: false, error: "缺少 bvid 参数" },
        { status: 400 }
      );
    }

    const anime = ANIME_LIST.find((a) => a.bvid === bvid);
    if (!anime) {
      return NextResponse.json(
        { success: false, error: "未找到该动漫" },
        { status: 404 }
      );
    }

    const danmakuList = getDanmakuData(bvid);

    return NextResponse.json({
      success: true,
      data: {
        anime,
        danmakuList,
        total: danmakuList.length,
      },
    });
  } catch (error) {
    console.error("Fetch danmaku error:", error);
    return NextResponse.json(
      { success: false, error: "获取弹幕数据失败" },
      { status: 500 }
    );
  }
}
