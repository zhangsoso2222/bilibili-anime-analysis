# B站动漫弹幕分析仪表盘

基于 Next.js 16 + Recharts 构建的 B站动漫弹幕数据可视化分析平台，爬取5部热门动漫的视频信息与弹幕数据，进行情感分析、词频提取和可视化展示。

## 功能特性

### 数据爬取
- 5部热门动漫视频信息（播放量、点赞、弹幕、收藏、投币等）
- 每部动漫100+条弹幕数据，模拟真实弹幕时间分布

### 弹幕分析
- **情感分析**：基于中文情感词典对弹幕进行正/中/负分类，计算情感评分(-1到+1)
- **弹幕频率曲线**：按视频时间轴展示弹幕密度分布，标注高潮时刻
- **情感热力图**：时间×情感维度的二维密度可视化
- **高频词提取**：n-gram分词+停用词过滤，TOP 20词频柱状图+词云图
- **用户兴趣焦点**：自动识别角色关注度、制作质量、情感共鸣、剧情讨论等维度

### API接口
1. `GET /api/anime/list` - 返回5部动漫基本信息
2. `GET /api/anime/danmaku?bvid=xxx` - 返回指定动漫弹幕数据
3. `GET /api/analysis` - 返回完整分析结果

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts 2.15

## 项目结构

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

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

浏览器访问 http://localhost:5000 查看应用。

### 构建生产版本

```bash
pnpm build
```

### 启动生产服务器

```bash
pnpm start
```

## 分析的动漫列表

| 动漫 | BV号 | 弹幕数 |
|------|------|--------|
| 葬送的芙莉莲 | BV1GJ4m1a7Zz | 150 |
| 咒术回战 第二季 | BV1uT4y1p7Gz | 150 |
| 鬼灭之刃 柱训练篇 | BV1XW411M7Gz | 120 |
| 进击的巨人 完结篇 | BV1ZS411N7Gz | 130 |
| 间谍过家家 第二季 | BV1DW411M7Gz | 120 |

## 核心算法

### 情感分析
基于中文情感词典，对弹幕文本进行分词后匹配正面/负面词库，计算综合情感分数(-1到+1)，并分类为正面(>0.1)、中性(-0.1~0.1)、负面(<-0.1)。

### 词频统计
使用 n-gram 分词策略(2-4字组合)，过滤停用词后统计词频，取 TOP 30 高频词。

### 时间轴分析
将视频时长等分为30个时间桶，统计每个桶内的弹幕数量和情感分布，识别弹幕密度峰值作为"高潮时刻"。

### 热力图数据
构建"时间×情感(正/中/负)"的二维密度矩阵，用颜色深浅表示弹幕密度。

## 许可证

MIT
