import React, { useEffect } from 'react';
import { init } from '../js/app.js';

export default function App() {
  useEffect(() => { init(); }, []);
  return (
    <>
<header className="topbar">
  <div className="brand">
    <span className="brand-cn">几何图解</span>
    <span className="brand-en">GeoDraw</span>
    <span className="brand-sub">高中数学 · 几何题自动画图</span>
  </div>
  <div className="top-right">
    <span className="lib-badge" id="libVer">规则库 v—</span>
    <button className="top-btn" id="btnChangelog">更新记录</button>
    <button className="top-btn" id="btnGuide">升级指引</button>
    <button className="top-btn" id="btnFeedback">提交反馈</button>
  </div>
</header>

<main className="layout">

  {/* 左：控制面板 */}
  <aside className="panel">

    <section className="sec">
      <div className="sec-head"><span className="sec-no">01</span><h2>输入题目</h2></div>
      <textarea id="ta" rows="6" placeholder="输入或粘贴几何题，例如：&#10;在△ABC中，已知B=120°，AC=√19，AB=2&#10;&#10;快捷键 ⌘/Ctrl + Enter 直接生成"></textarea>
      <div className="input-row">
        <button className="btn ghost" id="btnVoice" title="语音输入">语音</button>
        <button className="btn ghost" id="btnImage" title="拍照/截图识别">图片</button>
        <button className="btn primary" id="btnSolve">生成图形 →</button>
      </div>
      <input type="file" id="fileImg" accept="image/*" hidden />
      <div className="voice-hint" id="voiceHint">读出题目，自动转为文字（需允许麦克风）</div>
      <div className="ocr-wrap" id="ocrWrap" style={{display: 'none'}}>
        <img id="imgPrev" alt="题目图片预览" />
        <div className="ocr-track"><div className="ocr-bar" id="ocrBar"></div></div>
        <div className="ocr-msg" id="ocrMsg"></div>
      </div>
    </section>

    <section className="sec">
      <div className="sec-head"><span className="sec-no">02</span><h2>识别报告</h2></div>
      <div className="report" id="report"><div className="rep-line rep-idle">等待输入题目…</div></div>
    </section>

    <section className="sec">
      <div className="sec-head"><span className="sec-no">03</span><h2>演示测试</h2><button className="btn ghost sm" id="btnRunAll">运行全部</button></div>
      <div className="sec-tip">5 道高考真题 + 4 道移植能力题 · 点击单题或一键全部测试</div>
      <div className="demo-list" id="demoList"></div>
      <div className="test-summary" id="testSummary"></div>
    </section>

    <section className="sec">
      <div className="sec-head"><span className="sec-no">04</span><h2>待升级队列 <em id="queueCount">0</em></h2></div>
      <div className="sec-tip">无法识别的题目自动记录在此；导出后交给 Kimi 即可扩充规则库</div>
      <div className="queue-list" id="queueList"></div>
      <div className="input-row">
        <button className="btn ghost" id="btnExport">导出升级包</button>
        <button className="btn ghost" id="btnClear">清空</button>
      </div>
    </section>

    <footer className="panel-foot">队列数据仅保存在本浏览器 localStorage</footer>
  </aside>

  {/* 右：图形舞台 */}
  <section className="stage">
    <div className="stage-bar">
      <div className="seg">
        <span className="seg-item" id="segPlane">平面图形</span>
        <span className="seg-item" id="segSolid">立体图形</span>
      </div>
      <div className="stage-notes" id="stageNotes"></div>
    </div>
    <div className="stage-body">
      <div className="stage-2d" id="stage2d" style={{display: 'none'}}></div>
      <div className="stage-3d" id="stage3d" style={{display: 'none'}}></div>
      <div className="stage-empty" id="stageEmpty">
        <div className="empty-grid"></div>
        <p className="empty-title">图形将在这里生成</p>
        <p className="empty-sub">左侧输入几何题 → 点击「生成图形」<br />或在 03 区直接运行 9 道演示题</p>
      </div>
      <div className="hint-3d" id="hint3d" style={{display: 'none'}}>拖拽旋转 · 滚轮缩放</div>
    </div>
  </section>

</main>

<div className="modal" id="modal" style={{display: 'none'}}>
  <div className="modal-box">
    <button className="modal-close" id="modalClose">×</button>
    <div className="modal-body" id="modalBody"></div>
  </div>
</div>
    </>
  );
}
