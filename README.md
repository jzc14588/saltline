# Saltline 前端源码包

**在线游玩**：https://jzc14588.github.io/saltline/

- **来源页面**：`https://saltline.games/play/index.html`
- **页面标题**：Play Saltline Online | Free 3D Browser FPS
- **玩法**：3D 浏览器 FPS，切断三个上行中继（uplink relay）后从 Berth 4 码头登船撤离。
- **还原方式**：浏览器"查看网页源代码"另存的页面是一层带语法高亮的 HTML 包装，已逐行提取源码、去除高亮标签、反转义 HTML 实体，还原出原始页面；内嵌的压缩 JS 已用 js-beautify 格式化缩进。

## 文件清单

| 文件 | 大小 | 说明 |
| --- | --- | --- |
| `index.html` | ~1.39 MB | 还原后的原始页面（含内嵌大段 JS，DOM 结构完整：`#app > canvas#view + #ui + #boot`） |
| `game.css` | 30 KB | 从页面 `<style>` 中抽出的游戏样式（令牌变量、HUD、菜单、触控按钮等） |
| `main.beautified.js` | 1.69 MB / 20066 行 | **主脚本格式化版本**，阅读源码以这份为准 |
| `main.raw.js` | 1.36 MB | 格式化前的压缩原始主脚本，留作对照 |
| `inline-1-analytics.js` | 0.4 KB | 页面内第一段内嵌脚本（Google Analytics 同意模式初始化） |

## 源码结构（main.beautified.js）

| 区段 | 行号范围 | 内容 |
| --- | --- | --- |
| Three.js 引擎段 | 1 – 9645 | 打包进来的 Three.js r180：导出映射、材质/几何体/灯光/渲染器/WebGL 后端等 |
| 游戏配置与工具 | 9646 – 9670 | 场景边界 `oi`、光照 `Mn/en`、玩家参数 `Pi`、画质档位 `Pr`、事件总线 `Dy`、随机数 `il`、各系统 stub 实现 |
| 材质与贴花系统 | 约 9700 – 11200 | 材质缓存、程序化贴花（涂鸦/污渍/弹孔/划痕/标识牌）、文字标签图集 |
| 关卡与场景搭建 | 约 11200 – 14200 | 集装箱、起重机、船舶/小艇、海鸥、雨、海面、湿地面、背景天际线、围挡/岗亭/货架/油桶等道具；静态关卡 `level-static`（13721）、动态关卡 `level-dynamic`（13722） |
| 中继（Relay）目标 | 12563 / 12614 | 中继节点 `relay_node`、可切断中继 `relay_dynamic`，状态：live / cutting / cut |
| 特效系统 | 约 14200 – 15600 | 枪口火光、曳光、命中火花、烟雾、爆炸、碎屑、弹壳、弹痕、水花、雨沫 |
| 音频合成系统 | 约 15600 – 17000 | WebAudio 程序化音效：脚步/命中/受伤/换弹/枪声/警报/风声/配乐，HRTF、低通、立体声定位 |
| 敌人 AI | 约 14291 / 17478 | 两类敌人：无人机 `gull`、机械犬 `hound`；状态机：巡逻 / 调查 / 交战 / 搜索 / 突进 / 后撤 |
| 武器系统 | 9669 / 17463 | 手枪 PAC-9、步枪 KR-7；弹匣/备弹、ADS、散布、后座、命中标记、弱点判定 |
| HUD 与通讯 | 约 17000 – 19000 | 罗盘、目标提示、中继计数、血量、弹药、命中弧、击杀提示、Control 通讯条 |
| 菜单 / 暂停 / 结算面板 | 约 19000 – 19900 | 标题菜单、暂停、阵亡（Signal lost）、结算（Debrief：命中率/击杀/重试次数）、设置面板（灵敏度/音量/FOV/画质/反转 Y 轴/全屏） |
| 输入与触控 | 约 17000 – 19000 | 键鼠事件、指针锁定、移动端虚拟摇杆与开火/瞄准/换弹/跳跃/互动/暂停按钮 |
| 启动引导与主循环 | 20010 `QC()` 起 | 启动阶段文案（Waking the renderer / Mixing paint… / Raising the cranes…）、模块加载、主循环 `update / render.frame` |

## 关键文案 / 目标提示（行 19925 附近）

- `Cut the three uplink relays` — 切断三个上行中继
- `Cut the last relay` / `Cut the remaining N relays` — 剩余中继提示
- `Get to the boat` — 前往撤离船
- `Cut relay N` — 切断中继进度播报
- 控制通讯台词：`Two dark. It is throwing everything it has left at you.` / `All three dark. The boat is holding at the quay ladder, south end. Run.` 等

## 外部依赖与资源

**外部脚本（页面 HTML 中引用）**
- Google Analytics：`https://www.googletagmanager.com/gtag/js?id=G-LF08F24M6X`
- Cloudflare 探针：`https://static.cloudflareinsights.com/beacon.min.js/...`（已从还原 HTML 末尾剔除）

**字体**
- Google Fonts：Big Shoulders Display / IBM Plex Mono / Barlow Condensed

**游戏内资源**
- 未发现外部模型（.glb/.gltf）、贴图（.png/.webp）或音频文件（.mp3/.wav）引用；场景几何体、贴花纹理全部由代码程序化生成，音效由 WebAudio 实时合成。
- 未发现内嵌 base64 数据资源。

## 阅读备注

- 主脚本经过压缩混淆：局部变量被缩短为单/双字母（如 `W`、`Pi`、`Pr`、`oi`），函数名同样被混淆；没有 sourcemap，无法还原原始命名，阅读时需结合上下文推断。
- 想从玩法入手：先看 `main.beautified.js` 9646 行起的配置常量，再跳到 19925 行附近的目标文案与 HUD 逻辑，最后回查关卡搭建和敌人状态机。

## 汉化记录（中文本地化）

**已汉化**：主菜单、HUD（目标/中继/状态/指挥部/弹药）、目标与提示文案、通讯台词、暂停/阵亡/结算面板、设置项与操作说明、罗盘八方位、加载阶段文案、场景提示与功能标牌、页面标题与 meta 描述。

**保留未译**（属型号代号、专有名称或代码内部标识，改动会导致逻辑出错）：
- 武器型号：`PAC-9 Longshore`、`KR-7`、`HX-2 REFLEX`
- 虚构船公司名 / 船名：NORDKAP LINE、TERN OCEANIC、AUREL PACIFIC、HOLMGARD、KITTIWAKE、KELVAR 等
- 集装箱号、设备编号与规格（SLTU 编号、UN 1202、API 5L、IBC 1000 L 等）
- three.js 引擎内部标识、控制台日志、shader 代码、CSS 类名、HTML 的 id 与事件名

**实现要点**：
- 画质档位内部键名 `low / medium / high / ultra` 保留在 `data-q` 属性中供逻辑匹配，仅按钮显示文本改为「低 / 中 / 高 / 极高」。
- 三个中继目标的方位代号由 A / B / C 改为「一 / 二 / 三」，撤离点标记由 EX 改为「撤」。
- 汉化对照表与替换脚本保存在工作目录 `zh_map.js`、`apply.js`，可继续增补词条后重新执行。
- 原始未汉化备份位于上级目录 `backup-original/saltline-source/`。

## 部署说明（GitHub Pages）

- `index.html` 已内嵌全部脚本与样式，为单文件结构，放到仓库根目录或 `docs/` 后开启 GitHub Pages 即可直接运行，无需构建。
- 外部网络依赖：Google Analytics（gtag）、Cloudflare 探针、Google 字体；离线时不影响游戏本体运行。
- 上传前确认 `index.html` 内没有指向本地绝对路径的资源引用。
