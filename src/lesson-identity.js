// 仅供未来明确需要身份的用户操作调用；不阻塞教学页面启动。
let student = null;
let confirmed = false;
let revision = 0;
let pending = null;
let controller = null;
let lastSnapshot;

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  }
  return value;
}

function identityUrl() {
  const current = new URL(window.location.href);
  // 保留普通、教师共享及教师班级入口的实际挂载前缀。
  const match = current.pathname.match(/^(.*\/lesson-app\/[^/]+(?:\/_teacher\/[^/]+)?)(?:\/|$)/);
  const root = match ? new URL(match[1] + '/', current.origin) : new URL(import.meta.env.BASE_URL, current.origin);
  return new URL('_identity', root);
}

export function readIdentity() {
  return { student, confirmed };
}

export function confirmIdentity() {
  if (pending) return pending;
  const version = revision;
  controller = new AbortController();
  const signal = controller.signal;
  const task = fetch(identityUrl(), { credentials: 'same-origin', cache: 'no-store', signal })
    .then(async response => {
      if (!response.ok) throw new Error('无法确认课件身份');
      const snapshot = await response.json();
      if (version !== revision) return readIdentity();
      student = snapshot.student ?? null;
      confirmed = true;
      return readIdentity();
    })
    .finally(() => {
      if (pending === task) {
        pending = null;
        controller = null;
      }
    });
  pending = task;
  return task;
}

// 只允许由点击等用户主动操作显式调用，不在快照或读取完成后调用。
export function requestLogin() {
  window.frameElement?.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
}

window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== window.location.origin) return;
  if (event.data?.type !== 'rdfz:lesson-identity-changed') return;
  const key = JSON.stringify(stable(event.data.student ?? null));
  if (key === lastSnapshot) return;
  lastSnapshot = key;
  revision++;
  controller?.abort();
  pending = null;
  controller = null;
  student = null;
  confirmed = false;
  window.dispatchEvent(new CustomEvent('geodraw:identity-cleared'));
  void confirmIdentity().catch(() => {});
});
