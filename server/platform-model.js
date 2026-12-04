// 服务端示例：不从浏览器入口导入，不参与当前静态发布。
export async function completeLessonModel(runtimeServices, messages, options = {}) {
  const { maxTokens, timeoutMs, signal } = options;
  const result = await runtimeServices.chatCompletion({ messages, maxTokens, timeoutMs, signal });
  return result.content;
}
