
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
