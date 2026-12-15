
/* 暖伴 1.5｜暖心聊天升級版 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const page = $("chat");
  const messages = $("messages");
  const input = $("messageInput");
  const form = page.querySelector(".chat-input");
  const room = messages.closest(".card");

  const people = [
    { id: "chen", name: "陳伯伯", emoji: "👴🏻" },
    { id: "lin", name: "林阿姨", emoji: "👩🏻‍🦳" },
    { id: "wang", name: "王阿公", emoji: "👨🏻‍🦳" },
    { id: "lee", name: "李阿嬤", emoji: "👵🏻" }
  ];

  let current = null;
  let recorder = null;
  let stream = null;
  let draft = null;
  let recording = false;
  let requesting = false;
  let recordToken = 0;
  let timer = null;
  let seconds = 0;
  let roomToken = 0;
  let urls = [];
  let histories = {};
  let ready = false;

  // =========================
  // 本機聊天資料庫
  // =========================

  const dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(
      "warm-mate-chat-v15", 1
    );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains("rooms")) {
        db.createObjectStore("rooms");
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  function initialMessages(person) {
    return [
      {
        type: "text",
        mine: false,
        text: `您好！我是${person.name}，很高興認識您 😊`
      },
      {
        type: "text",
        mine: false,
        text: "今天過得好嗎？"
      }
    ];
  }

  async function loadHistory(person) {
    const db = await dbPromise;

    return new Promise((resolve, reject) => {
      const tx = db.transaction("rooms", "readonly");

      const request = tx.objectStore("rooms")
        .get(person.id);

      request.onsuccess = () => {
        resolve(
          request.result || initialMessages(person)
        );
      };

      request.onerror = () => reject(request.error);
    });
  }

  async function saveHistory(id) {
    const snapshot = histories[id].slice();
    const db = await dbPromise;

    return new Promise((resolve, reject) => {
      const tx = db.transaction("rooms", "readwrite");

      tx.objectStore("rooms").put(snapshot, id);

      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  // =========================
  // 暖心聊天介面
  // =========================

  const style = document.createElement("style");

  style.textContent = `
    #chat [hidden] {
      display: none !important;
    }

    #wm-friend-list {
      display: grid;
      gap: 12px;
      margin-top: 18px;
    }

    .wm-friend {
      display: flex;
      align-items: center;
      gap: 15px;
      width: 100%;
      text-align: left;
      background: #fffdf8;
      border: 1px solid #efd5cb;
      border-radius: 24px;
      padding: 16px;
      color: #533b36;
      box-shadow: 0 4px 12px #79503a0a;
    }

    .wm-friend-info {
      flex: 1;
      min-width: 0;
    }

    .wm-friend-name {
      font-size: 23px;
      font-weight: bold;
      margin-bottom: 6px;
    }

    .wm-last-message {
      font-size: 17px;
      color: #816b65;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    #wm-room-back {
      width: 100%;
      margin-bottom: 16px;
    }

    #chat .chat-input {
      flex-wrap: wrap;
      align-items: center;
    }

    #messageInput {
      flex: 1 1 100px;
      width: auto;
      min-width: 0;
    }

    #chat .chat-input button {
      padding: 12px 16px;
    }

    #wm-mic {
      background: #f7dfda;
      color: #933e49;
      font-size: 22px;
    }

    #wm-mic.recording {
      background: #ad4657;
      color: white;
    }

    #wm-record-box {
      background: #fff0e8;
      border: 1px solid #eac7bd;
      border-radius: 22px;
      padding: 16px;
      margin-top: 14px;
      text-align: center;
    }

    #wm-record-status {
      color: #a34455;
      font-weight: bold;
      font-size: 21px;
    }

    .wm-audio-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
    }

    .wm-audio-actions button {
      flex: 1;
    }

    #chat audio {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 10px auto;
    }

    .wm-message-time {
      display: block;
      font-size: 13px;
      color: #816b65;
      text-align: right;
      margin-top: 8px;
    }

    #chat .warm-sent-picture img {
      display: block;
      width: 100%;
      height: auto;
    }

    #chat .bubble {
      white-space: pre-wrap;
    }

    body.wg-large .wm-friend-name {
      font-size: 28px;
    }

    body.wg-large .wm-last-message {
      font-size: 21px;
    }
  `;

  document.head.appendChild(style);

  const list = document.createElement("div");
  list.id = "wm-friend-list";

  const notice = page.querySelector(".notice");

  notice.textContent =
    "🌷 展示版本：聊天及錄音只儲存在此裝置，不會傳送給其他人。";

  notice.after(list);

  const back = document.createElement("button");

  back.id = "wm-room-back";
  back.className = "secondary";
  back.type = "button";
  back.textContent = "‹ 返回好友列表";

  room.prepend(back);

  const header = room.querySelector(".row");
  const avatar = header.querySelector(".avatar");
  const name = header.querySelector("h3");

  const mic = document.createElement("button");

  mic.id = "wm-mic";
  mic.type = "button";
  mic.textContent = "🎙️";
  mic.setAttribute("aria-label", "開始錄音");

  form.appendChild(mic);

  const recordBox = document.createElement("div");

  recordBox.id = "wm-record-box";
  recordBox.hidden = true;
  form.after(recordBox);

  function makeButton(text, action, primary = false) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = text;
    button.className = primary ? "primary" : "secondary";
    button.onclick = action;

    return button;
  }

  function releaseUrls() {
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
  }

  function audioPlayer(blob) {
    const audio = document.createElement("audio");
    const url = URL.createObjectURL(blob);

    urls.push(url);

    audio.controls = true;
    audio.preload = "metadata";
    audio.src = url;

    return audio;
  }

  function renderMessage(item) {
    const bubble = document.createElement("div");

    bubble.className =
      item.mine ? "bubble mine" : "bubble";

    if (item.type === "picture") {
      bubble.className = "warm-sent-picture";

      const img = document.createElement("img");

      img.src = item.src;
      img.alt = item.label || "暖心貼圖";

      bubble.appendChild(img);

    } else if (item.type === "sticker") {
      bubble.className = "chat-sticker";

      const icon = document.createElement("span");

      icon.className = "sticker-emoji";
      icon.textContent = item.emoji;

      const label = document.createElement("span");

      label.className = "sticker-label";
      label.textContent = item.label;

      bubble.append(icon, label);

    } else if (item.type === "audio") {
      const title = document.createElement("div");

      title.textContent =
        `🎙️ 語音訊息 ${item.duration || 1} 秒`;

      bubble.append(
        title,
        audioPlayer(item.blob)
      );

    } else {
      bubble.textContent = item.text;
    }

    if (item.time) {
      const time = document.createElement("small");

      time.className = "wm-message-time";

      time.textContent = new Date(item.time)
        .toLocaleString("zh-TW", {
          month: "numeric",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });

      bubble.appendChild(time);
    }

    messages.appendChild(bubble);

    return bubble;
  }

  // =========================
  // 保存文字及貼圖
  // =========================

  function persist(id) {
    saveHistory(id).catch(() => {
      notify("儲存失敗，請檢查裝置儲存空間");
    });
  }

  function appendMessage(item) {
    if (!current || !ready) return;

    const id = current.id;

    item.time = Date.now();
    item.mine = true;

    histories[id].push(item);

    const bubble = renderMessage(item);

    observer.takeRecords();

    persist(id);

    bubble.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }

  // 相容原本的圖片貼圖與 Emoji 貼圖
  function captureStickers(records) {
    if (!current || !ready) return;

    let changed = false;

    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType !== 1) return;

        let item = null;

        if (node.matches(".warm-sent-picture")) {
          const img = node.querySelector("img");

          if (img) {
            item = {
              type: "picture",
              src: img.src,
              label: img.alt
            };
          }

        } else if (node.matches(".chat-sticker")) {
          item = {
            type: "sticker",
            emoji: node.querySelector(".sticker-emoji")
              ?.textContent || "🩷",
            label: node.querySelector(".sticker-label")
              ?.textContent || ""
          };
        }

        if (item) {
          histories[current.id].push({
            ...item,
            mine: true,
            time: Date.now()
          });

          changed = true;
        }
      });
    });

    if (changed) persist(current.id);
  }

  const observer = new MutationObserver(captureStickers);

  observer.observe(messages, {
    childList: true
  });

  form.onsubmit = event => {
    event.preventDefault();

    const text = input.value.trim();

    if (!text || !current || !ready) return;

    captureStickers(observer.takeRecords());

    appendMessage({
      type: "text",
      text
    });

    input.value = "";
  };

  // =========================
  // 好友列表及獨立聊天室
  // =========================

  function lastMessage(person) {
    const history = histories[person.id] || [];
    const last = history[history.length - 1];

    if (!last) return "開始聊天吧 ♡";

    if (last.type === "audio") return "🎙️ 語音訊息";

    if (
      last.type === "picture" ||
      last.type === "sticker"
    ) {
      return "🌷 " + (last.label || "暖心貼圖");
    }

    return last.text;
  }

  function renderList() {
    list.replaceChildren();

    people.forEach(person => {
      const button = document.createElement("button");

      button.className = "wm-friend";
      button.type = "button";

      const icon = document.createElement("div");

      icon.className = "avatar";
      icon.textContent = person.emoji;

      const info = document.createElement("div");

      info.className = "wm-friend-info";

      const title = document.createElement("div");

      title.className = "wm-friend-name";
      title.textContent = person.name;

      const preview = document.createElement("div");

      preview.className = "wm-last-message";
      preview.textContent = lastMessage(person);

      const arrow = document.createElement("span");

      arrow.textContent = "›";
      arrow.style.fontSize = "30px";

      info.append(title, preview);
      button.append(icon, info, arrow);

      button.onclick = () => openRoom(person);

      list.appendChild(button);
    });
  }

  function closeStickerPreview() {
    document.querySelectorAll(".warm-preview")
      .forEach(element => element.remove());
  }

  function showList() {
    captureStickers(observer.takeRecords());

    roomToken++;
    cancelRecording();
    closeStickerPreview();
    releaseUrls();

    current = null;
    input.value = "";
    room.hidden = true;
    list.hidden = false;

    messages.replaceChildren();
    observer.takeRecords();

    renderList();
  }

  function openRoom(person) {
    if (!ready) {
      notify("聊天資料尚未載入");
      return;
    }

    captureStickers(observer.takeRecords());

    cancelRecording();
    closeStickerPreview();
    releaseUrls();

    roomToken++;

    current = person;

    avatar.textContent = person.emoji;
    name.textContent = person.name;

    list.hidden = true;
    room.hidden = false;

    input.value = "";

    if (typeof stickerPanel !== "undefined") {
      stickerPanel.hidden = true;

      stickerToggle.setAttribute(
        "aria-expanded", "false"
      );

      stickerToggle.textContent =
        "🌸 傳送可愛貼圖";
    }

    messages.replaceChildren();

    histories[person.id].forEach(renderMessage);

    observer.takeRecords();

    window.scrollTo(0, 0);
  }

  back.onclick = showList;

  // =========================
  // 錄音、試聽及傳送
  // =========================

  function stopTracks() {
    if (stream) {
      stream.getTracks().forEach(track => {
        track.stop();
      });
    }

    stream = null;
  }

  function resetMic() {
    clearInterval(timer);

    recording = false;
    requesting = false;

    mic.classList.remove("recording");
    mic.textContent = "🎙️";

    mic.setAttribute("aria-label", "開始錄音");
  }

  function cancelRecording() {
    recordToken++;

    if (recorder && recorder.state !== "inactive") {
      recorder.onstop = null;
      recorder.stop();
    }

    recorder = null;

    stopTracks();
    resetMic();

    recordBox.querySelectorAll("audio").forEach(audio => {
      audio.pause();

      if (audio.src.startsWith("blob:")) {
        URL.revokeObjectURL(audio.src);
        urls = urls.filter(url => url !== audio.src);
      }
    });

    draft = null;

    recordBox.replaceChildren();
    recordBox.hidden = true;
  }

  function stopRecording() {
    if (!recording || !recorder) return;

    clearInterval(timer);

    if (recorder.state !== "inactive") {
      recorder.stop();
    }

    mic.disabled = true;
  }

  function showAudioPreview() {
    recordBox.replaceChildren();

    const title = document.createElement("p");

    title.id = "wm-record-status";
    title.textContent = "🎧 錄音完成，可以先試聽";

    const actions = document.createElement("div");

    actions.className = "wm-audio-actions";

    actions.append(
      makeButton("取消", cancelRecording),

      makeButton("傳送語音", () => {
        if (!draft || !current) return;

        captureStickers(observer.takeRecords());

        appendMessage({
          type: "audio",
          blob: draft.blob,
          duration: draft.duration
        });

        cancelRecording();

        notify("已保存語音訊息 ♡");
      }, true)
    );

    recordBox.append(
      title,
      audioPlayer(draft.blob),
      actions
    );

    recordBox.hidden = false;
  }

  async function startRecording() {
    if (!current || !ready || requesting) return;

    if (
      !navigator.mediaDevices?.getUserMedia ||
      !window.MediaRecorder
    ) {
      notify("此瀏覽器不支援錄音，請使用 Safari");
      return;
    }

    cancelRecording();

    const token = ++recordToken;
    const owner = roomToken;

    requesting = true;

    try {
      const newStream =
        await navigator.mediaDevices.getUserMedia({
          audio: true
        });

      if (
        token !== recordToken ||
        owner !== roomToken ||
        !current
      ) {
        newStream.getTracks().forEach(t => t.stop());
        return;
      }

      stream = newStream;

      const chunks = [];

      const activeRecorder = new MediaRecorder(stream);

      recorder = activeRecorder;

      activeRecorder.ondataavailable = event => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      activeRecorder.onerror = () => {
        if (token !== recordToken) return;

        cancelRecording();

        mic.disabled = false;

        notify("錄音發生錯誤，請重新試一次");
      };

      activeRecorder.onstop = () => {
        if (token !== recordToken) return;

        stopTracks();
        resetMic();

        recorder = null;
        mic.disabled = false;

        const blob = new Blob(chunks, {
          type: activeRecorder.mimeType ||
            chunks[0]?.type ||
            "audio/mp4"
        });

        if (!blob.size) {
          cancelRecording();

          notify("沒有錄到聲音，請再試一次");
          return;
        }

        draft = {
          blob,
          duration: Math.max(1, seconds)
        };

        showAudioPreview();
      };

      activeRecorder.start();

      requesting = false;
      recording = true;
      seconds = 0;

      mic.classList.add("recording");
      mic.textContent = "⏹";

      mic.setAttribute("aria-label", "停止錄音");

      recordBox.replaceChildren();
      recordBox.hidden = false;

      const status = document.createElement("p");

      status.id = "wm-record-status";
      status.textContent = "🔴 錄音中 00:00";

      recordBox.append(
        status,
        makeButton("完成錄音", stopRecording, true),
        makeButton("取消錄音", cancelRecording)
      );

      timer = setInterval(() => {
        seconds++;

        const min = String(
          Math.floor(seconds / 60)
        ).padStart(2, "0");

        const sec = String(
          seconds % 60
        ).padStart(2, "0");

        status.textContent = `🔴 錄音中 ${min}:${sec}`;

        if (seconds >= 60) {
          stopRecording();
        }
      }, 1000);

    } catch (error) {
      if (token !== recordToken) return;

      cancelRecording();

      mic.disabled = false;

      notify("無法錄音，請確認麥克風權限");
    }
  }

  mic.onclick = () => {
    if (recording) {
      stopRecording();
    } else if (draft) {
      notify("請先傳送或取消目前的錄音");
    } else {
      startRecording();
    }
  };

  // =========================
  // 相容原本的網站導覽
  // =========================

  let guideAction = false;

  document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (
      button &&
      button.closest("#warm-guide-dialog") &&
      button.textContent.includes("帶我去操作")
    ) {
      guideAction = true;

      queueMicrotask(() => {
        guideAction = false;
      });
    }
  }, true);

  const oldShowPage = showPage;

  showPage = function(id) {
    showList();

    mic.disabled = false;

    oldShowPage(id);

    if (id === "chat" && guideAction && ready) {
      openRoom(people[0]);
    }
  };

  const oldLeave = leaveApp;

  leaveApp = function() {
    showList();

    mic.disabled = false;

    oldLeave();
  };

  const oldBack = warmGoBack;

  warmGoBack = function() {
    showList();

    mic.disabled = false;

    oldBack();
  };

  const pageBack = page.querySelector(".page-back");

  if (pageBack) {
    pageBack.onclick = () => {
      if (current) {
        showList();
        mic.disabled = false;
      } else {
        warmGoBack();
      }
    };
  }

  window.addEventListener("pagehide", () => {
    captureStickers(observer.takeRecords());

    cancelRecording();
    releaseUrls();

    mic.disabled = false;
  });

  window.addEventListener("pageshow", event => {
    if (event.persisted) showList();
  });

  // =========================
  // 初始化
  // =========================

  room.hidden = true;

  list.textContent = "正在準備您的聊天室…";

  Promise.all(
    people.map(async person => {
      histories[person.id] =
        await loadHistory(person);
    })
  ).then(() => {
    ready = true;

    renderList();

    console.log("暖伴 1.5 暖心聊天升級版已載入");

  }).catch(() => {
    list.textContent =
      "無法開啟聊天儲存空間，請確認瀏覽器設定後重新整理。";
  });

  // 暖伴 1.9｜教學專用聊天室入口
  window.warmChatTutorial = {
    openRoom() {
      if (!ready) return false;

      if (!current) {
        openRoom(people[0]);
      }

      return !room.hidden;
    },

    isReady() {
      return ready;
    },

    isOpen() {
      return !room.hidden && current !== null;
    },

    closeRoom() {
      showList();
      mic.disabled = false;
    },

    openStickers() {
      if (!ready || !current) return false;

      stickerPanel.hidden = false;

      stickerToggle.setAttribute(
        "aria-expanded", "true"
      );

      stickerToggle.textContent = "收起貼圖 ˄";

      return true;
    }
  };

  // 取消錄音後恢復麥克風按鈕
  const originalCancelRecording = cancelRecording;

  cancelRecording = function() {
    originalCancelRecording();
    mic.disabled = false;
  };

})();
