# 🐍 贪吃蛇大作战 (Snake Game Web)

一个基于 **React** 和 **TailwindCSS** 构建的现代网页版贪吃蛇游戏。
本项目具有精美的视觉效果、流畅的动画体验，并已实现完全汉化，适合用于学习 React 状态管理和 Hooks 的使用。

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🎮 游戏特色

- **🎨 视觉升级 (SVG 重构)**：
  - **矢量高清渲染**：采用 SVG 技术重写渲染层，无论屏幕尺寸如何，画面永远清晰锐利。
  - **科技感背景**：新增 SVG 网格背景，提升整体视觉质感。
  - **精致蛇身**：蛇身升级为圆润的矢量图形，蛇头拥有更生动的眼睛细节。
  - **趣味食物**：随机出现的 Emoji 动物和水果 (🍎, 🐰, 🐸)，带有 SVG 呼吸光晕特效。

- **🇨🇳 全中文体验**：
  - 游戏界面、设置菜单、系统提示语均已完全汉化。
  - 代码注释也已同步更新为中文，方便国内开发者阅读和学习。

- **👤 用户系统**：
  - 支持 **注册/登录** 功能（基于本地存储 `localStorage`，无需后端服务器）。
  - **游客模式**：无需注册即可快速开始试玩。
  - **高分榜**：自动记录并保存每位用户的最高分。

## 🛠️ 技术栈

- **前端框架**: [React](https://react.dev/) (Hooks: `useState`, `useEffect`, `useCallback`, `useContext`)
- **构建工具**: [Vite](https://vitejs.dev/)
- **样式库**: [TailwindCSS](https://tailwindcss.com/)
- **语言**: JavaScript (ES6+)

## 🚀 如何在本地运行

只需简单几步即可在你的电脑上运行此项目：

1.  **克隆项目**
    ```bash
    git clone https://github.com/VinceJee/snake-game.git
    cd snake-game
    ```

2.  **安装依赖**
    ```bash
    npm install
    ```

3.  **启动开发服务器**
    ```bash
    npm run dev
    ```

4.  **打开浏览器**
    访问终端中显示的地址（通常是 `http://localhost:5173`）即可开始游戏！

## 🕹️ 玩法说明

- **移动**：使用键盘上的 **方向键 (↑ ↓ ← →)** 控制蛇的移动方向。
- **暂停**：按下 **空格键 (Space)** 暂停或继续游戏。
- **目标**：吃掉屏幕上的水果或小动物，身体会变长，分数增加。
- **失败条件**：撞到墙壁或撞到自己的身体。

## 🤝 贡献与学习

欢迎 Fork 本项目进行学习或提交 PR！
本项目代码结构清晰，非常适合作为学习 React `useEffect` 游戏循环和 `Context API` 状态管理的实战案例。

## 📄 开源协议

MIT License
