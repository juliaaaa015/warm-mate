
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
