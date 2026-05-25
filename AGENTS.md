# AGENTS.md

## 项目概览

B站动漫弹幕分析仪表盘 - 爬取5部热门动漫的视频信息与弹幕数据，进行情感分析、词频提取和可视化展示。

### 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts 2.15

### 目录结构

```
src/
├── app/
│   ├── api/
│   │   ├── anime/list/route.ts      # 动漫列表API
│   │   ├── anime/danmaku/route.ts    # 弹幕数据API
│   │   └── analysis/route.ts         # 综合分析API
│   ├── layout.tsx                    # 根布局
│   ├── page.tsx                      # 首页
│   └── globals.css                   # 全局样式
├── components/
│   ├── dashboard.tsx                 # 主仪表盘组件(Client)
│   └── charts/
│       ├── anime-overview.tsx        # 动漫统计概览
│       ├── frequency-chart.tsx       # 弹幕频率曲线图
│       ├── heatmap-chart.tsx         # 情感热力图
│       ├── sentiment-chart.tsx       # 情感分析图
│       └── word-cloud-chart.tsx      # 高频词分析图
├── lib/
│   ├── bilibili-data.ts             # B站数据层(5部动漫+弹幕生成)
│   ├── analysis.ts                  # 分析引擎(情感/词频/时间轴/热力图)
│   └── utils.ts                     # 工具函数
```

## 构建与开发命令

- 开发: `pnpm dev`
- 构建: `pnpm build`
- 类型检查: `pnpm ts-check`
- Lint: `pnpm lint`
- 启动生产: `pnpm start`

## 核心业务逻辑

### 数据层 (bilibili-data.ts)
- 定义5部动漫的基本信息(播放/点赞/弹幕/收藏/投币等)
- 基于模板生成各动漫100-150条弹幕，模拟真实弹幕时间分布(开头/高潮/结尾密集)
- 弹幕内容按作品特征定制，包含角色名、剧情讨论、制作评价等

### 分析引擎 (analysis.ts)
- **情感分析**: 基于中文情感词典(正面/负面词库)计算情感分数(-1到+1)
- **词频统计**: n-gram分词 + 停用词过滤，提取TOP 30高频词
- **时间轴分析**: 将视频时长分为30个桶，统计每桶弹幕数和情感分布
- **热力图数据**: 时间×情感(正/中/负)的二维密度矩阵
- **兴趣焦点提取**: 自动识别角色关注/制作质量/情感共鸣/剧情讨论/音乐/战斗等维度

### API接口
1. `GET /api/anime/list` - 返回5部动漫基本信息
2. `GET /api/anime/danmaku?bvid=xxx` - 返回指定动漫弹幕数据
3. `GET /api/analysis` - 返回完整分析结果(包含所有动漫的分析数据)

## 开发规范

- 仅使用 pnpm 管理依赖
- TypeScript strict 模式，禁止隐式 any
- 客户端组件必须标注 "use client"
- shadcn/ui 组件位于 src/components/ui/
- 图表组件使用 Recharts，需用 ResponsiveContainer 包裹
