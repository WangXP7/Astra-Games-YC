# 26 个公开源码条目的部署核查

核查基于 [源码清单](../gallery/source-games.json) 中固定的上游提交。代码、素材和第三方库分别查阅原仓库的许可、致谢和实际运行入口。表中的构建方式来自现有源码或说明。已上线的条目额外做了浏览器启动验证。

| 条目 | 源码与网页方式 | 素材和发布结论 |
| --- | --- | --- |
| 能转的像素保时捷 | ply2d 提供自包含的 `viewer.html`。项目 MIT。 | **已部署。** 使用上游由代码生成的 Retro Coupe，页面可旋转及切换视图。[源码与说明](https://github.com/danielwh2/ply2d/tree/d375859) |
| 和过去的自己一起解谜 | ECHO 的单文件 `index.html` 含网页程序和内嵌 Three.js。 | Three.js 的版权声明仅覆盖引擎。未找到游戏程序及内嵌内容的转载许可。[源码](https://github.com/futsalife24-bot/echo-play/tree/f1537ad) |
| 风吹 4 万片树叶 | Living Trees 的 ES modules 和 import map 直接通过静态 HTTP 运行。 | Three.js、Cloud Lab 和部分 CC0 树皮有各自许可。未找到整套树木演示代码及其他素材的再发布许可。[源码与说明](https://github.com/lovisdotio/living-trees/tree/8c3b976) |
| The Wandering House | Node 的 `build.mjs` 生成网页演示。 | 个别音频样本为公有领域。项目本身使用 Patch 许可，站外发布需作者同意。[项目许可](https://git.patch.gg/blendi/the-wandering-house.git) |
| Keyboard Skies | Node 构建静态页面，也提供离线 HTML。 | MIT 覆盖代码、着色器和构建脚本。角色、美术、模型、纹理、字体和音乐排除在该授权之外，未确认整包可以转载。[许可范围](https://github.com/kevintngo/keyboard-skies/tree/981a227#license) |
| 梵高画里开车 | Sunflower Drive 的 `package.json` 声明 ISC。Vite 可构建相对路径版。 | **已部署。** 关卡、美术和声音由代码生成，Three.js 和两套字体各自的许可随包保留。25 项上游测试通过。[项目声明](https://github.com/sepehr071/sunflower-drive/blob/b8deec2/package.json) |
| Stay Tuned | Node 构建可离线使用的单 HTML。 | CC0 音频、Three.js 和字体有明确条款。未找到原作代码和原创封面画面的转载许可。[素材说明](https://github.com/kevintngo/stay-tuned/tree/8612638#assets-and-credits) |
| BaroviAstra | Vite 提供 HTTP 版和单文件离线版。 | MIT 只授权原创飞行引擎。Barovia 世界设定、地点、地理和美术明确排除，完整演示需另外取得权利。[素材与许可](https://github.com/lazyluigi/BaroviAstra/blob/63ed102/docs/ASSETS.md) |
| 電卓忍者 外伝 · 双影一閃 | 有公开的 `Souei3D.html`，能发布为静态 HTML。 | 未找到该网页游戏及角色素材的转载许可。仓库提供的应用条款未授予网页转载权。[网页源码](https://github.com/tttu732/dennin/blob/4e31cdb/Souei3D.html) |
| Voidbloom | HTML、JavaScript 模块和原版 `score.mp3` 可通过 HTTP 提供。 | 未找到游戏源码和配乐的再发布许可。Prompt 里的音乐授权要求没有给具体音频授权。[源码](https://github.com/alwayspriyesh/voidbloom/tree/fa1d11e) |
| Port Solana | 原始目录可通过静态 HTTP 预览，Node 脚本可生成单文件版。 | vendored Three.js 为 MIT。未找到原游戏代码、程序化城市及其他作者内容的再发布许可。[构建与版权说明](https://github.com/rezait00/port-solana/tree/ad00d51) |
| Interstellar TARS | esbuild 的 `build:web` 提供网页构建。 | 字体和 Three.js 有独立许可。游戏未见发行许可，网页还引用《星际穿越》对接场景音频和台词，未见转载权。[源码及资源](https://github.com/sepehr071/interstellar-tars/tree/3847824) |
| Kowloon 1989 | TypeScript、Vite 可构建网页，另有离线脚本。 | 原创代码 MIT，剧情与对话文字 CC BY 4.0。配音、音乐、照片、纹理等被排除，完整游戏需逐项授权或更换这些素材。[许可范围](https://github.com/nailai-ai-dll/kowloon/blob/53667e0/LICENSE.md) |
| Paper Snow | Node 的 `build.mjs` 生成单 HTML。 | 源码含参考照片清单，致谢说明成品未嵌入参考照片。未找到原创游戏代码及生成美术的转载许可。[源码和参考素材致谢](https://github.com/k2s1/paper-snow/blob/d7037cb/refs/CREDITS.md) |
| Hydro | Node 构建浏览器演示，源码包含独立水模拟模块。 | Three.js 有独立 MIT 许可。项目的 Patch 许可要求站外发布先获作者同意。[项目许可](https://git.patch.gg/blendi/hydro.git) |
| Starglade Astra | 单人有网页版本，联机大厅需要仓库提供的 Node/WebSocket 服务。 | 字体和第三方部分有许可说明，未找到原创游戏代码、角色美术、语音和音乐的整包再发布许可。本站静态部署也不能运行联机服务。[源码与运行说明](https://github.com/kevintngo/starglade-astra/tree/e1ea604) |
| SKYRIFT | Vite 明确支持以相对路径静态部署。 | 项目附带的 MIT 通知明确仅覆盖 Three.js，未包含游戏及原作素材的发行许可。[第三方许可声明](https://github.com/immike/SKYRIFT/blob/25d8e89/public/third-party-notices.txt) |
| Tu Barrio Street Racing | TypeScript 和 Vite 可构建到站点子路径。 | OpenStreetMap 数据、地图组件及字体有独立许可。未找到原游戏程序与原创内容的再发布许可。[源码及法律说明](https://github.com/davidhurtadoai/tu-barrio-street-racing/tree/2401921) |
| 雨后中国南方老街 | ES modules、GLB 角色和 PNG 贴图要求 HTTP，可静态部署。 | 代码和 Three.js 为 MIT，雨声及脚步音 CC0。页面会加载 `hakimi_chibi_rigged.glb`、`aggregate.png`、`patina.png`，未见这些素材的转载授权。[作者许可与致谢](https://github.com/fanhhh1103/rainy-chinese-alley-3d/tree/cb3b3d1#credits--licenses--致谢与许可) |
| 3D to Pixel Tennis | 自包含的 HTML，可在普通静态站点运行。 | MIT 仅覆盖代码，作者明确保留角色设计及内嵌角色素材的版权，不能按代码许可转载整个 HTML。[作者许可](https://github.com/fanhhh1103/ai-girls-3d-to-pixel-tennis/tree/1fcfe56#license) |
| Astra vs Neon 坦克对战 | JavaScript 模拟和网页仪表盘，项目含 `node server.mjs` 本地启动方式。 | 未找到项目代码、模型权重和发布内容的再发布许可。[源码和启动说明](https://github.com/bebuu-998/astra-vs-neon-tank-battle/tree/8d63e23) |
| Afterglow Mumbai | 公开仓库提供网页启动器和已编译 Godot Web 发行包，未找到可重建游戏的 Godot 工程。 | Godot、字体和 OpenStreetMap 数据各有许可，未找到游戏发行包、自有车模、美术及音频的再发布许可。[发行说明](https://github.com/yashasvi0427/afterglow-mumbai/tree/2bd0d74) |
| Windwing | 单文件浏览器版可直接由 HTTP 提供。 | 内嵌 MIT 声明属于 Three.js，未找到原作游戏和内嵌美术及音频的再发布许可。[源码](https://github.com/satyaxbt/play-windwing/tree/22152fd) |
| Pinball · Siv3D C++ | Gist 只提供一个依赖 Siv3D v0.8 的 C++ 文件，未提供网页或 WebAssembly 构建。 | 未找到作者对该文件及相关内容的再发布许可。[Gist 源码](https://gist.github.com/Reputeless/b2c3d1df080fdb04a0f8722119da1b1b) |
| Mil Hojas | 仓库内有网页游戏 `mil-hojas/index.html`。 | 未找到原作代码和内嵌表现内容的再发布许可。[源码](https://github.com/m4ndingo/games/tree/16c8bda/mil-hojas) |
| Aurora Atelier | 原始网页可运行，Node 的 `bundle.cjs` 可生成离线 HTML。 | Three.js 为 MIT，Poly Haven 素材 CC0，但未找到原作引擎代码、模型、赛道、音乐及其他原创素材的再发布许可。[原作者素材清单](https://github.com/thefuturrjfhejh/aurora-atelier/blob/5153fe2/CREDITS.md) |
