<!-- RDFZ lesson integration -->
# GeoDraw 接入说明

本仓库使用 shared 静态构建模式，schoolData=true、bridge=false、useRuntime=false。唯一教学入口为 index.html，它引用 src/main.jsx，不能免构建发布。现有 build 脚本通过 scripts/build.js 先准备 OCR 文件，再调用 Vite，产物为 dist/index.html、assets 和 ocr；无需服务启动入口。仅发布 dist，不发布源码、说明文件或服务端示例。

vite.config.js 从 NEXT_PUBLIC_BASE_PATH 读取挂载基址并补齐目录尾斜杠。生成的入口资源、动态 Three.js URL 和 inputs.js 使用的 BASE_URL 因而指向当前课件。OCR worker、SIMD/普通 LSTM 核心及 WASM 文件、中英文语言包由依赖复制到 public/ocr，再由 Vite 发布到 dist/ocr。当前页面没有站内子页；更新说明使用原模态框，导出使用 Blob，反馈仍打开原 GitHub Issues。

## 身份与原有数据

所有现有教学操作继续允许匿名使用。规则匹配、绘图、演示、语音输入和本地 OCR 均没有按身份授权的业务调用。待升级队列保留 geodraw-upgrade-queue 原键和原数据，仅存于本浏览器，未同步平台或教师端。平台身份加载不阻塞页面启动，也不改变本机记录。

src/lesson-identity.js 随 src/main.jsx 打包，预留 window.GeoDrawIdentity。未来用户主动点击的业务处理器可调用 window.GeoDrawIdentity.requestLessonLogin()；该函数仅在当前 frameElement 派发 rdfz:lesson-identity。不得在页面启动、刷新、本机记录保存或收到快照时调用，也不要在调用后自动重复打开选择框。

读取当前身份可用 window.GeoDrawIdentity.getLessonIdentity()，返回 {confirmed, student}。需要重新确认时使用 await window.GeoDrawIdentity.refreshLessonIdentity()，它读取当前课件挂载根下的 _identity，保留适用的教师前缀；根 URL 无尾斜杠及显式 index.html 均可解析。读取失败保持未确认状态，不弹窗、不重载、不影响现有交互。

消息监听先于初始异步读取，只接受同源父窗口的 rdfz:lesson-identity-changed。首次快照重新读取身份，相同字段值的重复快照不触发重读；切换学生、班级、分组或退出时立即清空旧身份、取消旧请求并以版本号丢弃迟到结果。当前无身份业务缓存，原匿名本机队列不随身份切换删除。未来新增个人数据时，还须同步清理其内存状态和请求，并在服务端逐请求检查平台身份、所有者及教师权限；浏览器快照不能作为授权凭据。需要身份的主动操作在未确认时调用登录函数并停止本次操作，身份确认后由用户继续。

## 模型预留

当前没有大模型 API 调用。界面所述 Kimi 升级是用户导出 JSON 后在课件之外手动进行；Tesseract 是本地 OCR，不接平台聊天模型。

server-examples/platform-model.js 导出 completeLessonModel(runtimeServices, messages, options)，读取平台非流式结果的 content。此模块保持为独立服务端示例，不被浏览器入口引用，不进入 dist，当前不新增服务或模型请求。

未来启用模型业务时，需增加经过鉴权的服务端桥接，使用官方 rdfz-runtime/server.cjs 的 startLessonApplication，并将 SDK 打入服务入口或复制到该入口目录内。业务请求中调用示例：const content = await completeLessonModel(runtimeServices, [{role: 'user', content: '解释这道几何题'}], {maxTokens: 1024, signal: request.signal})。runtimeServices 必须来自当前有效业务请求，不能缓存供后台任务复用。图像消息内容使用 {type: 'image', image: {data, mimeType}}；不配置供应商模型名、密钥或 temperature。启用时须重新提供 service 发布配方并校验实际产物依赖布局。

## 核查范围

本次只读检查了入口、React 挂载、原事件绑定、导航、队列存储、OCR 路径、构建脚本及锁文件。未执行仓库脚本、安装依赖、构建、启动或浏览器测试；以上产物布局与行为依据源码推演。
