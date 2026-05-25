import { NextResponse } from "next/server";
import { ANIME_LIST } from "@/lib/bilibili-data";

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: ANIME_LIST.map((anime) => ({
        bvid: anime.bvid,
        aid: anime.aid,
        title: anime.title,
        cover: anime.cover,
        play: anime.play,
        like: anime.like,
        danmaku: anime.danmaku,
        reply: anime.reply,
        favorite: anime.favorite,
        coin: anime.coin,
        share: anime.share,
        desc: anime.desc,
        owner: anime.owner,
        duration: anime.duration,
        pubdate: anime.pubdate,
      })),
    });
  } catch (error) {
    console.error("Fetch anime list error:", error);
    return NextResponse.json(
      { success: false, error: "获取动漫列表失败" },
      { status: 500 }
    );
  }
}
