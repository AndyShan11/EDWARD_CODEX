# EDWARD_CODEX · Anthony Edwards ANT 05

一套面向 Codex Desktop 的 Anthony Edwards / Minnesota 篮球主题。它保留 Codex 原生对话、项目、输入框和快捷功能，只在运行中的界面注入 CSS、字体、装饰层与主题菜单，不修改 Codex 安装包文件。

> 当前公开版面向 Windows 10/11。Codex 更新后如果主题消失，重新运行安装脚本即可恢复。

![完整界面](docs/images/01-full-desktop-overview.png)

## 主要效果

- Anthony Edwards 扣篮主视觉与真实球馆氛围。
- 深海军蓝、烟紫、香槟金与冰蓝配色。
- 复古 Timberwolves 队标与 Wolves Codex 花体标题。
- 四个可点击的 Codex 原生功能入口。
- 半透明对话框、双层边框、球网饰边与北极星徽章。
- 定制输入框、侧栏、滚动条和机甲篮球发送按钮。
- 默认左下角主题显示名为“单夕航”；不会修改真实登录账号。

## 最简单的安装方法

### 1. 准备 Codex Desktop

先在目标电脑安装并登录 Codex Desktop。首次使用时至少正常打开一次 Codex，然后完全退出。

### 2. 下载项目

打开本仓库页面，点击：

`Code` → `Download ZIP`

解压 ZIP。不要直接在压缩包预览窗口中运行脚本。

### 3. 一键安装

双击仓库根目录中的：

```text
install-ant-theme.cmd
```

脚本会自动完成：

1. 将主题安装到 `%USERPROFILE%\.codex\heige-codex-skin-studio`；
2. 创建桌面快捷方式 `Codex Ant Theme.lnk`；
3. 用本机调试端口 `9223` 启动 Codex；
4. 注入 `anthony-edwards-ant-05` 主题。

安装过程中不需要管理员权限。如果 Windows 显示安全提示，请确认文件来自本仓库后选择继续运行。

### 4. 以后如何启动

推荐双击桌面的：

```text
Codex Ant Theme
```

也可以运行仓库里的：

```text
reapply-ant-theme.cmd
```

## Codex 更新后如何恢复

Codex 更新可能重建渲染进程，使实时主题失效。无需重新配置，重新双击：

```text
install-ant-theme.cmd
```

它会覆盖旧的本地主题文件、重建桌面入口并重新注入，项目和历史对话不会被改名或删除。

## 手动安装命令

在仓库目录打开 PowerShell：

```powershell
Set-ExecutionPolicy -Scope Process Bypass
$env:HEIGE_SKIP_APPLY = "1"
.\scripts\windows\install.ps1
$env:HEIGE_CODEX_SKIN_PORT = "9223"
& "$HOME\.codex\heige-codex-skin-studio\scripts\windows\apply.ps1" `
  -Theme "anthony-edwards-ant-05"
```

## 暂时移除实时主题

运行：

```text
remove-live-theme.cmd
```

这只会移除当前窗口中的实时样式，不会删除项目、对话或 Codex 文件。重新运行 `reapply-ant-theme.cmd` 即可恢复。

## 修改左下角显示名

默认显示“单夕航”。如需改成自己的名字：

1. 打开 `src/skin-menu.mjs`；
2. 搜索 `单夕航`；
3. 替换成目标名字；
4. 再运行 `install-ant-theme.cmd`。

该操作仅修改视觉文本，不会修改 OpenAI 账号资料。

## 常见问题

### `Start-Process: 拒绝访问`

项目已经包含 Microsoft Store/MSIX 版 Codex 的系统激活兼容逻辑。请使用仓库根目录的安装脚本，不要直接启动 WindowsApps 目录内的 exe。

### Codex 打开了，但主题没有出现

1. 在任务管理器确认旧的 Codex/ChatGPT 进程已完全退出；
2. 再运行 `reapply-ant-theme.cmd`；
3. 检查端口 `9223` 是否被其他软件占用；
4. 如果提示找不到 Node.js，安装 Node.js LTS 后重试。

### 是否会改动项目和聊天记录？

不会。主题只操作当前 Codex 渲染页面的样式和装饰 DOM，不会改名、删除或上传本机项目与对话。

## 更多预览

### 主视觉与功能卡

![主视觉与功能卡](docs/images/02-hero-and-action-cards.png)

### 侧栏细节

![侧栏细节](docs/images/03-sidebar-navigation-detail.png)

### 匿名对话与输入框

![对话与输入框](docs/images/04-conversation-and-composer.png)

## 项目结构

```text
EDWARD_CODEX/
├─ docs/images/                         匿名展示图
├─ scripts/windows/                     Windows 安装与启动逻辑
├─ src/                                 CDP 注入、CSS 与主题菜单
├─ themes/anthony-edwards-ant-05/       主题素材、字体与配置
├─ install-ant-theme.cmd                一键安装
├─ reapply-ant-theme.cmd                重新应用
└─ remove-live-theme.cmd                暂停实时主题
```

## 技术来源与许可

主题引擎基于 [HeiGeAi/heige-codex-skin-studio](https://github.com/HeiGeAi/heige-codex-skin-studio) 修改，软件代码遵循原项目 MIT License，原作者署名保留在 [LICENSE](LICENSE) 中。

本项目是非官方粉丝主题，与 OpenAI、NBA、Minnesota Timberwolves、Anthony Edwards 或其合作方无隶属或背书关系。MIT License 仅适用于软件代码，不自动授予人物照片、球队标识、字体或其他第三方素材的商业使用权。公开传播或商业使用前，请自行获得所需授权。详见 [NOTICE.md](NOTICE.md)。
