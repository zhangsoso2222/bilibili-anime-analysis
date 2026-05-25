import type { Metadata } from "next";
import Dashboard from "@/components/dashboard";

export const metadata: Metadata = {
  title: "B站动漫弹幕分析",
  description: "B站热门动漫视频信息爬取与弹幕情感分析仪表盘",
};

export default function Home() {
  return <Dashboard />;
}
