// 独立服务端示例：当前静态入口不导入、不发布、不执行此模块。
export async function completeLessonModel(runtimeServices, messages, options = {}) {
  const { maxTokens, timeoutMs, signal } = options;
  const result = await runtimeServices.chatCompletion({
    messages,
    maxTokens,
    timeoutMs,
    signal
  });
  return result.content;
}
