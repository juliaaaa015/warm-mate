
/* 暖伴 1.8｜暖暖沉浸式導覽 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const KEY = "warm-tour-v18";

  const style = document.createElement("style");

  style.textContent = `
    #wm18-tour {
      position: fixed;
      inset: 0;
      z-index: 100000;
      background: transparent;
      pointer-events: auto;
    }

    #wm18-tour[hidden] {
      display: none !important;
    }

    /* 咖啡色打底的淺藍雲朵 */

    #wm18-cloud {
      position: absolute;

      width: min(270px, calc(100% - 40px));

      padding: 24px 20px;

      color: #fffaf0;

      text-align: center;

      isolation: isolate;

      box-sizing: border-box;
    }

    #wm18-cloud-bg {
      position: absolute;

      inset: -8px -10px;

      width: calc(100% + 20px);
      height: calc(100% + 16px);

      z-index: -1;

      overflow: visible;

      pointer-events: none;

      filter: drop-shadow(
        0 5px 10px #50352d30
      );
    }

    #wm18-bear {
      font-size: 46px;

      line-height: 1.2;

      margin-bottom: 8px;

      animation:
        wm18-float 2.8s ease-in-out infinite;
    }

    @keyframes wm18-float {
      0%, 100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-5px);
      }
    }

    #wm18-title {
      color: #fff0b5;

      font-size: 22px;

      font-weight: 900;

      margin: 6px 0 10px;

      text-shadow: 0 2px 4px #50352d;
    }

    #wm18-text {
      color: #fffdf5;

      font-size: 19px;

      font-weight: bold;

      line-height: 1.6;

      margin: 8px 0;

      overflow-wrap: anywhere;

      text-shadow: 0 1px 3px #50352d;
    }

    #wm18-text.typing::after {
      content: "│";

      color: #ffdf99;

      animation:
        wm18-cursor 1.4s infinite;
    }

    @keyframes wm18-cursor {
      0%, 100% {
        opacity: 1;
      }

      50% {
        opacity: .25;
      }
    }

    #wm18-next {
      width: 100%;

      background: #d0e8fa;

      color: #244e75;

      font-weight: bold;

      border-radius: 26px;

      min-height: 46px;
    }

    #wm18-voice {
      background: transparent;

      color: #fff5dc;

      font-size: 15px;

      min-height: 44px;

      padding: 5px 10px;
    }

    #wm18-skip {
      position: absolute;

      top: calc(
        12px + env(safe-area-inset-top)
      );

      right: 14px;

      z-index: 10;

      background: #fff8ed;

      color: #805b4c;

      border: 1px solid #e2c8b4;

      border-radius: 24px;

      font-size: 16px;
    }

    #wm18-spotlight {
      position: absolute;

      border: 3px solid #f4c75f;

      border-radius: 22px;

      pointer-events: none;

      animation:
        wm18-glow 2.6s ease-in-out infinite;
    }

    #wm18-spotlight[hidden] {
      display: none !important;
    }

    @keyframes wm18-glow {
      0%, 100% {
        box-shadow:
          0 0 0 3px #ffe6a8,
          0 0 10px #edbd55;
      }

      50% {
        box-shadow:
          0 0 0 5px #fff0c1,
          0 0 20px #f4c75f,
          0 0 32px #ffdd8877;
      }
    }

    .wm18-star {
      position: absolute;

      font-size: 26px;

      line-height: 1;

      color: #dba437;

      text-shadow: 0 0 8px #ffe8a0;

      animation:
        wm18-shine 2.8s ease-in-out infinite;
    }

    .wm18-star:nth-child(1) {
      top: -13px;
      left: -12px;
    }

    .wm18-star:nth-child(2) {
      top: -13px;
      right: -12px;
      animation-delay: .7s;
    }

    .wm18-star:nth-child(3) {
      bottom: -13px;
      left: -12px;
      animation-delay: 1.4s;
    }

    .wm18-star:nth-child(4) {
      bottom: -13px;
      right: -12px;
      animation-delay: 2.1s;
    }

    @keyframes wm18-shine {
      0%, 100% {
        opacity: .6;
        transform: scale(.85);
      }

      50% {
        opacity: 1;
        transform: scale(1.15);
      }
    }

    /* 首頁功能文字恢復原本大小 */

    #home .tile .wm18-label {
      display: block;

      font-size: inherit;

      margin: 0;

      line-height: 1.4;
    }

    /* 只有介紹中的文字放大 */

    .wm18-focused .wm18-label {
      color: #a33d55;

      font-weight: 900;

      animation:
        wm18-label-pop 2.6s ease-in-out infinite;
    }

    @keyframes wm18-label-pop {
      0%, 100% {
        transform: scale(1.03);

        text-shadow: 0 0 4px white;
      }

      50% {
        transform: scale(1.12);

        text-shadow:
          0 0 5px white,
          0 0 13px #ffd779;
      }
    }

    @media (max-height: 480px) {
      #wm18-cloud {
        padding: 12px 18px;
      }

      #wm18-bear {
        font-size: 32px;
      }

      #wm18-text {
        font-size: 16px;
      }

      #wm18-title {
        font-size: 18px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #wm18-bear,
      #wm18-spotlight,
      #wm18-text::after,
      .wm18-star,
      .wm18-focused .wm18-label {
        animation: none !important;
      }

      .wm18-focused .wm18-label {
        transform: scale(1.08);
      }
    }
  `;

  document.head.appendChild(style);

  /* =========================
     建立新版教學介面
     ========================= */

  const tour = document.createElement("div");

  tour.id = "wm18-tour";
  tour.hidden = true;

  tour.setAttribute("role", "dialog");
  tour.setAttribute("aria-modal", "true");
  tour.setAttribute(
    "aria-labelledby", "wm18-title"
  );

  tour.innerHTML = `
    <div id="wm18-spotlight" hidden>
      <span class="wm18-star">✦</span>
      <span class="wm18-star">✦</span>
      <span class="wm18-star">✦</span>
      <span class="wm18-star">✦</span>
    </div>

    <button id="wm18-skip">
      跳過教學
    </button>

    <div id="wm18-cloud">

      <svg id="wm18-cloud-bg"
        viewBox="0 0 320 300"
        preserveAspectRatio="none"
        aria-hidden="true">

        <defs>
          <path id="wm18-shape"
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
          />
        </defs>

        <!-- 咖啡色打底 -->

        <use href="#wm18-shape"
          fill="#594238"
          fill-opacity=".97"
        />

        <!-- 半透明淺藍色雲朵 -->

        <use href="#wm18-shape"
          fill="#b9ddff"
          fill-opacity=".19"
          stroke="#acd4f3"
          stroke-width="2.5"
        />

      </svg>

      <div id="wm18-bear">🐻</div>

      <h2 id="wm18-title"></h2>

      <p id="wm18-text"></p>

      <button id="wm18-voice">
        🔊 再聽一次
      </button>

      <button id="wm18-next">
        下一步 ›
      </button>

    </div>
  `;

  document.body.appendChild(tour);

  const cloud = $("wm18-cloud");
  const spotlight = $("wm18-spotlight");
  const text = $("wm18-text");

  /* =========================
     整理首頁功能名稱
     ========================= */

  document.querySelectorAll("#home .tile")
    .forEach(tile => {
      Array.from(tile.childNodes)
        .filter(node =>
          node.nodeType === Node.TEXT_NODE &&
          node.textContent.trim()
        )
        .forEach(node => {
          const label =
            document.createElement("span");

          label.className = "wm18-label";

          label.textContent =
            node.textContent.trim();

          node.replaceWith(label);
        });
    });

  /* =========================
     完整沉浸式教學內容
     ========================= */

  const steps = [
    {
      page: "home",
      title: "歡迎來到暖伴！",
      text: "您好呀！我是暖暖。接下來陪您一起認識每個功能。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(1)",
      title: "認識新朋友",
      text: "點選這裡，可以認識有共同興趣的新朋友。"
    },

    {
      page: "friends",
      target: "#friendSearch",
      title: "搜尋朋友",
      text: "輸入喜歡的興趣或地區，就可以尋找適合的朋友。"
    },

    {
      page: "friends",
      target: "#friendList button",
      title: "新增好友",
      text: "找到喜歡的朋友後，按下加好友，就能送出展示邀請。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(2)",
      title: "我的聊天",
      text: "在這裡可以和暖伴的朋友聊天。"
    },

    {
      page: "chat",
      target: "#wm-friend-list",
      title: "選擇聊天好友",
      text: "每位好友都有自己的聊天室，聊天紀錄會分開保存。"
    },

    {
      page: "chat",
      room: true,
      target: "#messageInput",
      title: "輸入聊天訊息",
      text: "在這裡打出您想和朋友說的話。"
    },

    {
      page: "chat",
      room: true,
      target: "#chat .chat-input button[type=submit], #chat .chat-input .primary",
      title: "傳送訊息",
      text: "確認文字內容後，按下傳送，就完成了。"
    },

    {
      page: "chat",
      room: true,
      target: "#chat .quick-replies",
      title: "建議回覆",
      text: "不知道怎麼回覆時，可以選一句喜歡的話，再按傳送。"
    },

    {
      page: "chat",
      room: true,
      target: ".sticker-toggle",
      title: "可愛貼圖",
      text: "按下這裡，可以挑選喜歡的貼圖，預覽後再傳送。"
    },

    {
      page: "chat",
      room: true,
      target: "#wm-mic",
      title: "語音訊息",
      text: "點一下麥克風開始錄音，再點一下停止。可以先試聽，再決定是否傳送。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(3)",
      title: "興趣社團",
      text: "來看看有哪些有趣的社團吧！"
    },

    {
      page: "clubs",
      target: "#clubList .card:first-child",
      title: "加入社團",
      text: "選擇喜歡的社團，就可以加入並分享自己的興趣。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(4)",
      title: "相約活動",
      text: "想和朋友一起參加活動，可以從這裡進入。"
    },

    {
      page: "events",
      target: "#eventList .card:first-child",
      title: "查看活動",
      text: "這裡會顯示活動的時間和地點。喜歡的活動可以按我要參加。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(5)",
      title: "生活分享",
      text: "把每天開心的事情分享給朋友們。"
    },

    {
      page: "feed",
      target: "#postInput",
      title: "寫下生活點滴",
      text: "在這裡寫下今天發生的事情。"
    },

    {
      page: "feed",
      target: "#feed .primary",
      title: "發表貼文",
      text: "寫完之後按下發表貼文，就能完成分享。"
    },

    {
      page: "home",
      target: "#home .tile:nth-child(6)",
      title: "我的資料",
      text: "在這裡可以管理自己的個人介紹。"
    },

    {
      page: "profile",
      target: "#profile .profile .secondary",
      title: "編輯個人資料",
      text: "可以修改自己的暱稱，讓朋友更容易認識您。"
    },

    {
      page: "home",
      target: "#warm-helper",
      title: "暖暖小助手",
      text: "遇到不會使用的功能，隨時點我。我可以陪您再次學習。"
    },

    {
      page: "home",
      title: "太棒了！",
      text: "您已經認識暖伴的功能囉！現在就開始探索吧！"
    }
  ];

  let index = 0;
  let active = false;
  let timer = null;
  let frame = 0;
  let fullText = "";
  let target = null;
  let previousFocus = null;
  let stepToken = 0;

  const reduceMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function stopVoice() {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }
  }

  function speak() {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) return;

    stopVoice();

    const step = steps[index];

    const voice =
      new SpeechSynthesisUtterance(
        step.title + "。" + step.text
      );

    voice.lang = "zh-TW";
    voice.rate = .85;

    speechSynthesis.speak(voice);
  }

  function finishTyping() {
    clearTimeout(timer);

    timer = null;

    text.textContent = fullText;

    text.classList.remove("typing");
  }

  function typeText(value) {
    clearTimeout(timer);

    fullText = value;

    text.style.minHeight = "";

    text.textContent = value;

    text.style.minHeight =
      text.offsetHeight + "px";

    if (reduceMotion.matches) {
      finishTyping();
      return;
    }

    const chars = Array.from(value);

    let i = 0;

    text.textContent = "";

    text.classList.add("typing");

    function write() {
      if (!active) return;

      text.textContent += chars[i++] || "";

      if (i < chars.length) {
        timer = setTimeout(write, 105);
      } else {
        finishTyping();
      }
    }

    timer = setTimeout(write, 180);
  }

  function clearFocus() {
    document.querySelectorAll(".wm18-focused")
      .forEach(el =>
        el.classList.remove("wm18-focused")
      );

    spotlight.hidden = true;
    target = null;
  }

  /* =========================
     雲朵自動避開教學功能
     ========================= */

  function position() {
    if (!active) return;

    const w = tour.clientWidth;
    const h = tour.clientHeight;

    const cw = cloud.offsetWidth;
    const ch = cloud.offsetHeight;

    const margin = 20;
    const gap = 32;

    const clamp = (x, y) => ({
      x: Math.max(
        margin,
        Math.min(x, w - cw - margin)
      ),

      y: Math.max(
        65,
        Math.min(y, h - ch - margin)
      )
    });

    let best = clamp(
      (w - cw) / 2,
      (h - ch) / 2
    );

    spotlight.hidden = true;

    if (target) {
      const r = target.getBoundingClientRect();

      if (
        r.width &&
        r.height &&
        r.bottom > 0 &&
        r.top < h
      ) {
        spotlight.hidden = false;

        const left = Math.max(7, r.left - 6);
        const top = Math.max(7, r.top - 6);

        const right =
          Math.min(w - 7, r.right + 6);

        const bottom =
          Math.min(h - 7, r.bottom + 6);

        Object.assign(spotlight.style, {
          left: left + "px",
          top: top + "px",
          width: (right - left) + "px",
          height: (bottom - top) + "px"
        });

        const choices = [
          clamp(r.right + gap, r.top),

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
            Math.min(p.x + cw + 10, r.right) -
            Math.max(p.x - 10, r.left)
          );

          const oh = Math.max(
            0,
            Math.min(p.y + ch + 8, r.bottom) -
            Math.max(p.y - 8, r.top)
          );

          return ow * oh * 1000 +
            Math.hypot(
              p.x + cw / 2 -
                (r.left + r.width / 2),

              p.y + ch / 2 -
                (r.top + r.height / 2)
            );
        }

        choices.sort(
          (a, b) => score(a) - score(b)
        );

        best = choices[0];
      }
    }

    cloud.style.left = best.x + "px";
    cloud.style.top = best.y + "px";
  }

  function schedulePosition() {
    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(position);
  }

  /* =========================
     自動進入相關功能頁面
     ========================= */

  function navigate(step) {
    const currentPage =
      document.querySelector(".page.active")?.id;

    const roomBack = $("wm-room-back");

    const inRoom =
      roomBack &&
      !roomBack.closest(".card")?.hidden;

    if (
      currentPage !== step.page ||
      (step.page === "chat" &&
        !step.room && inRoom)
    ) {
      showPage(step.page);
    }

    if (step.room) {
      const list = $("wm-friend-list");

      if (list && !list.hidden) {
        list.querySelector(".wm-friend")?.click();
      }
    }
  }

  function render() {
    if (!active) return;

    const token = ++stepToken;
    const step = steps[index];

    stopVoice();
    clearFocus();

    navigate(step);

    $("wm18-title").textContent =
      step.title;

    $("wm18-next").textContent =
      index === steps.length - 1
        ? "開始使用暖伴 ♡"
        : "下一步 ›";

    typeText(step.text);
    speak();

    function findTarget(attempt = 0) {
      if (!active || token !== stepToken) {
        return;
      }

      if (step.room && !$("wm-room-back")?.offsetHeight) {
        const list = $("wm-friend-list");

        if (list && !list.hidden) {
          list.querySelector(".wm-friend")?.click();
        }
      }

      target = step.target
        ? document.querySelector(step.target)
        : null;

      if (
        step.target &&
        (!target || !target.getClientRects().length) &&
        attempt < 10
      ) {
        setTimeout(
          () => findTarget(attempt + 1),
          150
        );

        return;
      }

      if (target) {
        target.classList.add("wm18-focused");

        target.scrollIntoView({
          behavior: "instant",
          block: "center"
        });
      }

      schedulePosition();
    }

    findTarget();
    schedulePosition();
  }

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  }

  function start() {
    if (active) return;

    const oldDialog = $("warm-guide-dialog");

    if (oldDialog?.open) {
      oldDialog.close();
    }

    previousFocus = document.activeElement;

    showPage("home");

    active = true;
    index = 0;

    tour.hidden = false;

    $("app").inert = true;

    if ($("warm-helper")) {
      $("warm-helper").inert = true;
    }

    render();

    $("wm18-next").focus({
      preventScroll: true
    });
  }

  function finish() {
    active = false;
    stepToken++;

    clearTimeout(timer);
    cancelAnimationFrame(frame);

    stopVoice();
    clearFocus();

    tour.hidden = true;

    $("app").inert = false;

    if ($("warm-helper")) {
      $("warm-helper").inert = false;
    }

    save(KEY, "1");
    save("warm-tour-v14", "1");
    save("warm-guide-seen", "1");

    showPage("home");

    if (previousFocus?.offsetParent) {
      previousFocus.focus();
    }
  }

  $("wm18-next").onclick = () => {
    if (index >= steps.length - 1) {
      finish();
      return;
    }

    index++;
    render();
  };

  $("wm18-skip").onclick = finish;
  $("wm18-voice").onclick = speak;

  text.onclick = finishTyping;

  tour.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      finish();
    }

    if (event.key === "Tab") {
      const buttons = Array.from(
        tour.querySelectorAll("button")
      );

      const first = buttons[0];
      const last = buttons[buttons.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener(
    "resize", schedulePosition
  );

  window.addEventListener(
    "scroll", schedulePosition,
    { passive: true }
  );

  /* =========================
     取代舊版新手引導入口
     ========================= */

  document.addEventListener(
    "click",
    event => {
      const button =
        event.target.closest("button");

      if (
        button &&
        button.textContent.includes(
          "重新觀看新手引導"
        )
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();

        start();
      }
    },
    true
  );

  const oldEnter = enterApp;

  enterApp = function() {
    save("warm-tour-v14", "1");
    save("warm-guide-seen", "1");

    oldEnter();

    const oldTour = $("warm-tour");

    if (oldTour && !oldTour.hidden) {
      $("warm-tour-skip")?.click();
    }

    if (!read(KEY)) {
      start();
    }
  };

  console.log(
    "暖伴 1.8 沉浸式導覽已載入"
  );

})();

/* 暖伴 1.8.1｜柔和奶茶雲朵 */
(() => {
  const layers = document.querySelectorAll(
    "#wm18-cloud-bg use"
  );

  if (layers.length >= 2) {
    // 淺奶茶咖啡色打底
    layers[0].setAttribute("fill", "#E6CDB9");
    layers[0].setAttribute("fill-opacity", "0.65");

    // 半透明天空藍
    layers[1].setAttribute("fill", "#C3E5FF");
    layers[1].setAttribute("fill-opacity", "0.45");
    layers[1].setAttribute("stroke", "#8EBFE6");
  }

  const style = document.createElement("style");

  style.textContent = `
    #wm18-title {
      color: #194D80 !important;
      text-shadow: 0 0 5px #ffffff !important;
    }

    #wm18-text {
      color: #233F5C !important;
      text-shadow:
        0 0 4px white,
        0 0 8px white !important;
    }

    #wm18-voice {
      color: #285581 !important;
      text-shadow: 0 0 4px white;
    }

    #wm18-next {
      background: #5689B5 !important;
      color: white !important;
    }
  `;

  document.head.appendChild(style);
})();
/* 暖伴 1.8.2｜更輕的藍色雲朵 */
(() => {
  const layers = document.querySelectorAll(
    "#wm18-cloud-bg use"
  );

  if (layers.length >= 2) {
    // 底層：淺霧藍
    layers[0].setAttribute("fill", "#AFCFE8");
    layers[0].setAttribute("fill-opacity", "0.32");

    // 上層：更淡的天空藍
    layers[1].setAttribute("fill", "#DDF1FF");
    layers[1].setAttribute("fill-opacity", "0.22");
    layers[1].setAttribute("stroke", "#8EBFE6");
    layers[1].setAttribute("stroke-width", "2.2");
  }

  const style = document.createElement("style");

  style.textContent = `
    #wm18-title {
      color: #1F4F7A !important;
      text-shadow: 0 0 4px #ffffff !important;
    }

    #wm18-text {
      color: #234765 !important;
      text-shadow:
        0 0 3px #ffffff,
        0 0 6px #ffffff !important;
    }

    #wm18-voice {
      color: #2B628E !important;
      text-shadow: 0 0 4px #ffffff;
    }

    #wm18-next {
      background: #5F93BF !important;
      color: white !important;
    }
  `;

  document.head.appendChild(style);
})();

/* 暖伴 1.8.3｜棉花糖藍雲朵 B+C */
(() => {
  const layers = document.querySelectorAll(
    "#wm18-cloud-bg use"
  );

  if (layers.length >= 2) {
    layers[0].setAttribute("fill", "#B7DFFF");
    layers[0].setAttribute("fill-opacity", "0.35");

    layers[1].setAttribute("fill", "#E6F5FF");
    layers[1].setAttribute("fill-opacity", "0.20");
    layers[1].setAttribute("stroke", "#B5DFFF");
    layers[1].setAttribute("stroke-width", "2");
  }

  const style = document.createElement("style");

  style.textContent = `
    #wm18-cloud-bg {
      filter:
        drop-shadow(0 0 5px #ffffff)
        drop-shadow(0 0 10px #ffffffaa)
        drop-shadow(0 4px 10px #91c7ed44)
        !important;
    }

    #wm18-title {
      color: #194D80 !important;
      font-weight: 900 !important;

      background: rgba(255,255,255,.88);
      border-radius: 24px;
      padding: 8px 10px;

      text-shadow: none !important;
    }

    #wm18-text {
      color: #234765 !important;
      font-weight: 700 !important;

      background: rgba(255,255,255,.90);
      border-radius: 22px;

      padding: 12px;

      text-shadow: none !important;
    }

    #wm18-bear {
      filter:
        drop-shadow(0 0 6px #ffffff);
    }

    #wm18-voice {
      color: #245985 !important;

      background: rgba(255,255,255,.86);

      border-radius: 20px;
      margin: 6px 0;
    }

    #wm18-next {
      background: #568DBB !important;
      color: white !important;

      border: 1px solid #ffffffaa;

      box-shadow:
        0 0 8px #ffffff88;
    }
  `;

  document.head.appendChild(style);
})();

/* 暖伴 1.8.4｜霧面暖暖熊 */
(() => {
  "use strict";

  const cloud = document.getElementById(
    "wm18-cloud-bg"
  );

  if (!cloud) return;

  cloud.style.display = "none";

  const style = document.createElement("style");

  style.textContent = `
    #wm18-cloud {
      background: transparent !important;
      isolation: isolate;

      padding: 24px 24px !important;

      width: min(280px, calc(100% - 40px));
    }

    /* 霧面熊熊頭輪廓 */

    #wm18-cloud::before {
      content: "";

      position: absolute;
      inset: -18px -12px -8px;

      z-index: -1;

      background: rgba(226, 196, 170, .68);

      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);

      clip-path: url(#wm184-bear-shape);

      pointer-events: none;
    }

    /* 暖暖熊頭 */

    #wm18-bear {
      font-size: 48px !important;

      filter: none !important;

      margin-top: 4px;
    }

    /* 文字保持最清楚 */

    #wm18-title {
      background: transparent !important;

      color: #69412F !important;

      font-size: 22px !important;

      font-weight: 900 !important;

      text-shadow: none !important;

      padding: 4px 0 !important;
    }

    #wm18-text {
      background: transparent !important;

      color: #51382D !important;

      font-size: 18px !important;

      font-weight: 700 !important;

      line-height: 1.65 !important;

      text-shadow: none !important;

      padding: 4px 0 !important;
    }

    #wm18-voice {
      background: transparent !important;

      color: #795440 !important;

      font-weight: bold;

      text-shadow: none !important;
    }

    #wm18-next {
      background: rgba(137, 94, 70, .92)
        !important;

      color: #fffaf2 !important;

      border: none !important;

      box-shadow: none !important;

      border-radius: 30px !important;
    }

    @media (max-height: 480px) {
      #wm18-cloud {
        padding: 12px 22px !important;
      }

      #wm18-bear {
        font-size: 32px !important;
      }
    }
  `;

  document.head.appendChild(style);

  /* 熊熊頭：圓耳朵＋圓臉 */

  const svg = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
  );

  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");

  svg.style.position = "absolute";

  svg.innerHTML = `
    <defs>
      <clipPath id="wm184-bear-shape"
        clipPathUnits="objectBoundingBox">

        <circle cx=".18" cy=".17" r=".16"/>
        <circle cx=".82" cy=".17" r=".16"/>

        <path d="
          M .50 .05
          C .83 .05 1 .28 1 .55
          C 1 .85 .81 1 .50 1
          C .19 1 0 .85 0 .55
          C 0 .28 .17 .05 .50 .05
          Z
        "/>

      </clipPath>
    </defs>
  `;

  document.body.appendChild(svg);

  console.log("暖伴 1.8.4 霧面暖暖熊已載入");
})();

/* 暖伴 1.8.5｜暖暖熊專屬教學 */
(() => {
  "use strict";

  const bear = document.getElementById("wm18-bear");
  const bg = document.getElementById("wm18-cloud-bg");
  const shape = document.getElementById("wm18-shape");

  if (!bear || !bg || !shape) return;

  // 統一暖暖小助手造型
  bear.textContent = "🧸";

  // 熊熊圓耳朵與圓臉輪廓
  shape.setAttribute("d", `
    M 62 78
    C 12 75 5 13 53 7
    C 87 -2 108 21 112 39

    Q 160 24 208 39

    C 212 21 233 -2 267 7
    C 315 13 308 75 258 78

    C 302 112 318 160 308 208
    C 298 270 240 294 160 294
    C 80 294 22 270 12 208
    C 2 160 18 112 62 78
    Z
  `);

  // 保留現在的漂亮淺藍色
  const layers = bg.querySelectorAll("use");

  if (layers.length >= 2) {
    layers[0].setAttribute("fill", "#B7DFFF");
    layers[0].setAttribute("fill-opacity", "0.35");

    layers[1].setAttribute("fill", "#E6F5FF");
    layers[1].setAttribute("fill-opacity", "0.20");
    layers[1].setAttribute("stroke", "#B5DFFF");
    layers[1].setAttribute("stroke-width", "2");
  }

  bg.style.setProperty("display", "block", "important");

  const style = document.createElement("style");

  style.textContent = `
    #wm18-cloud {
      padding: 48px 25px 30px !important;
      width: min(290px, calc(100% - 40px))
        !important;

      background: transparent !important;
    }

    #wm18-cloud::before {
      content: none !important;
      display: none !important;
    }

    #wm18-cloud-bg {
      filter:
        drop-shadow(0 0 5px white)
        drop-shadow(0 0 12px #ffffffaa)
        drop-shadow(0 4px 10px #91c7ed44)
        !important;
    }

    #wm18-bear {
      font-size: 49px !important;

      filter:
        drop-shadow(0 0 6px white)
        !important;
    }

    #wm18-title {
      background: rgba(255,255,255,.88)
        !important;

      color: #194D80 !important;

      border-radius: 30px;

      padding: 8px 10px !important;

      text-shadow: none !important;
    }

    #wm18-text {
      background: rgba(255,255,255,.90)
        !important;

      color: #234765 !important;

      border-radius: 24px;

      padding: 12px !important;

      text-shadow: none !important;
    }

    #wm18-voice {
      background: rgba(255,255,255,.86)
        !important;

      color: #245985 !important;

      border-radius: 24px;
    }

    #wm18-next {
      background: #568DBB !important;
      color: white !important;

      border-radius: 30px !important;
    }

    @media (max-height: 480px) {
      #wm18-cloud {
        padding: 24px 20px 18px !important;
      }

      #wm18-bear {
        font-size: 32px !important;
      }
    }
  `;

  document.head.appendChild(style);

  console.log("暖伴 1.8.5 暖暖熊教學已載入");
})();

/* 2.2.3: compact introductory bear, including inner text panels */
(() => {
  const style=document.createElement("style");
  style.textContent=`
    #wm18-cloud {width:min(205px,calc(100% - 32px)) !important;padding:22px 12px 12px !important;}
    #wm18-cloud-bg {inset:-4px -5px;width:calc(100% + 10px);height:calc(100% + 8px);}
    #wm18-bear {font-size:28px !important;line-height:1.1;margin:0 0 3px !important;}
    #wm18-title {font-size:15px !important;line-height:1.3;margin:3px auto !important;padding:4px 7px !important;border-radius:12px;width:fit-content;max-width:100%;box-sizing:border-box;}
    #wm18-text {font-size:14px !important;line-height:1.4 !important;margin:4px auto !important;padding:5px 7px !important;border-radius:12px;width:fit-content;max-width:100%;box-sizing:border-box;}
    #wm18-voice {font-size:12px !important;min-height:44px;padding:3px 7px !important;margin:0 !important;}
    #wm18-next {font-size:14px !important;min-height:44px;padding:4px 8px !important;margin:2px 0 0 !important;}
    @media(max-width:420px){#wm18-cloud{width:min(185px,calc(100% - 30px)) !important;padding:19px 10px 10px !important;}}
  `;
  document.head.appendChild(style);
  const cloud=document.getElementById("wm18-cloud");
  if(cloud && typeof ResizeObserver==="function"){
    const observer=new ResizeObserver(()=>window.dispatchEvent(new Event("resize")));
    observer.observe(cloud);
  }
})();
