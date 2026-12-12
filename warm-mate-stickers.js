
(() => {
  "use strict";

  const SHEET =
    "./417C31A4-4784-4BD7-A3BD-D301F1AE96CA.png";

  const stickers = [
    "早安！",
    "一起聊天吧♡",
    "想你喔♡",
    "您真棒！",
    "喝杯茶吧～",
    "一起運動！",
    "謝謝您♡",
    "抱抱♡",
    "一起唱歌♪",
    "來畫畫吧！",
    "下棋嗎？",
    "晚安～"
  ];

  function init() {

    const grid =
      document.querySelector(".sticker-grid");

    const messages =
      document.getElementById("messages");

    if (!grid || !messages) {
      console.warn("找不到暖伴 1.1 聊天室");
      return;
    }

    const style =
      document.createElement("style");

    style.textContent = `
      .sticker-grid {
        display: grid;
        grid-template-columns:
          repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .warm-picture-button {
        width: 100%;
        min-width: 0;
        padding: 6px;
        background: #fffaf3;
        border: 1px solid #efd5ca;
        border-radius: 18px;
        color: #75433e;
      }

      .warm-picture {
        display: block;
        width: 100%;
        height: auto;
        object-fit: contain;
        border-radius: 12px;
      }

      .warm-picture-label {
        display: block;
        font-size: 16px;
        font-weight: bold;
        padding: 6px 0;
      }

      .warm-preview {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: #50352d66;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }

      .warm-preview-box {
        width: 100%;
        max-width: 340px;
        background: #fff6eb;
        border-radius: 28px;
        padding: 22px;
        text-align: center;
        box-shadow: 0 10px 40px #50352d33;
      }

      .warm-preview-box img {
        width: 100%;
        max-width: 260px;
        height: auto;
      }

      .warm-preview-actions {
        display: flex;
        gap: 12px;
        margin-top: 20px;
      }

      .warm-preview-actions button {
        flex: 1;
      }

      .warm-sent-picture {
        width: 200px;
        max-width: 75%;
        margin: 16px 0 16px auto;
        text-align: center;
      }

      .warm-sent-picture img {
        width: 100%;
        height: auto;
        border-radius: 16px;
      }
    `;

    document.head.appendChild(style);

    const sheet = new Image();

    sheet.onload = () => {

      const pictures = [];

      for (let i = 0; i < 12; i++) {

        const col = i % 4;
        const row = Math.floor(i / 4);

        const width = sheet.naturalWidth / 4;
        const height = sheet.naturalHeight / 3;

        const canvas =
          document.createElement("canvas");

        canvas.width = Math.round(width);
        canvas.height = Math.round(height);

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          sheet,
          col * width,
          row * height,
          width,
          height,
          0,
          0,
          canvas.width,
          canvas.height
        );

        pictures.push(
          canvas.toDataURL("image/png")
        );
      }

      grid.innerHTML = "";

      stickers.forEach((label, i) => {

        const button =
          document.createElement("button");

        button.className =
          "warm-picture-button";

        button.type = "button";
        button.setAttribute("aria-label", label);

        const img =
          document.createElement("img");

        img.className = "warm-picture";
        img.src = pictures[i];
        img.alt = label;

        const caption =
          document.createElement("span");

        caption.className =
          "warm-picture-label";

        caption.textContent = label;

        button.append(img, caption);

        button.onclick = () => {
          previewSticker(pictures[i], label);
        };

        grid.appendChild(button);
      });

      const panel =
        document.querySelector(".sticker-panel");

      if (panel) {
        const hint = panel.querySelector(".muted");
        if (hint) {
          hint.textContent =
            "點選喜歡的貼圖，再確認傳送";
        }
      }

      console.log("暖伴 12 張貼圖載入成功");
    };

    sheet.onerror = () => {
      console.error("暖伴貼圖圖片讀取失敗");
    };

    sheet.src = SHEET;

    function previewSticker(src, label) {

      const overlay =
        document.createElement("div");

      overlay.className = "warm-preview";

      const box =
        document.createElement("div");

      box.className = "warm-preview-box";

      const title =
        document.createElement("h2");

      title.textContent = label;

      const image =
        document.createElement("img");

      image.src = src;
      image.alt = label;

      const actions =
        document.createElement("div");

      actions.className =
        "warm-preview-actions";

      const cancel =
        document.createElement("button");

      cancel.className = "secondary";
      cancel.textContent = "取消";

      const send =
        document.createElement("button");

      send.className = "primary";
      send.textContent = "傳送";

      cancel.onclick = () => overlay.remove();

      send.onclick = () => {

        const bubble =
          document.createElement("div");

        bubble.className =
          "warm-sent-picture";

        const sent =
          document.createElement("img");

        sent.src = src;
        sent.alt = label;

        bubble.appendChild(sent);

        messages.appendChild(bubble);

        overlay.remove();

        if (typeof notify === "function") {
          notify("已傳送展示貼圖 ♡");
        }

        bubble.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      };

      actions.append(cancel, send);

      box.append(title, image, actions);

      overlay.appendChild(box);

      document.body.appendChild(overlay);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", init
    );
  } else {
    init();
  }
})();
