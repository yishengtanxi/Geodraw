let student = null;
let confirmed = false;
let generation = 0;
let controller;
let snapshotKey;

// 当前站点只有一个 HTML；同时支持挂载根、带尾斜杠的根和 index.html。
const root = new URL(window.location.href);
root.search = '';
root.hash = '';
if (/\/[^/]+\.html?$/.test(root.pathname)) {
  root.pathname = root.pathname.slice(0, root.pathname.lastIndexOf('/') + 1);
} else if (!root.pathname.endsWith('/')) {
  root.pathname += '/';
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  }
  return value;
}

export function getLessonIdentity() {
  return { confirmed, student: student ? structuredClone(student) : null };
}

export async function refreshLessonIdentity() {
  const current = ++generation;
  controller?.abort();
  controller = new AbortController();
  student = null;
  confirmed = false;
  try {
    const response = await fetch(new URL('_identity', root), {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('identity_unavailable');
    const identity = await response.json();
    if (current !== generation) return getLessonIdentity();
    student = identity?.student ?? null;
    confirmed = true;
  } catch {
    if (current !== generation) return getLessonIdentity();
    student = null;
    confirmed = false;
  }
  return getLessonIdentity();
}

// 只供未来业务在用户主动操作时调用；加载、快照和本机记录均不调用。
export function requestLessonLogin() {
  const frame = window.frameElement;
  if (!frame) return false;
  frame.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
  return true;
}

window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== window.location.origin) return;
  if (event.data?.type !== 'rdfz:lesson-identity-changed') return;
  const key = JSON.stringify(stable(event.data.student ?? null));
  if (key === snapshotKey) return;
  snapshotKey = key;
  // 同步立即清空旧身份；异步响应按 generation 丢弃。
  void refreshLessonIdentity();
});

window.GeoDrawIdentity = Object.freeze({
  requestLessonLogin,
  getLessonIdentity,
  refreshLessonIdentity
});

// 先注册消息监听，再异步读取；不阻塞 React 和原界面事件绑定。
void refreshLessonIdentity();
