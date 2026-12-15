
(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const read = key => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const save = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {}
  };

  const style = document.createElement("style");

  style.textContent = `
    #warm-helper {
      position: fixed;
      right: 14px;
      bottom: calc(90px + env(safe-area-inset-bottom));
      z-index: 35;
      background: #fff1e2;
      border: 2px solid #e5b9b0;
      border-radius: 28px;
      color: #85454d;
      box-shadow: 0 5px 20px #533b3625;
      padding: 10px 16px;
      font-weight: bold;
    }

    #warm-helper span {
      font-size: 32px;
      vertical-align: middle;
    }

    #warm-helper[hidden] {
      display: none;
    }

    #warm-guide-card {
      background: #fffaf4;
      border: 1px solid #ecd2c6;
      border-radius: 24px;
      padding: 20px;
      margin: 18px 0;
    }

    #warm-guide-dialog {
      width: min(92vw, 560px);
      max-height: 85dvh;
      overflow: auto;
      background: #fff7ed;
      color: #533b36;
      border: 1px solid #e9c8bd;
      border-radius: 28px;
      padding: 22px;
      box-shadow: 0 15px 50px #533b3633;
    }

    #warm-guide-dialog::backdrop {
      background: #533b3677;
    }

    .wg-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .wg-header h2 {
      margin: 0;
      font-size: 25px;
    }

    .wg-bear {
      text-align: center;
      font-size: 85px;
      margin: 12px 0;
    }

    .wg-options {
      display: grid;
      gap: 10px;
      margin-top: 15px;
    }

    .wg-option {
      background: #f7dfda;
      color: #75434a;
      text-align: left;
      font-weight: bold;
      min-height: 56px;
      width: 100%;
      border: 1px solid #edd0c7;
    }

    .wg-step {
      background: #fffdf8;
      border: 1px solid #ead0c6;
      border-radius: 22px;
      padding: 20px;
      margin: 16px 0;
      line-height: 1.8;
    }

    .wg-picture {
      text-align: center;
      font-size: 65px;
      background: #f8e2d9;
      border-radius: 18px;
      padding: 20px;
      margin-bottom: 16px;
    }

    .wg-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
    }

    .wg-actions button {
      flex: 1 1 110px;
    }

    .wg-highlight {
      outline: 4px solid #b95060 !important;
      outline-offset: 5px;
      box-shadow: 0 0 0 8px #f5d5d299 !important;
    }

    body.wg-large {
      font-size: 23px;
    }

    body.wg-large h2 {
      font-size: 32px;
    }

    body.wg-large .muted,
    body.wg-large .notice,
    body.wg-large .tag,
    body.wg-large .reply-button,
    body.wg-large .sticker-label,
    body.wg-large .warm-picture-label {
      font-size: 20px;
    }

    body.wg-large .tile {
      font-size: 25px;
    }

    body.wg-large nav button {
      font-size: 17px;
    }
  `;

  document.head.appendChild(style);

  const lessons = [
    {
      icon: "🤝",
      title: "認識新朋友",
      page: "friends",
      steps: [
        [
          "🔍",
          "搜尋朋友",
          "輸入您喜歡的興趣或地區，尋找新朋友。",
          "#friendSearch"
        ],
        [
          "♡",
          "新增好友",
          "找到喜歡的朋友後，按下加好友。目前為展示邀請。",
          "#friendList button"
        ]
      ]
    },
    {
      icon: "💬",
      title: "聊天教學",
      page: "chat",
      steps: [
        [
          "💬",
          "進入聊天室",
          "從首頁選擇我的聊天，就能進入展示聊天室。",
          "#home .tile:nth-child(2)",
          "home"
        ],
        [
          "⌨️",
          "輸入訊息",
          "點選輸入訊息的欄位，打出想說的話。",
          "#messageInput"
        ],
        [
          "💌",
          "傳送訊息",
          "也可以選擇建議回覆詞，確認內容後按傳送。",
          "#chat .chat-input button"
        ]
      ]
    },
    {
      icon: "🌷",
      title: "傳送可愛貼圖",
      page: "chat",
      steps: [
        [
          "🌸",
          "打開貼圖",
          "在聊天室按下傳送可愛貼圖。",
          ".sticker-toggle"
        ],
        [
          "🩷",
          "選擇貼圖",
          "圖片版貼圖載入後，選擇喜歡的貼圖，預覽後按下傳送。",
          ".sticker-toggle"
        ]
      ]
    },
    {
      icon: "🎨",
      title: "興趣社團",
      page: "clubs",
      steps: [
        [
          "🎨",
          "尋找喜歡的社團",
          "選擇自己有興趣的社團，按下加入社團。",
          "#clubList button"
        ],
        [
          "✍️",
          "和社團朋友聊天",
          "加入社團後往下滑，輸入留言並按下發表。",
          "#clubList"
        ]
      ]
    },
    {
      icon: "📅",
      title: "相約活動",
      page: "events",
      steps: [
        [
          "📅",
          "查看活動",
          "查看活動的時間與地點，選擇喜歡的活動。",
          "#eventList"
        ],
        [
          "✓",
          "參加或取消活動",
          "按下我要參加即可加入展示活動，再按一次可以取消。",
          "#eventList button"
        ]
      ]
    },
    {
      icon: "📷",
      title: "生活分享",
      page: "feed",
      steps: [
        [
          "✍️",
          "分享生活點滴",
          "在文字欄位寫下今天發生的開心事。",
          "#postInput"
        ],
        [
          "♡",
          "發表貼文",
          "按下發表貼文，就可以看到自己的展示貼文。",
          "#feed .primary"
        ]
      ]
    },
    {
      icon: "🛡️",
      title: "安全交友",
      page: "profile",
      steps: [
        [
          "🔒",
          "保護個人資料",
          "不要告訴陌生人您的密碼、銀行帳號、住址或身分證字號。",
          null
        ],
        [
          "🛡️",
          "遇到奇怪的訊息",
          "不要點陌生連結，也不要匯款。可以找信任的人幫忙，疑似詐騙可撥打165。",
          null
        ]
      ]
    }
  ];

  const helper = document.createElement("button");

  helper.id = "warm-helper";
  helper.type = "button";
  helper.innerHTML = "<span>🧸</span> 暖暖小助手";
  helper.hidden = true;

  document.body.appendChild(helper);

  const dialog = document.createElement("dialog");

  dialog.id = "warm-guide-dialog";
  dialog.setAttribute("aria-label", "暖伴使用教學");

  document.body.appendChild(dialog);

  let currentLesson = 0;
  let currentStep = 0;
  let highlighted = null;
  let highlightTimer;

  function stopVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text) {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      notify("此裝置不支援語音朗讀");
      return;
    }

    stopVoice();

    const voice = new SpeechSynthesisUtterance(text);

    voice.lang = "zh-TW";
    voice.rate = 0.85;

    window.speechSynthesis.speak(voice);
  }

  function clearHighlight() {
    clearTimeout(highlightTimer);

    if (highlighted) {
      highlighted.classList.remove("wg-highlight");
    }

    highlighted = null;
  }

  function closeGuide() {
    stopVoice();

    if (dialog.open) {
      dialog.close();
    }

    save("warm-guide-seen", "1");
  }

  dialog.addEventListener("close", () => {
    stopVoice();
    save("warm-guide-seen", "1");
  });

  function makeButton(parent, text, action, className = "secondary") {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.onclick = action;

    parent.appendChild(button);

    return button;
  }

  function paragraph(parent, text) {
    const p = document.createElement("p");

    p.textContent = text;
    parent.appendChild(p);
  }

  function openWindow(title) {
    stopVoice();

    dialog.replaceChildren();

    const header = document.createElement("div");

    header.className = "wg-header";

    const heading = document.createElement("h2");

    heading.textContent = title;

    header.appendChild(heading);

    makeButton(header, "關閉 ✕", closeGuide);

    dialog.appendChild(header);

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function showMenu(tutorial = false) {
    openWindow(
      tutorial ? "📖 使用教學" : "🧸 暖暖小助手"
    );

    const bear = document.createElement("div");

    bear.className = "wg-bear";
    bear.textContent = "🧸";

    dialog.appendChild(bear);

    paragraph(
      dialog,
      tutorial
        ? "選擇想學習的功能，暖暖陪您慢慢操作！"
        : "您好呀！我是暖暖 ♡ 有什麼需要我幫忙的嗎？"
    );

    const options = document.createElement("div");

    options.className = "wg-options";

    dialog.appendChild(options);

    const activePage =
      document.querySelector(".page.active")?.id;

    const related = lessons.findIndex(
      lesson => lesson.page === activePage
    );

    if (!tutorial && related >= 0) {
      makeButton(
        options,
        "💡 教我使用目前的頁面",
        () => startLesson(related),
        "wg-option"
      );
    }

    lessons.forEach((lesson, index) => {
      makeButton(
        options,
        lesson.icon + " " + lesson.title,
        () => startLesson(index),
        "wg-option"
      );
    });

    if (!tutorial) {
      makeButton(
        options,
        document.body.classList.contains("wg-large")
          ? "🔠 恢復原本文字大小"
          : "🔠 我想把文字放大",
        () => {
          const large =
            document.body.classList.toggle("wg-large");

          save("warm-large", large ? "1" : "0");

          showMenu();
        },
        "wg-option"
      );

      makeButton(
        options,
        "🏠 我想回到首頁",
        () => {
          closeGuide();
          showPage("home");
        },
        "wg-option"
      );

      makeButton(
        options,
        "📖 完整使用教學",
        () => showMenu(true),
        "wg-option"
      );
    }

    makeButton(
      options,
      "先不用，稍後再學",
      closeGuide
    );
  }

  function startLesson(index) {
    currentLesson = index;
    currentStep = 0;

    renderLesson();
  }

  function renderLesson() {
    const lesson = lessons[currentLesson];
    const step = lesson.steps[currentStep];

    openWindow(lesson.icon + " " + lesson.title);

    paragraph(
      dialog,
      "第 " + (currentStep + 1) +
      " 步，共 " + lesson.steps.length + " 步"
    );

    const card = document.createElement("div");

    card.className = "wg-step";

    const picture = document.createElement("div");

    picture.className = "wg-picture";
    picture.textContent = step[0];

    card.appendChild(picture);

    const title = document.createElement("h3");

    title.textContent = step[1];

    card.appendChild(title);

    paragraph(card, step[2]);

    dialog.appendChild(card);

    const actions = document.createElement("div");

    actions.className = "wg-actions";

    dialog.appendChild(actions);

    makeButton(
      actions,
      "🔊 語音朗讀",
      () => speak(step[1] + "。" + step[2])
    );

    makeButton(
      actions,
      "帶我去操作",
      () => {
        closeGuide();
        clearHighlight();

        showPage(step[4] || lesson.page);

        const target =
          step[3] && document.querySelector(step[3]);

        if (target) {
          highlighted = target;

          target.classList.add("wg-highlight");

          target.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

          highlightTimer =
            setTimeout(clearHighlight, 8000);
        } else {
          notify("已帶您到相關頁面 ♡");
        }
      },
      "primary"
    );

    const navigation = document.createElement("div");

    navigation.className = "wg-actions";

    dialog.appendChild(navigation);

    makeButton(
      navigation,
      "‹ 上一步",
      () => {
        if (currentStep > 0) {
          currentStep--;
          renderLesson();
        } else {
          showMenu(true);
        }
      }
    );

    const last =
      currentStep === lesson.steps.length - 1;

    makeButton(
      navigation,
      last ? "完成 ✓" : "下一步 ›",
      () => {
        if (last) {
          showMenu(true);
          notify("完成這個教學 ♡");
        } else {
          currentStep++;
          renderLesson();
        }
      },
      "primary"
    );

    makeButton(
      navigation,
      "返回教學目錄",
      () => showMenu(true)
    );
  }

  helper.onclick = () => showMenu();

  const guideCard = document.createElement("div");

  guideCard.id = "warm-guide-card";

  const guideTitle = document.createElement("h3");

  guideTitle.textContent = "📖 第一次使用暖伴嗎？";

  guideCard.appendChild(guideTitle);

  paragraph(
    guideCard,
    "不用擔心！暖暖陪您一步一步學會使用暖伴。"
  );

  makeButton(
    guideCard,
    "🧸 開始使用教學",
    () => showMenu(true),
    "primary full"
  );

  $("home").querySelector(".hero").after(guideCard);

  if (read("warm-large") === "1") {
    document.body.classList.add("wg-large");
  }

  const originalEnter = enterApp;

  enterApp = function () {
    originalEnter();

    helper.hidden = false;

    if (!read("warm-guide-seen")) {
      showMenu(true);
    }
  };

  const originalLeave = leaveApp;

  leaveApp = function () {
    closeGuide();
    clearHighlight();

    helper.hidden = true;

    originalLeave();
  };

  if (getComputedStyle($("app")).display !== "none") {
    helper.hidden = false;
  }

  console.log("暖伴 1.3 暖暖小助手已載入");
})();

/* 暖伴 1.4 點擊式新手引導 */
(() => {
  "use strict";

  const KEY = "warm-tour-v14";

  const steps = [
    {
      icon: "🌷",
      title: "歡迎來到暖伴！",
      text: "您好呀！我是暖暖，接下來由我陪您認識暖伴吧！"
    },
    {
      icon: "🏠",
      title: "這是您的首頁",
      text: "暖伴的所有功能都在這裡，操作起來很簡單喔！",
      target: "#home .hero"
    },
    {
      icon: "🤝",
      title: "認識新朋友",
      text: "在這裡可以認識和您有共同興趣的新朋友。",
      target: "#home .tile:nth-child(1)"
    },
    {
      icon: "💬",
      title: "我的聊天",
      text: "可以和朋友聊天、使用建議回覆，還能傳送可愛貼圖喔！",
      target: "#home .tile:nth-child(2)"
    },
    {
      icon: "🎨",
      title: "興趣社團",
      text: "找到和您有相同興趣的朋友，一起分享生活。",
      target: "#home .tile:nth-child(3)"
    },
    {
      icon: "📅",
      title: "相約活動",
      text: "在這裡看看有趣的活動，和朋友一起參加。",
      target: "#home .tile:nth-child(4)"
    },
    {
      icon: "📷",
      title: "生活分享",
      text: "把每天發生的開心事，分享給暖伴的朋友們。",
      target: "#home .tile:nth-child(5)"
    },
    {
      icon: "👤",
      title: "我的資料",
      text: "可以修改自己的暱稱與個人介紹，也能查看安全交友提醒。",
      target: "#home .tile:nth-child(6)"
    },
    {
      icon: "🧸",
      title: "暖暖小助手",
      text: "遇到不會操作的地方，隨時點我！我會陪您慢慢學習。",
      target: "#warm-helper"
    },
    {
      icon: "🎉",
      title: "太棒了！",
      text: "您已經認識暖伴囉！現在就開始探索，認識更多新朋友吧！"
    }
  ];

  const style = document.createElement("style");

  style.textContent = `
    #warm-tour {
      position: fixed;
      inset: 0;
      z-index: 99999;
      overflow: hidden;
      touch-action: none;
      overscroll-behavior: contain;
      cursor: pointer;
    }

    #warm-tour[hidden] {
      display: none !important;
    }

    #warm-tour-spotlight {
      position: absolute;
      border-radius: 24px;
      box-shadow:
        0 0 0 200vmax rgba(48, 32, 30, 0.76);
      border: 3px solid #fff1dc;
      pointer-events: none;
      transition: all 0.25s ease;
    }

    #warm-tour-shade {
      position: absolute;
      inset: 0;
      background: rgba(48, 32, 30, 0.76);
      pointer-events: none;
    }

    #warm-tour-skip {
      position: absolute;
      top: calc(18px + env(safe-area-inset-top));
      right: 18px;
      z-index: 3;
      background: #fff3e8;
      color: #875057;
      border-radius: 25px;
      font-size: 17px;
      padding: 12px 18px;
    }

    #warm-tour-card {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      width: calc(100% - 36px);
      max-width: 500px;
      background: #fff5e9;
      color: #68423e;
      padding: 22px;
      border-radius: 30px;
      border: 2px solid #edc4bc;
      box-shadow: 0 12px 35px #321e3040;
      text-align: center;
      z-index: 2;
      pointer-events: none;
    }

    #warm-tour-card button {
      pointer-events: auto;
    }

    #warm-tour-bear {
      font-size: 65px;
      line-height: 1.2;
      margin-top: -4px;
      margin-bottom: 10px;
    }

    #warm-tour-icon {
      font-size: 32px;
    }

    #warm-tour-title {
      font-size: 27px;
      color: #a34b59;
      margin: 8px 0 12px;
    }

    #warm-tour-text {
      font-size: 21px;
      line-height: 1.65;
      margin: 12px 0;
    }

    #warm-tour-progress {
      height: 9px;
      background: #ead9cf;
      border-radius: 20px;
      overflow: hidden;
      margin-top: 15px;
    }

    #warm-tour-progress-bar {
      height: 100%;
      background: #c87885;
      border-radius: 20px;
      transition: width .3s;
    }

    #warm-tour-count {
      font-size: 15px;
      color: #95736b;
      margin: 8px 0;
    }

    #warm-tour-next {
      background: #b95060;
      color: white;
      width: 100%;
      font-weight: bold;
      font-size: 19px;
      border-radius: 20px;
    }

    #warm-tour-voice {
      background: transparent;
      color: #95616a;
      font-size: 16px;
      min-height: 42px;
    }

    @media (max-height: 650px) {
      #warm-tour-card {
        padding: 13px;
      }

      #warm-tour-bear {
        font-size: 40px;
      }

      #warm-tour-title {
        font-size: 22px;
      }

      #warm-tour-text {
        font-size: 18px;
        margin: 6px 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #warm-tour-spotlight,
      #warm-tour-progress-bar {
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  const overlay = document.createElement("div");

  overlay.id = "warm-tour";
  overlay.hidden = true;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "warm-tour-title");

  overlay.innerHTML = `
    <div id="warm-tour-shade"></div>

    <div id="warm-tour-spotlight"></div>

    <button id="warm-tour-skip">
      跳過教學
    </button>

    <div id="warm-tour-card">

      <div id="warm-tour-bear">🧸</div>

      <div id="warm-tour-icon"></div>

      <h2 id="warm-tour-title"></h2>

      <p id="warm-tour-text"></p>

      <button id="warm-tour-voice">
        🔊 聽暖暖說明
      </button>

      <div id="warm-tour-progress">
        <div id="warm-tour-progress-bar"></div>
      </div>

      <p id="warm-tour-count"></p>

      <button id="warm-tour-next">
        輕點螢幕繼續 ♡
      </button>

    </div>
  `;

  document.body.appendChild(overlay);

  const get = id => document.getElementById(id);

  let index = 0;
  let active = false;
  let previousOverflow = "";
  let previousFocus = null;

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

  function stopVoice() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak() {
    if (!("speechSynthesis" in window)) {
      notify("此裝置不支援語音朗讀");
      return;
    }

    stopVoice();

    const step = steps[index];

    const voice = new SpeechSynthesisUtterance(
      step.title + "。" + step.text
    );

    voice.lang = "zh-TW";
    voice.rate = 0.85;

    window.speechSynthesis.speak(voice);
  }

  function positionGuide() {
    if (!active) return;

    const step = steps[index];

    const target = step.target
      ? document.querySelector(step.target)
      : null;

    const spotlight = get("warm-tour-spotlight");
    const shade = get("warm-tour-shade");
    const card = get("warm-tour-card");

    spotlight.style.display = "none";
    shade.style.display = "block";

    card.style.top = "";
    card.style.bottom = "";

    const height = window.innerHeight;
    const width = window.innerWidth;

    if (!target) {
      card.style.top =
        Math.max(65, (height - card.offsetHeight) / 2) + "px";
      return;
    }

    const rect = target.getBoundingClientRect();

    if (
      rect.bottom <= 0 ||
      rect.top >= height ||
      rect.width === 0
    ) {
      card.style.top =
        Math.max(65, (height - card.offsetHeight) / 2) + "px";
      return;
    }

    const left = Math.max(4, rect.left - 7);
    const top = Math.max(4, rect.top - 7);
    const right = Math.min(width - 4, rect.right + 7);
    const bottom = Math.min(height - 4, rect.bottom + 7);

    shade.style.display = "none";
    spotlight.style.display = "block";

    spotlight.style.left = left + "px";
    spotlight.style.top = top + "px";
    spotlight.style.width = (right - left) + "px";
    spotlight.style.height = (bottom - top) + "px";

    const cardHeight = card.offsetHeight;

    if (height - bottom > cardHeight + 22) {
      card.style.top = (bottom + 15) + "px";
    } else if (top > cardHeight + 65) {
      card.style.top = (top - cardHeight - 15) + "px";
    } else {
      card.style.bottom = "18px";
    }
  }

  function render() {
    stopVoice();

    const step = steps[index];

    get("warm-tour-icon").textContent = step.icon;
    get("warm-tour-title").textContent = step.title;
    get("warm-tour-text").textContent = step.text;

    get("warm-tour-count").textContent =
      "教學進度 " + (index + 1) + " / " + steps.length;

    get("warm-tour-progress-bar").style.width =
      ((index + 1) / steps.length * 100) + "%";

    get("warm-tour-next").textContent =
      index === steps.length - 1
        ? "開始使用暖伴 ♡"
        : "輕點螢幕繼續 ♡";

    if (step.target) {
      const target = document.querySelector(step.target);

      if (target) {
        target.scrollIntoView({
          behavior: "instant",
          block: "center"
        });
      }
    }

requestAnimationFrame(positionGuide);
speak();
  }

  function finish() {
    if (!active) return;

    active = false;

    stopVoice();

    overlay.hidden = true;

    document.body.style.overflow = previousOverflow;

    const app = get("app");

    if (app) app.inert = false;

    const helper = get("warm-helper");

    if (helper) helper.inert = false;

    save(KEY, "1");
    save("warm-guide-seen", "1");

    showPage("home");

    if (previousFocus && previousFocus.offsetParent) {
      previousFocus.focus();
    }
  }

  function next() {
    if (!active) return;

    if (index >= steps.length - 1) {
      finish();
      return;
    }

    index++;
    render();
  }

  function start() {
    if (active) return;

    const oldDialog = get("warm-guide-dialog");

    if (oldDialog && oldDialog.open) {
      oldDialog.close();
    }

    showPage("home");

    index = 0;
    active = true;

    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    overlay.hidden = false;

    const app = get("app");

    if (app) app.inert = true;

    const helper = get("warm-helper");

    if (helper) helper.inert = true;

    render();

    get("warm-tour-next").focus({
      preventScroll: true
    });
  }

  overlay.addEventListener("click", event => {
    if (event.target.closest("button")) return;
    next();
  });

  get("warm-tour-next").onclick = next;

  get("warm-tour-skip").onclick = finish;

  get("warm-tour-voice").onclick = speak;

  overlay.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      finish();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }

    if (event.key === "Tab") {
      const buttons = Array.from(
        overlay.querySelectorAll("button")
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

  window.addEventListener("resize", positionGuide);

  window.addEventListener(
    "scroll",
    positionGuide,
    { passive: true }
  );

  // 首次進入時，自動播放新版教學
  const oldEnter = enterApp;

  enterApp = function () {
    save("warm-guide-seen", "1");

    oldEnter();

    const dialog = get("warm-guide-dialog");

    if (dialog && dialog.open) {
      dialog.close();
    }

    if (!read(KEY)) {
      start();
    }
  };

  // 首頁保留重新觀看入口
  const guideCard = get("warm-guide-card");

  if (guideCard) {
    const replay = document.createElement("button");

    replay.className = "secondary full";
    replay.style.marginTop = "10px";
    replay.textContent = "🧸 重新觀看新手引導";
    replay.onclick = start;

    guideCard.appendChild(replay);
  }

  // 小助手也能重新播放新手引導
  const guideDialog = get("warm-guide-dialog");

  if (guideDialog) {
    const observer = new MutationObserver(() => {
      const options =
        guideDialog.querySelector(".wg-options");

      if (!options) return;

      if (options.querySelector("#warm-replay")) {
        return;
      }

      const replay = document.createElement("button");

      replay.id = "warm-replay";
      replay.className = "wg-option";
      replay.textContent = "🌷 重新觀看新手引導";

      replay.onclick = () => {
        guideDialog.close();
        start();
      };

      options.prepend(replay);
    });

    observer.observe(guideDialog, {
      childList: true,
      subtree: true
    });
  }

  console.log("暖伴 1.4 新手引導已載入");
})();

/* 暖伴 1.6.1｜暖心星光引導 */
(() => {
  "use strict";

  const spotlight = document.getElementById(
    "warm-tour-spotlight"
  );

  if (!spotlight) return;

  const style = document.createElement("style");

  style.textContent = `
    #warm-tour-spotlight {
      overflow: visible !important;

      border: 3px solid #ffe5a5 !important;
      border-radius: 24px !important;

      animation:
        warm-golden-glow 2.6s ease-in-out infinite
        !important;

      pointer-events: none;
    }

    @keyframes warm-golden-glow {
      0%, 100% {
        border-color: #efb4c0;

        box-shadow:
          0 0 0 3px #f9dce5,
          0 0 12px #edb4c4,
          0 0 20px #ffdca566;
      }

      50% {
        border-color: #ffe09b;

        box-shadow:
          0 0 0 5px #fff0c6,
          0 0 18px #ffdf94,
          0 0 32px #f4b9c899;
      }
    }

    .warm-sparkle {
      position: absolute;
      z-index: 5;

      color: #ffe4a0;
      font-size: 29px;
      line-height: 1;

      text-shadow:
        0 0 5px #ffffff,
        0 0 10px #f4c978;

      animation:
        warm-star-shine 2.8s ease-in-out infinite;

      pointer-events: none;
    }

    .warm-sparkle:nth-child(1) {
      top: -15px;
      left: -12px;
      animation-delay: 0s;
    }

    .warm-sparkle:nth-child(2) {
      top: -15px;
      right: -12px;
      animation-delay: 0.7s;
    }

    .warm-sparkle:nth-child(3) {
      bottom: -15px;
      left: -12px;
      animation-delay: 1.4s;
    }

    .warm-sparkle:nth-child(4) {
      bottom: -15px;
      right: -12px;
      animation-delay: 2.1s;
    }

    @keyframes warm-star-shine {
      0%, 100% {
        opacity: 0.55;
        transform: scale(0.85);
      }

      50% {
        opacity: 1;
        transform: scale(1.15);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #warm-tour-spotlight {
        animation: none !important;

        box-shadow:
          0 0 0 4px #ffe9b5,
          0 0 18px #f1bdc8 !important;
      }

      .warm-sparkle {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  spotlight.querySelectorAll(".warm-sparkle")
    .forEach(star => star.remove());

  for (let i = 0; i < 4; i++) {
    const star = document.createElement("span");

    star.className = "warm-sparkle";
    star.textContent = "✦";
    star.setAttribute("aria-hidden", "true");

    spotlight.appendChild(star);
  }

  console.log("暖伴 1.6.1 星光引導已載入");

})();
