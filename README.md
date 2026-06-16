dockeraa# Vue 3 + Element Plus 浏览器插件学习项目

这是一个完整的浏览器插件开发学习项目，基于 **Vue 3**、**Element Plus** 和 **TypeScript** 构建。项目采用 Manifest V3 标准，适合初学者学习和参考。

## 1 How to Run（如何运行）

### 方式一：本地开发模式（推荐）

1. **进入项目目录并安装依赖**:
   ```bash
   cd frontend-admin
   npm install
   ```

2. **构建项目**:
   ```bash
   npm run build
   ```
   *注意：构建完成后会在 `frontend-admin/dist` 目录生成构建产物。*

3. **加载到 Chrome 浏览器**:
   - 打开 Chrome 浏览器，在地址栏输入 `chrome://extensions/` 并回车
   - 开启右上角的 **开发者模式** 开关
   - 点击 **加载已解压的扩展程序** 按钮
   - 选择 `frontend-admin/dist` 文件夹

4. **使用插件**:
   - 加载成功后，浏览器工具栏会出现插件图标
   - 点击图标即可打开插件弹窗界面
   - 在任意网页上点击插件图标，即可使用各项功能

### 方式二：Docker 构建模式
```bash
docker-compose up --build -d
```
Access the application at `http://localhost:8080`.

5. **加载插件到浏览器**:
   - 构建完成后，`frontend-admin/dist` 文件夹会包含所有构建产物
   - 按照"方式一"中的第 3 步操作，加载 `frontend-admin/dist` 文件夹到 Chrome

**重要提示**: Docker 容器主要用于构建项目，构建产物会输出到 `frontend-admin/dist` 目录。浏览器插件需要在 Chrome 中手动加载 `dist` 文件夹才能使用。

## 2 Services（服务说明）

本项目包含三个核心服务组件：

- **Popup Service（弹窗服务）**: Vue 3 应用，作为插件的主界面，提供用户交互功能。
- **Content Script Service（内容脚本服务）**: 注入到网页中的脚本（`content.js`），可以访问和操作当前网页的 DOM 元素。
- **Background Service（后台服务）**: Service Worker（`background.js`），处理持久化任务和组件间的消息传递。

### 组件通信流程

```
用户点击按钮 (Popup)
    ↓
发送消息到 Content Script
    ↓
Content Script 操作 DOM
    ↓
返回结果到 Popup
    ↓
显示结果给用户
```

## 3 测试账号

**注意**: 这是一个客户端浏览器插件工具，不需要服务器登录。插件运行在本地浏览器环境中。

- **调试用户**: 无需登录
- **运行环境**: Chrome 浏览器（推荐版本 88+，支持 Manifest V3）
- **系统要求**:
  - macOS / Windows / Linux
  - Chrome 88+ 或基于 Chromium 的浏览器（Edge、Brave 等）

## 4 题目内容

我准备学习浏览器插件开发，请帮我写一个浏览器插件供我参考。要有详细的使用方法，因为我没有接触过浏览器插件。功能如下：1、要有详细的使用说明2、要有界面，界面上可以主动触发遍历DOM操作，并且可以把文本打印输出3、可以把常见的插件使用方方法也加上，也是在界面加按钮，输出一些调试信息，方便我学习

### 项目背景

本项目是为了学习浏览器插件开发而创建的参考项目。如果你之前没有接触过浏览器插件开发，这个项目可以帮助你快速入门。

### 核心功能

1. **详细的使用说明**
   - 完整的 README 文档
   - 代码注释清晰
   - 功能演示和说明

2. **DOM 遍历功能**
   - 在插件界面上点击"扫描页面 DOM"按钮
   - 插件会自动遍历当前网页的所有 H1-H3 标题标签
   - 将提取的文本内容显示在插件界面上
   - 支持实时查看和复制结果

3. **调试工具功能**
   - 点击"获取系统信息"按钮
   - 演示 Popup 与 Background Service Worker 之间的通信
   - 显示浏览器环境信息（User Agent、平台信息等）
   - 提供清除日志功能

4. **学习示例**
   - 完整的消息传递机制示例
   - Chrome Extension API 使用示例
   - Vue 3 Composition API 最佳实践
   - Element Plus 组件使用示例

### 技术特性

- ✅ **Manifest V3**: 使用最新的浏览器插件标准
- ✅ **Vue 3**: 采用 Composition API，代码更简洁
- ✅ **TypeScript**: 类型安全，开发体验更好
- ✅ **Element Plus**: 专业的 UI 组件库
- ✅ **Vite**: 快速的构建工具
- ✅ **SCSS**: 支持变量和嵌套的样式预处理器

---

## 项目结构

```
.
├── frontend-admin/          # 浏览器插件项目目录
│   ├── src/
│   │   ├── background/     # 后台服务脚本（Service Worker）
│   │   │   └── index.ts    # 后台脚本入口，处理消息传递
│   │   ├── content/        # 内容脚本（注入到网页中）
│   │   │   └── index.ts    # DOM 操作逻辑
│   │   ├── popup/          # 插件弹窗界面
│   │   │   ├── App.vue     # 主组件
│   │   │   └── main.ts     # Vue 应用入口
│   │   ├── manifest.json   # 插件配置文件（Manifest V3）
│   │   └── assets/         # 静态资源文件
│   ├── dist/               # 构建产物（加载此文件夹到 Chrome）
│   ├── Dockerfile          # Docker 多阶段构建配置
│   ├── vite.config.ts      # Vite 构建配置
│   ├── tsconfig.json       # TypeScript 配置
│   ├── package.json        # 项目依赖配置
│   └── index.html          # 入口 HTML 文件
├── docker-compose.yml      # Docker Compose 编排文件（根目录）
└── README.md               # 项目说明文档
```

## 功能详解

### 1. DOM 遍历功能

**使用步骤**:
1. 打开任意网页（如：https://www.example.com）
2. 点击浏览器工具栏中的插件图标
3. 在插件弹窗中点击"扫描页面 DOM"按钮
4. 等待扫描完成，结果会显示在下方

**技术实现**:
- Popup 通过 `chrome.tabs.sendMessage()` 向 Content Script 发送消息
- Content Script 接收到消息后，使用 `document.querySelectorAll()` 查找所有 H1-H3 标签
- 提取文本内容并返回给 Popup
- Popup 接收结果并显示在界面上

### 2. 调试信息功能

**使用步骤**:
1. 点击插件图标打开弹窗
2. 点击"获取系统信息"按钮
3. 查看返回的浏览器环境信息

**技术实现**:
- Popup 通过 `chrome.runtime.sendMessage()` 向 Background Service Worker 发送消息
- Background Service Worker 收集系统信息（User Agent、平台等）
- 返回 JSON 格式的调试信息
- Popup 格式化显示调试信息

### 3. 消息传递机制

本项目演示了三种常见的消息传递场景：

1. **Popup → Content Script**: DOM 操作
2. **Popup → Background**: 获取系统信息
3. **Content Script → Background**: （可扩展）

## 学习要点

### Chrome Extension API 使用

- `chrome.tabs.query()`: 查询当前活动标签页
- `chrome.tabs.sendMessage()`: 向 Content Script 发送消息
- `chrome.runtime.sendMessage()`: 向 Background 发送消息
- `chrome.runtime.onMessage.addListener()`: 监听消息

### Vue 3 最佳实践

- 使用 `<script setup>` 语法
- 使用 `ref()` 和 `reactive()` 管理状态
- 使用 `ElMessage` 显示提示信息
- 使用 Element Plus 组件构建界面

### 样式规范

- 使用 SCSS 变量统一管理颜色和间距
- 卡片式设计，通过阴影和边框区分功能区
- 统一的间距系统（8px/16px/24px）
- 响应式布局，适配不同屏幕尺寸
