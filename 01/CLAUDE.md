# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于原生 JavaScript 的交互式网页动画项目，使用 GSAP 库实现复杂的滚动触发动画效果。项目展示了现代网页动画设计的能力，包括 3D 卡片翻转、响应式布局和平滑滚动体验。

**技术栈：**
- HTML5 / CSS3 / 原生 JavaScript
- GSAP (GreenSock Animation Platform) v3
- GSAP ScrollTrigger 插件
- Lenis 平滑滚动库
- Google Fonts (Instrument Serif)

## 项目结构

```
D:\项目位置\front-study\
├── 01/                          # 主项目目录
│   ├── index.html              # 主页面文件
│   ├── style.css               # 主样式文件
│   ├── script.js               # 主 JavaScript 文件
│   ├── gsap.min.js             # GSAP 核心库
│   ├── ScrollTrigger.min.js    # GSAP ScrollTrigger 插件
│   └── assets/                 # 静态资源
│       ├── car_01.png          # 卡片图片 1
│       ├── car_02.png          # 卡片图片 2
│       ├── car_03.png          # 卡片图片 3
│       └── car_full.png        # 完整图片
```

## 核心架构

### 页面结构 (index.html)
- **三个主要区域：**
  - `.intro`: 介绍区域，显示标题文字
  - `.sticky`: 主要交互区域，包含三个可翻转卡片
  - `.outro`: 结束区域
- **卡片组件：** 每个卡片包含正面（图片）和背面（文字内容）
- **依赖加载：** 通过 CDN 和本地文件引入所需库

### 样式系统 (style.css)
- **CSS 变量：** 使用 `:root` 定义颜色主题和全局变量
- **3D 变换：** 使用 `transform-style: preserve-3d` 实现卡片翻转效果
- **响应式设计：** 移动端优先，媒体查询处理不同屏幕尺寸
- **Flexbox 布局：** 卡片容器使用弹性布局实现响应式排列

### 动画系统 (script.js)
- **GSAP 集成：** 核心动画逻辑基于 GSAP 框架
- **ScrollTrigger：** 所有动画由滚动进度驱动
- **响应式处理：** 使用 `gsap.matchMedia()` 处理不同屏幕尺寸的动画
- **动画阶段：**
  1. 标题淡入动画 (progress: 0.1-0.25)
  2. 卡片容器宽度收缩 (progress: 0-0.25)
  3. 卡片间隙动画 (progress: 0.35)
  4. 3D 卡片翻转动画 (progress: 0.7)

## 开发工作流

### 文件编辑
由于是纯前端项目，直接编辑 HTML、CSS 和 JavaScript 文件：
- **HTML 编辑：** `01/index.html`
- **样式编辑：** `01/style.css`
- **逻辑编辑：** `01/script.js`

### 预览测试
在浏览器中直接打开 `index.html` 文件即可预览效果

### 响应式测试
需要测试以下断点：
- **桌面端：** ≥ 1000px - 完整的滚动动画效果
- **移动端：** < 1000px - 简化的垂直布局

## 关键依赖

### 外部 CDN
```html
<!-- Lenis 平滑滚动 -->
<script src="https://unpkg.com/lenis@1.3.4/dist/lenis.min.js"></script>

<!-- Google Fonts -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap">
```

### 本地库文件
- `gsap.min.js` (72KB) - GSAP 核心动画库
- `ScrollTrigger.min.js` (44KB) - 滚动触发插件

## 动画系统详解

### ScrollTrigger 配置
```javascript
ScrollTrigger.create({
    trigger: ".sticky",      // 触发器元素
    start: "top top",        // 开始位置
    end: `+=${window.innerHeight * 4}px`,  // 结束位置
    scrub: 1,                // 滚动延迟
    pin: true,               // 固定元素
    pinSpacing: true         // 保持间距
});
```

### 动画进度控制
使用 `self.progress` (0-1) 控制不同阶段的动画：
- **0-0.1:** 初始状态
- **0.1-0.25:** 标题显示和容器收缩
- **0.35:** 卡片分离
- **0.7:** 卡片翻转

### 响应式处理
```javascript
const mm = gsap.matchMedia();
mm.add("(min-width: 1000px)", () => {
    // 桌面端动画逻辑
});
mm.add("(max-width: 999px)", () => {
    // 移动端重置样式
});
```

## 样式系统

### CSS 变量定义
```css
:root {
  --bg: #0f0f0f;        /* 背景色 */
  --fg: #fff;           /* 前景色 */
  --card-1: #b2b2b2;    /* 卡片1颜色 */
  --card-2: #ce2017;    /* 卡片2颜色 */
  --card-3: #2f2f2f;    /* 卡片3颜色 */
}
```

### 3D 卡片结构
```css
.card {
  transform-style: preserve-3d;  /* 启用3D变换 */
  transform-origin: top;         /* 变换原点 */
}

.card-back {
  transform: rotateY(180deg);    /* 背面初始状态 */
  backface-visibility: hidden;   /* 隐藏背面 */
}
```

## 常见开发任务

### 修改动画时间
在 `script.js` 中调整 ScrollTrigger 的 `end` 参数和各个动画阶段的 `progress` 阈值

### 添加新的卡片
1. 在 `index.html` 中复制卡片结构
2. 在 `style.css` 中调整样式
3. 在 `script.js` 中更新选择器和动画逻辑

### 修改响应式断点
更新 `script.js` 中的媒体查询条件和 `style.css` 中对应的样式

### 优化性能
- 使用 `will-change` 属性启用 GPU 加速
- 确保动画使用 `transform` 而非 `left/top` 等属性
- 适时清理 ScrollTrigger 实例避免内存泄漏

## 注意事项

- **无构建过程：** 项目不使用 webpack、vite 等构建工具，直接编辑源文件
- **Git 管理：** 使用标准 Git 工作流，当前在 main 分支
- **浏览器兼容性：** 使用现代 Web API，建议在较新浏览器中测试
- **移动端适配：** 所有动画在移动端都会重置为简化版本
- **资源路径：** 图片使用绝对路径 `/assets/`，确保服务器正确配置