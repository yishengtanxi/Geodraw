<!-- RDFZ lesson integration -->
# GeoDraw 平台接入说明

保留 shared 模式，采用静态构建：package.json 的 build 调用 Vite，产物目录为 dist。根 index.html 引用 src/main.jsx，src/interface.html 只是通过 ?raw 导入的界面片段，不是独立成品。未新增构建脚本或服务。Vite 使用平台提供的 NEXT_PUBLIC_BASE_PATH 作为带尾斜杠的资源基址，脚本、样式、动态 OCR 模块及 ocr 资源均位于课件挂载路径。原插件继续发布 OCR worker、包含内嵌 WASM 的核心脚本和中英文语言包。

当前流程使用本地几何规则、Three.js 和 Tesseract OCR，没有供应商模型请求、账号、教师界面或按学生身份提交的业务。升级队列继续保存在当前浏览器 localStorage，不代表班级同步或个人云端记录。演示、绘图、图片识别、导出及弹窗保持匿名可用，不新增登录按钮。平台契约没有语音转写能力，因此隐藏语音按钮与提示，并移除 Web Speech 调用；文字与图片输入保留。

## 预留主动登录入口

src/lesson-identity.js 由真实 React 入口显式导入，随构建发布，并通过 window.geoDrawIdentity 提供函数。当前教学流程不主动调用登录函数。未来在用户主动执行需要身份的操作时，可以使用：

```js
async function onProtectedAction() {
  const identity = await window.geoDrawIdentity.confirmIdentity();
  if (!identity.student) {
    window.geoDrawIdentity.requestLogin();
    return;
  }
  // 用户已确认身份；继续业务，并由业务服务端重新校验权限。
}
```

requestLogin 在当前 frameElement 派发 rdfz:lesson-identity，每次主动调用只派发一次。不要在启动、刷新、进度记录、身份快照或读取完成时调用。readIdentity() 读取缓存及 confirmed 状态；confirmIdentity() 通过当前挂载根的 _identity 重新确认身份，不把消息里的学生信息当作业务授权。身份监听在任何异步读取前安装，校验父窗口及同源，按字段值去重；首次快照和身份变化都会清空缓存并重新读取，取消旧请求并丢弃迟到结果，不刷新 iframe。未来增加个人界面状态时，应监听 geodraw:identity-cleared 清除该状态。当前本机队列保持原行为，不因身份变化删除。

身份 URL 同时覆盖无尾斜杠的课件根、实际入口文件及教师挂载前缀。身份读取失败不改变教学页面，关闭宿主登录框也不会触发导航或再次打开登录。

## 预留模型函数

server/platform-model.js 的 completeLessonModel(runtimeServices, messages, options) 是独立服务端示例，当前不被前端导入，也不发布到 dist。未来启用模型业务需要增加真实服务端桥接、打包官方 rdfz-runtime/server.cjs，并改用 service 配方。在 startLessonApplication 的当前业务请求中完成权限校验后调用：

```js
const content = await completeLessonModel(
  runtimeServices,
  [{ role: 'user', content: '解释这道几何题' }],
  { maxTokens: 1024, signal: request.signal }
);
return Response.json({ content });
```

函数内部调用 runtimeServices.chatCompletion 并读取结果 content，不指定供应商、模型或 temperature。不得缓存或复用已结束请求的 runtimeServices。未来新增按身份提交时，服务端必须使用当次 context.student/context.teacher 校验权限，并在身份确认后使用 context.dataScope.dataRoot 隔离业务存储。

## 导航与核对范围

界面只有单页交互；反馈按钮打开原外部 GitHub Issues，导出使用临时 Blob URL。不存在首页与子页往返链接。保留 React 挂载后执行 initGeoDraw 的顺序及原事件绑定，不以身份读取包裹初始化。

本次仅进行只读源码与路径检查，未安装依赖、执行仓库脚本、实际构建或浏览器测试。产物布局依据现有 Vite 配置及资源插件推演；不宣称已运行验证。
