
/* 暖伴 1.6.2｜暖暖熊星光教學版 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const tour = $("warm-tour");
  const card = $("warm-tour-card");
  const bear = $("warm-tour-bear");
  const title = $("warm-tour-title");
  const spotlight = $("warm-tour-spotlight");

  if (!tour || !card || !spotlight || !bear || !title) {
    console.warn("暖暖教學尚未載入");
    return;
  }

  // =========================
  // 熊熊與對話泡泡
  // =========================

  const style = document.createElement("style");

  style.textContent = `
    #warm-tour {
      background: transparent !important;
    }

    #warm-tour-shade {
      display: none !important;
    }

    #warm-tour-card {
      position: absolute !important;

      left: var(--warm-x, 12px) !important;
      top: var(--warm-y, 80px) !important;
      bottom: auto !important;

      transform: none !important;

      width: min(250px, calc(100% - 24px));
      max-width: 250px;

      padding: 12px 15px;

      background: #fffaf3;
      color: #68423e;

      border: 1.5px solid #e8c4bc;
      border-radius: 20px;

      box-shadow: 0 4px 14px #80504018;

      text-align: left;
      pointer-events: auto;
    }

    #warm-tour-bear {
      position: absolute;

      top: -35px;
      left: -5px;

      font-size: 53px;
      line-height: 1;

      margin: 0;

      filter: drop-shadow(0 3px 3px #80504022);
    }

    #warm-tour-icon,
    #warm-tour-progress,
    #warm-tour-count {
      display: none !important;
    }

    #warm-tour-title {
      font-size: 19px;
      margin: 2px 0 8px 35px;
      color: #a34b59;
    }

    #warm-tour-text {
      font-size: 17px;
      line-height: 1.5;
      margin: 8px 0;
    }

    #warm-tour-voice {
      font-size: 14px;
      min-height: 36px;
      padding: 4px 8px;
      color: #95616a;
    }

    #warm-tour-next {
      min-height: 44px;
      padding: 8px 14px;
      font-size: 16px;

      background: #f2d2d4;
      color: #854650;

      border-radius: 15px;
    }

    #warm-tour-skip {
      background: #fffaf3;
      color: #896963;

      border: 1px solid #e9d2c8;
      font-size: 15px;

      min-height: 44px;
      padding: 8px 16px;
    }

    #warm-tour-card::after {
      content: "";
      position: absolute;

      top: -7px;
      left: 45px;

      width: 12px;
      height: 12px;

      background: #fffaf3;

      border-top: 1.5px solid #e8c4bc;
      border-left: 1.5px solid #e8c4bc;

      transform: rotate(45deg);
    }

    /* =====================
       奶油金與玫瑰粉星光
       ===================== */

    #warm-tour-spotlight {
      overflow: visible !important;

      border: 3px solid #f2cd78 !important;
      border-radius: 24px !important;

      animation:
        wm162-glow 2.6s ease-in-out infinite
        !important;

      pointer-events: none;
    }

    @keyframes wm162-glow {
      0%, 100% {
        box-shadow:
          0 0 0 3px #efb4c0,
          0 0 12px #eab1c0,
          0 0 22px #ffdca577;
      }

      50% {
        box-shadow:
          0 0 0 5px #ffe6a8,
          0 0 18px #f5cb71,
          0 0 30px #f4b9c899;
      }
    }

    .wm162-star {
      position: absolute;

      font-size: 28px;
      line-height: 1;

      color: #dca33f;

      text-shadow:
        0 0 5px white,
        0 0 10px #ffdb7f;

      animation:
        wm162-shine 2.8s ease-in-out infinite;

      pointer-events: none;
    }

    .wm162-star:nth-child(1) {
      top: -13px;
      left: -12px;
    }

    .wm162-star:nth-child(2) {
      top: -13px;
      right: -12px;
      animation-delay: 0.7s;
    }

    .wm162-star:nth-child(3) {
      bottom: -13px;
      left: -12px;
      animation-delay: 1.4s;
    }

    .wm162-star:nth-child(4) {
      bottom: -13px;
      right: -12px;
      animation-delay: 2.1s;
    }

    @keyframes wm162-shine {
      0%, 100% {
        opacity: 0.55;
        transform: scale(0.85);
      }

      50% {
        opacity: 1;
        transform: scale(1.15);
      }
    }

    @media (max-height: 480px) {
      #warm-tour-card {
        padding: 9px 12px;
      }

      #warm-tour-title {
        font-size: 17px;
      }

      #warm-tour-text {
        font-size: 16px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #warm-tour-spotlight {
        animation: none !important;

        box-shadow:
          0 0 0 4px #ffe09b,
          0 0 18px #edb5bd !important;
      }

      .wm162-star {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  bear.textContent = "🐻";

  // 移除舊版星星，避免重複顯示

  spotlight.querySelectorAll(
    ".warm-sparkle, .wm162-star"
  ).forEach(star => star.remove());

  for (let i = 0; i < 4; i++) {
    const star = document.createElement("span");

    star.className = "wm162-star";
    star.textContent = "✦";

    star.setAttribute("aria-hidden", "true");

    spotlight.appendChild(star);
  }

  // =========================
  // 自動尋找介紹中的功能
  // =========================

  const targets = {
    "這是您的首頁": "#home .hero",
    "認識新朋友": "#home .tile:nth-child(1)",
    "我的聊天": "#home .tile:nth-child(2)",
    "興趣社團": "#home .tile:nth-child(3)",
    "相約活動": "#home .tile:nth-child(4)",
    "生活分享": "#home .tile:nth-child(5)",
    "我的資料": "#home .tile:nth-child(6)",
    "暖暖小助手": "#warm-helper"
  };

  function positionBear() {
    if (tour.hidden) return;

    const w = tour.clientWidth;
    const h = tour.clientHeight;

    const cw = card.offsetWidth;
    const ch = card.offsetHeight;

    const margin = 12;
    const gap = 38;

    const selector = targets[title.textContent.trim()];

    const target = selector
      ? document.querySelector(selector)
      : null;

    const clamp = (x, y) => ({
      x: Math.max(
        margin,
        Math.min(x, w - cw - margin)
      ),

      y: Math.max(
        72,
        Math.min(y, h - ch - margin)
      )
    });

    let best = clamp(
      (w - cw) / 2,
      (h - ch) / 2
    );

    if (target) {
      const r = target.getBoundingClientRect();

      // 優先選擇不遮住功能的位置

      const positions = [
        clamp(
          r.right + gap,
          r.top
        ),

        clamp(
          r.left - cw - gap,
          r.top
        ),

        clamp(
          r.left + (r.width - cw) / 2,
          r.bottom + gap
        ),

        clamp(
          r.left + (r.width - cw) / 2,
          r.top - ch - gap
        )
      ];

      function score(p) {
        const ow = Math.max(
          0,
          Math.min(p.x + cw, r.right) -
          Math.max(p.x, r.left)
        );

        const oh = Math.max(
          0,
          Math.min(p.y + ch, r.bottom) -
          Math.max(p.y - 35, r.top)
        );

        const dx =
          p.x + cw / 2 -
          (r.left + r.width / 2);

        const dy =
          p.y + ch / 2 -
          (r.top + r.height / 2);

        return ow * oh * 1000 +
          Math.hypot(dx, dy);
      }

      positions.sort(
        (a, b) => score(a) - score(b)
      );

      best = positions[0];
    }

    card.style.setProperty(
      "--warm-x",
      best.x + "px"
    );

    card.style.setProperty(
      "--warm-y",
      best.y + "px"
    );

    const next = $("warm-tour-next");
    const voice = $("warm-tour-voice");

    if (next) {
      next.textContent =
        title.textContent.includes("太棒了")
          ? "開始使用 ♡"
          : "下一步 ›";
    }

    if (voice) {
      voice.textContent = "🔊 再聽一次";
    }
  }

  let frame = 0;

  function update() {
    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(
      positionBear
    );
  }

  const observer = new MutationObserver(update);

  observer.observe(title, {
    childList: true,
    characterData: true,
    subtree: true
  });

  observer.observe(tour, {
    attributes: true,
    attributeFilter: ["hidden"]
  });

  window.addEventListener("resize", update);

  window.addEventListener("scroll", update, {
    passive: true
  });

  update();

  console.log(
    "暖伴 1.6.2 熊熊星光教學已成功載入"
  );

})();

/* 暖伴 1.6.3｜暖暖雲朵對話框 */
(() => {
  "use strict";

  const style = document.createElement("style");

  style.textContent = `
    #warm-tour-card {
      background: #fffaf3 !important;

      border: 2px solid #eed4c9 !important;

      border-radius:
        48px 58px 46px 55px /
        42px 48px 40px 47px !important;

      padding: 16px 20px !important;

      box-shadow:
        0 5px 0 #efd8ce55,
        0 8px 20px #80504012 !important;

      text-align: center !important;
    }

    /* 移除容易誤導的尖角 */

    #warm-tour-card::after,
    #warm-tour-card::before {
      content: none !important;
      display: none !important;
    }

    /* 熊熊頭放在雲朵裡 */

    #warm-tour-bear {
      position: static !important;

      display: block !important;

      font-size: 44px !important;
      line-height: 1.2 !important;

      margin: 0 auto 5px !important;

      filter: none !important;
    }

    #warm-tour-title {
      font-size: 19px !important;

      color: #a34b59 !important;

      margin: 0 0 8px !important;

      text-align: center !important;
    }

    #warm-tour-text {
      font-size: 17px !important;
      line-height: 1.55 !important;

      text-align: center !important;

      margin: 6px 0 !important;
    }

    #warm-tour-next {
      border-radius: 30px !important;

      background: #f3d5d6 !important;

      color: #854650 !important;

      min-height: 44px !important;
    }

    #warm-tour-voice {
      font-size: 14px !important;

      min-height: 44px !important;

      padding: 4px !important;
    }

    @media (max-height: 480px) {
      #warm-tour-bear {
        font-size: 32px !important;
      }

      #warm-tour-card {
        padding: 10px 16px !important;
      }
    }
  `;

  document.head.appendChild(style);

  console.log("暖伴 1.6.3 雲朵教學已載入");

})();

/* 暖伴 1.7｜暖暖魔法雲朵 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const tour = $("warm-tour");
  const card = $("warm-tour-card");
  const title = $("warm-tour-title");
  const content = $("warm-tour-text");
  const bear = $("warm-tour-bear");

  if (!tour || !card || !title || !content || !bear) {
    return;
  }

  const style = document.createElement("style");

  style.textContent = `

    /* =====================
       半透明藍色魔法雲朵
       ===================== */

    #warm-tour-card {
      isolation: isolate;

      background: rgba(210, 234, 255, .88)
        !important;

      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);

      border: 2px solid #aecfe9 !important;

      border-radius:
        48px 58px 46px 55px /
        45px 50px 42px 50px !important;

      padding: 14px 18px !important;

      box-shadow:
        0 5px 18px #719ac02b,
        inset 0 2px 5px #ffffffaa
        !important;

      text-align: center !important;
    }

    #warm-tour-card::before,
    #warm-tour-card::after {
      content: none !important;
      display: none !important;
    }

    /* =====================
       暖暖熊輕輕浮動
       ===================== */

    #warm-tour-bear {
      position: static !important;

      font-size: 45px !important;
      line-height: 1.2 !important;

      margin: 0 auto 6px !important;

      animation:
        wm17-bear-float 3s ease-in-out infinite;

      filter:
        drop-shadow(0 3px 4px #7894b333)
        !important;
    }

    @keyframes wm17-bear-float {
      0%, 100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-4px);
      }
    }

    /* =====================
       醒目深藍色文字
       ===================== */

    #warm-tour-title {
      color: #234f80 !important;

      font-size: 21px !important;
      font-weight: 800 !important;

      margin: 0 0 8px !important;

      text-align: center !important;
    }

    #warm-tour-text {
      color: #253f59 !important;

      font-size: 18px !important;
      font-weight: 500 !important;

      line-height: 1.6 !important;

      text-align: center !important;

      margin: 8px 0 !important;
    }

    /* 打字時的游標 */

    #warm-tour-text.wm17-typing::after {
      content: "▏";

      color: #356da4;

      font-weight: bold;

      animation:
        wm17-cursor 1.2s ease-in-out infinite;
    }

    @keyframes wm17-cursor {
      0%, 100% {
        opacity: 1;
      }

      50% {
        opacity: .25;
      }
    }

    /* =====================
       雲朵內的操作按鈕
       ===================== */

    #warm-tour-next {
      background: #4679ad !important;
      color: white !important;

      border-radius: 30px !important;

      font-size: 17px !important;
      font-weight: bold !important;

      min-height: 46px !important;
    }

    #warm-tour-voice {
      color: #285581 !important;

      font-size: 15px !important;
      font-weight: bold;

      min-height: 44px !important;
    }

    /* =====================
       正在介紹的功能
       ===================== */

    .wm17-active-tile {
      position: relative;

      color: #793c50 !important;

      text-shadow:
        0 1px 0 #ffffff,
        0 0 8px #fff0bd;

      animation:
        wm17-focus-text 2.8s ease-in-out infinite;
    }

    @keyframes wm17-focus-text {
      0%, 100% {
        font-size: 24px;

        text-shadow:
          0 1px 0 white,
          0 0 5px #fff1bb;
      }

      50% {
        font-size: 28px;

        text-shadow:
          0 1px 0 white,
          0 0 14px #ffdb8b;
      }
    }

    .wm17-active-tile > span {
      animation:
        wm17-icon-float 2.8s ease-in-out infinite;
    }

    @keyframes wm17-icon-float {
      0%, 100% {
        transform: translateY(0) scale(1);
      }

      50% {
        transform: translateY(-5px) scale(1.12);
      }
    }

    /* 小螢幕調整 */

    @media (max-width: 480px) {
      @keyframes wm17-focus-text {
        0%, 100% {
          font-size: 22px;
        }

        50% {
          font-size: 24px;
        }
      }
    }

    /* 減少動態效果 */

    @media (prefers-reduced-motion: reduce) {
      #warm-tour-bear,
      #warm-tour-text::after,
      .wm17-active-tile,
      .wm17-active-tile > span {
        animation: none !important;
      }

      .wm17-active-tile {
        font-weight: 900 !important;
        color: #793c50 !important;
      }
    }

  `;

  document.head.appendChild(style);

  bear.textContent = "🐻";

  // =========================
  // 逐字打字動畫
  // =========================

  let animation = null;
  let fullText = "";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // 保留完整文字，讓國語朗讀不受影響。
  // 使用獨立的視覺文字區播放動畫。

  const typed = document.createElement("p");

  typed.id = "wm17-typed-text";
  typed.setAttribute("aria-hidden", "true");

  content.after(typed);

  const typingStyle = document.createElement("style");

  typingStyle.textContent = `
    #warm-tour-text {
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      overflow: hidden !important;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    #wm17-typed-text {
      color: #253f59;

      font-size: 18px;
      font-weight: 500;

      line-height: 1.6;

      margin: 8px 0;

      overflow-wrap: anywhere;
    }

    #wm17-typed-text.wm17-typing::after {
      content: "▏";

      color: #356da4;

      font-weight: bold;

      animation:
        wm17-cursor 1.2s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      #wm17-typed-text::after {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(typingStyle);

  function finishTyping() {
    clearInterval(animation);

    animation = null;

    typed.textContent = fullText;
    typed.classList.remove("wm17-typing");
  }

  function typeText() {
    clearInterval(animation);

    fullText = content.textContent.trim();

    typed.textContent = fullText;

    // 預留完整文字高度，避免雲朵跳動
    typed.style.minHeight = "";

    const height = typed.offsetHeight;

    typed.style.minHeight = height + "px";

    if (reduceMotion.matches || tour.hidden) {
      finishTyping();
      return;
    }

    const characters = Array.from(fullText);

    let index = 0;

    typed.textContent = "";

    typed.classList.add("wm17-typing");

    animation = setInterval(() => {
      if (tour.hidden) {
        finishTyping();
        return;
      }

      typed.textContent += characters[index] || "";

      index++;

      if (index >= characters.length) {
        finishTyping();
      }
    }, 65);
  }

  // =========================
  // 強調正在介紹的功能
  // =========================

  const targets = {
    "認識新朋友": "#home .tile:nth-child(1)",
    "我的聊天": "#home .tile:nth-child(2)",
    "興趣社團": "#home .tile:nth-child(3)",
    "相約活動": "#home .tile:nth-child(4)",
    "生活分享": "#home .tile:nth-child(5)",
    "我的資料": "#home .tile:nth-child(6)"
  };

  function clearFocus() {
    document.querySelectorAll(".wm17-active-tile")
      .forEach(tile => {
        tile.classList.remove("wm17-active-tile");
      });
  }

  function focusFeature() {
    clearFocus();

    if (tour.hidden) return;

    const selector =
      targets[title.textContent.trim()];

    if (!selector) return;

    const target = document.querySelector(selector);

    if (target) {
      target.classList.add("wm17-active-tile");
    }
  }

  function refresh() {
    if (tour.hidden) {
      clearFocus();
      finishTyping();
      return;
    }

    typeText();
    focusFeature();
  }

  const observer = new MutationObserver(refresh);

  observer.observe(content, {
    childList: true,
    characterData: true,
    subtree: true
  });

  observer.observe(tour, {
    attributes: true,
    attributeFilter: ["hidden"]
  });

  // 點一下文字可立即顯示完整解說

  typed.addEventListener("click", event => {
    event.stopPropagation();
    finishTyping();
  });

  reduceMotion.addEventListener?.(
    "change",
    () => {
      if (reduceMotion.matches) finishTyping();
    }
  );

  refresh();

  console.log(
    "暖伴 1.7 魔法雲朵教學已載入"
  );

})();

/* 暖伴 1.7.1｜天空雲朵動態教學 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const tour = $("warm-tour");
  const card = $("warm-tour-card");
  const title = $("warm-tour-title");
  const original = $("warm-tour-text");

  if (!tour || !card || !title || !original) return;

  const style = document.createElement("style");

  style.textContent = `
    /* 真正半透明的雲朵 */

    #warm-tour-card {
      background: transparent !important;

      border: none !important;

      border-radius: 0 !important;

      box-shadow: none !important;

      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;

      isolation: isolate;

      width: min(270px, calc(100% - 28px))
        !important;

      max-width: 270px !important;

      padding: 24px 22px !important;
    }

    #wm171-cloud {
      position: absolute;

      inset: -8px -10px;

      width: calc(100% + 20px);
      height: calc(100% + 16px);

      z-index: -1;

      pointer-events: none;

      overflow: visible;
    }

    #warm-tour-card::before,
    #warm-tour-card::after {
      display: none !important;
      content: none !important;
    }

    /* 暖暖熊 */

    #warm-tour-bear {
      font-size: 46px !important;

      animation:
        wm171-bear 2.8s ease-in-out infinite
        !important;
    }

    @keyframes wm171-bear {
      0%, 100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-5px);
      }
    }

    /* 深藍色醒目標題 */

    #warm-tour-title {
      font-size: 22px !important;

      color: #153e70 !important;

      font-weight: 900 !important;

      text-shadow:
        0 1px 3px white,
        0 0 5px white;

      margin: 4px 0 10px !important;
    }

    #wm17-typed-text {
      display: none !important;
    }

    /* 真正逐字出現的文字 */

    #wm171-typing {
      font-size: 18px;

      font-weight: 700;

      line-height: 1.65;

      color: #163a62;

      text-shadow:
        0 0 4px #ffffff,
        0 1px 2px #ffffff;

      margin: 8px 0;

      white-space: pre-wrap;

      overflow-wrap: anywhere;
    }

    .wm171-cursor::after {
      content: "│";

      color: #175caa;

      animation:
        wm171-blink 1.4s ease-in-out infinite;
    }

    @keyframes wm171-blink {
      0%, 100% {
        opacity: 1;
      }

      50% {
        opacity: .25;
      }
    }

    #warm-tour-next {
      background: rgba(48, 100, 153, .9)
        !important;

      color: white !important;

      border-radius: 30px !important;
    }

    #warm-tour-voice {
      color: #174774 !important;

      font-weight: 800 !important;

      text-shadow: 0 0 4px white;
    }

    /* 停用舊版整張卡片動畫 */

    .wm17-active-tile {
      animation: none !important;
    }

    /* 功能名稱獨立放大 */

    .wm171-feature-label {
      display: inline-block;

      transform-origin: center;

      transition:
        color .3s,
        transform .3s;
    }

    .wm171-focus .wm171-feature-label {
      color: #a02c50 !important;

      font-weight: 900 !important;

      animation:
        wm171-pop 2.4s ease-in-out infinite
        !important;
    }

    @keyframes wm171-pop {
      0%, 100% {
        transform: scale(1.12);

        text-shadow:
          0 1px 2px white,
          0 0 8px #fff2b5;
      }

      50% {
        transform:
          translateY(-3px) scale(1.28);

        text-shadow:
          0 0 5px white,
          0 0 14px #ffcb63,
          0 0 22px #ffe39b;
      }
    }

    .wm171-focus > span:first-child {
      animation:
        wm171-icon 2.4s ease-in-out infinite
        !important;
    }

    @keyframes wm171-icon {
      0%, 100% {
        transform: scale(1);
      }

      50% {
        transform:
          translateY(-4px) scale(1.15);
      }
    }

    /* 金色星光保留 */

    #warm-tour-spotlight {
      border-color: #e9b746 !important;

      animation:
        wm171-gold 2.6s ease-in-out infinite
        !important;
    }

    @keyframes wm171-gold {
      0%, 100% {
        box-shadow:
          0 0 0 3px #ffe5a4,
          0 0 10px #ffd478;
      }

      50% {
        box-shadow:
          0 0 0 5px #ffe7aa,
          0 0 20px #f4c45f,
          0 0 30px #ffe5a477;
      }
    }

    /* 尊重裝置減少動態設定 */

    @media (prefers-reduced-motion: reduce) {
      #warm-tour-bear,
      #warm-tour-spotlight,
      .wm171-focus .wm171-feature-label,
      .wm171-focus > span:first-child,
      .wm171-cursor::after {
        animation: none !important;
      }

      .wm171-focus .wm171-feature-label {
        transform: scale(1.15);
      }
    }
  `;

  document.head.appendChild(style);

  /* =====================
     繪製真正的雲朵輪廓
     ===================== */

  const cloud = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );

  cloud.id = "wm171-cloud";

  cloud.setAttribute(
    "viewBox", "0 0 320 300"
  );

  cloud.setAttribute(
    "preserveAspectRatio", "none"
  );

  cloud.setAttribute("aria-hidden", "true");

  cloud.innerHTML = `
    <path
      d="
        M 52 18
        Q 80 -2 110 15
        Q 160 -8 200 15
        Q 255 -1 278 28
        Q 320 42 306 80
        Q 330 120 308 150
        Q 328 190 306 220
        Q 320 265 278 278
        Q 250 310 208 284
        Q 160 308 120 284
        Q 80 310 48 278
        Q 0 275 15 230
        Q -8 195 12 160
        Q -8 120 12 90
        Q -3 42 52 18
        Z
      "
      fill="#b8dcff"
      fill-opacity="0.48"
      stroke="#83b5df"
      stroke-width="1.8"
      stroke-opacity="0.85"
    />
  `;

  card.prepend(cloud);

  /* =====================
     準備功能文字
     ===================== */

  const tiles = Array.from(
    document.querySelectorAll("#home .tile")
  );

  const featureNames = [
    "認識新朋友",
    "我的聊天",
    "興趣社團",
    "相約活動",
    "生活分享",
    "我的資料"
  ];

  tiles.forEach((tile, index) => {
    const textNodes = Array.from(
      tile.childNodes
    ).filter(node =>
      node.nodeType === Node.TEXT_NODE &&
      node.textContent.trim()
    );

    textNodes.forEach(node => {
      const label = document.createElement("span");

      label.className = "wm171-feature-label";

      label.textContent =
        node.textContent.trim();

      node.replaceWith(label);
    });

    tile.dataset.wm171Feature =
      featureNames[index] || "";
  });

  function focusFeature() {
    tiles.forEach(tile => {
      tile.classList.toggle(
        "wm171-focus",

        !tour.hidden &&
        tile.dataset.wm171Feature ===
          title.textContent.trim()
      );
    });
  }

  /* =====================
     逐字打字效果
     ===================== */

  const typed = document.createElement("p");

  typed.id = "wm171-typing";
  typed.setAttribute("aria-hidden", "true");

  original.after(typed);

  let timer = null;
  let fullText = "";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function finishTyping() {
    clearTimeout(timer);

    timer = null;

    typed.textContent = fullText;

    typed.classList.remove("wm171-cursor");
  }

  function startTyping() {
    clearTimeout(timer);

    fullText = original.textContent.trim();

    typed.style.minHeight = "";

    typed.textContent = fullText;

    typed.style.minHeight =
      typed.offsetHeight + "px";

    if (tour.hidden || reduceMotion.matches) {
      finishTyping();
      return;
    }

    const chars = Array.from(fullText);

    let index = 0;

    typed.textContent = "";

    typed.classList.add("wm171-cursor");

    function nextLetter() {
      if (tour.hidden) {
        finishTyping();
        return;
      }

      typed.textContent += chars[index] || "";

      index++;

      if (index < chars.length) {
        timer = setTimeout(nextLetter, 115);
      } else {
        finishTyping();
      }
    }

    timer = setTimeout(nextLetter, 250);
  }

  function refresh() {
    focusFeature();

    if (tour.hidden) {
      finishTyping();
      return;
    }

    startTyping();
  }

  const observer = new MutationObserver(refresh);

  observer.observe(original, {
    childList: true,
    subtree: true,
    characterData: true
  });

  observer.observe(tour, {
    attributes: true,
    attributeFilter: ["hidden"]
  });

  typed.addEventListener("click", event => {
    event.stopPropagation();

    finishTyping();
  });

  reduceMotion.addEventListener?.(
    "change",
    refresh
  );

  refresh();

  console.log(
    "暖伴 1.7.1 天空雲朵動態教學已載入"
  );

})();
