
/* 暖伴 2.0.8｜浪漫粉漾封面版 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const login = $("login");
  const panel = $("wm-onboarding");

  if (!login || !panel || $("wm8-welcome")) return;

  const style = document.createElement("style");

  style.textContent = `
    #login.wm8-mode {
      padding: 24px 16px 100px !important;
      overflow: hidden;
    }

    #login.wm8-mode > :not(#wm8-welcome):not(#wm-onboarding) {
      display: none !important;
    }

    #wm8-welcome[hidden],
    #wm-onboarding.wm8-hide {
      display: none !important;
    }

    #wm8-welcome {
      position: relative;
      max-width: 780px;
      margin: 0 auto;
      color: #713e50;
      text-align: center;
      isolation: isolate;
    }

    /* 暖伴標誌 */

    .wm8-brand {
      font-size: clamp(32px, 5vw, 48px);
      font-weight: 900;
      color: #ac4166;
      margin: 12px 0 28px;
    }

    .wm8-brand small {
      display: block;
      font-size: 16px;
      letter-spacing: 3px;
      margin-top: 4px;
    }

    /* 粉色緞帶 */

    .wm8-ribbon {
      position: absolute;
      width: 260px;
      height: 30px;
      background: linear-gradient(
        0deg,
        #df769d,
        #ffc4d8,
        #ed97b6
      );
      border-radius: 50%;
      opacity: .65;
      pointer-events: none;
      z-index: -1;
    }

    .wm8-ribbon.top {
      top: 10px;
      left: -135px;
      transform: rotate(-42deg);
    }

    .wm8-ribbon.bottom {
      bottom: -25px;
      right: -125px;
      transform: rotate(-35deg);
    }

    /* 白色大卡片及粉色虛線 */

    .wm8-card {
      position: relative;
      background: linear-gradient(
        145deg,
        #fffdfbf5,
        #fff3f7f5
      );
      border: 3px solid white;
      border-radius: 40px;
      padding: 28px 18px 20px;
      box-shadow: 0 10px 35px #bb6a9025;
    }

    .wm8-card::before {
      content: "";
      position: absolute;
      inset: 9px;
      border: 2px dashed #efb5ca;
      border-radius: 30px;
      pointer-events: none;
    }

    .wm8-bow {
      position: absolute;
      top: -29px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 46px;
      z-index: 2;
      filter: drop-shadow(0 3px 3px #bd648a25);
    }

    /* 阿公阿嬤抱抱 */

    .wm8-hero {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 220px;
      padding: 10px 0;
    }

    .wm8-couple {
      display: block;
      width: 58%;
      max-width: 340px;
      height: auto;

      -webkit-mask-image:
        radial-gradient(
          ellipse at center,
          black 60%,
          transparent 100%
        );

      mask-image:
        radial-gradient(
          ellipse at center,
          black 60%,
          transparent 100%
        );
    }

    /* 左右可愛對話泡泡 */

    .wm8-speech {
      position: absolute;
      padding: 13px 10px;
      font-size: clamp(13px, 2vw, 18px);
      font-weight: bold;
      line-height: 1.5;
      border-radius: 30px;
      max-width: 24%;
    }

    .wm8-speech.left {
      left: 0;
      top: 20%;
      background: #f9d7e5;
      border: 2px dashed #e7a0bb;
      color: #a04163;
      transform: rotate(-9deg);
    }

    .wm8-speech.right {
      right: 0;
      top: 12%;
      background: #dceeff;
      color: #345675;
      border: 2px solid white;
      transform: rotate(5deg);
    }

    /* 愛心、花朵與星星 */

    .wm8-decoration {
      position: absolute;
      pointer-events: none;
      animation: wm8Float 6s ease-in-out infinite;
    }

    .wm8-heart {
      left: 3%;
      bottom: 15%;
      color: #e7a2bb;
      font-size: 43px;
    }

    .wm8-flower {
      right: 5%;
      bottom: 4%;
      font-size: 40px;
    }

    .wm8-star {
      right: 4%;
      top: 45%;
      font-size: 30px;
      color: #dcb76a;
    }

    @keyframes wm8Float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-9px);
      }
    }

    /* 歡迎標題 */

    #login .wm8-heading {
      font-size: clamp(27px, 5vw, 46px);
      color: #ac4166;
      font-weight: 900;
      margin: 0 0 12px;
      line-height: 1.3;
    }

    .wm8-subtitle {
      background: #fbe0e9;
      border-radius: 30px;
      padding: 11px 14px;
      color: #87405b;
      font-size: 17px;
      font-weight: bold;
      margin: 0 auto 22px;
      line-height: 1.6;
    }

    /* 四宮格馬卡龍功能按鈕 */

    .wm8-grid {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 12px;
      position: relative;
    }

    #login .wm8-option {
      display: flex;
      align-items: center;
      text-align: left;
      gap: 10px;
      width: 100%;
      max-width: none;
      min-height: 112px;
      margin: 0;
      padding: 15px 10px;
      border: 3px solid white;
      border-radius: 26px;
      box-shadow: 0 5px 12px #ab6a8220;
      color: #78384f;
      transition: transform .2s;
    }

    .wm8-option:active {
      transform: scale(.97);
    }

    .wm8-option.pink {
      background: #f9dce7;
    }

    .wm8-option.cream {
      background: #fff0d9;
    }

    .wm8-option.purple {
      background: #e9e5fb;
    }

    .wm8-option.green {
      background: #dff1e6;
    }

    .wm8-icon {
      font-size: clamp(27px,4vw,43px);
      flex-shrink: 0;
    }

    .wm8-label {
      flex: 1;
      min-width: 0;
    }

    .wm8-label strong {
      display: block;
      font-size: clamp(17px,2.7vw,24px);
      line-height: 1.4;
    }

    .wm8-label small {
      display: block;
      margin-top: 5px;
      font-size: 14px;
      line-height: 1.5;
      color: #76565f;
    }

    .wm8-arrow {
      font-size: 23px;
      color: #bb6281;
      flex-shrink: 0;
    }

    /* 底部蝴蝶結 */

    .wm8-divider {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #d690ac;
      margin: 24px 20px 6px;
      font-size: 28px;
    }

    .wm8-divider::before,
    .wm8-divider::after {
      content: "";
      flex: 1;
      border-top: 3px dotted #eeb5ca;
    }

    #wm8-status {
      font-size: 16px;
      font-weight: bold;
      color: #93445f;
      line-height: 1.6;
    }

    /* 加強緩慢移動的粉色點點 */

    body::before {
      background-size: 23px 23px !important;
      opacity: .42 !important;
      animation: wm8Dots 36s linear infinite !important;
    }

    @keyframes wm8Dots {
      from {
        background-position: 0 0;
      }
      to {
        background-position: 46px -69px;
      }
    }

    @media (max-width: 420px) {
      .wm8-card {
        padding: 24px 13px 16px;
      }

      .wm8-grid {
        gap: 8px;
      }

      #login .wm8-option {
        flex-direction: column;
        justify-content: center;
        text-align: center;
        min-height: 130px;
      }

      .wm8-arrow {
        display: none;
      }

      .wm8-hero {
        min-height: 180px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      body::before,
      body::after,
      .wm8-decoration {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  const cover = document.createElement("section");

  cover.id = "wm8-welcome";
  cover.hidden = true;

  cover.innerHTML = `
    <div class="wm8-ribbon top"></div>
    <div class="wm8-ribbon bottom"></div>

    <div class="wm8-brand">
      💗 暖伴
      <small>Warm Mate</small>
    </div>

    <div class="wm8-card">

      <div class="wm8-bow">🎀</div>

      <div class="wm8-hero">

        <div class="wm8-speech left">
          我們是<br>暖伴 ♡
        </div>

        <img
          class="wm8-couple"
          src="./warm-mate-cover.png"
          alt="阿公和阿嬤溫馨抱抱">

        <div class="wm8-speech right">
          您好！<br>
          一起認識<br>
          新朋友吧 ♡
        </div>

        <span class="wm8-decoration wm8-heart">
          ♡
        </span>

        <span class="wm8-decoration wm8-flower">
          🌷
        </span>

        <span class="wm8-decoration wm8-star">
          ✧
        </span>

      </div>

      <h2 class="wm8-heading">
        ♡ 暖伴歡迎您 ♡
      </h2>

      <div class="wm8-subtitle">
        暖伴陪您度過每個溫暖的日子 ♡
      </div>

      <div class="wm8-grid">

        <button type="button"
          id="wm8-start"
          class="wm8-option pink">

          <span class="wm8-icon">📖</span>

          <span class="wm8-label">
            <strong>第一次使用</strong>
            <small>一步一步認識暖伴</small>
          </span>

          <span class="wm8-arrow">›</span>
        </button>

        <button type="button"
          id="wm8-member"
          class="wm8-option cream">

          <span class="wm8-icon">👤</span>

          <span class="wm8-label">
            <strong>我已經是會員</strong>
            <small>回到自己的暖伴</small>
          </span>

          <span class="wm8-arrow">›</span>
        </button>

        <button type="button"
          id="wm8-demo"
          class="wm8-option purple">

          <span class="wm8-icon">▶️</span>

          <span class="wm8-label">
            <strong>體驗展示版</strong>
            <small>看看暖伴的功能</small>
          </span>

          <span class="wm8-arrow">›</span>
        </button>

        <button type="button"
          id="wm8-profile"
          class="wm8-option green">

          <span class="wm8-icon">🪪</span>

          <span class="wm8-label">
            <strong>我的資料</strong>
            <small>查看個人資料</small>
          </span>

          <span class="wm8-arrow">›</span>
        </button>

      </div>

      <p id="wm8-status" role="status"></p>

      <div class="wm8-divider">🎀</div>

      <p class="muted">
        🌷 銀髮社交陪伴平台・測試版
      </p>

    </div>
  `;

  login.prepend(cover);
  login.classList.add("wm8-mode");

  function hideCover() {
    cover.hidden = true;
    panel.classList.remove("wm8-hide");
  }

  function showCover() {
    cover.hidden = false;
    panel.classList.add("wm8-hide");
    window.scrollTo(0,0);
  }

  function findButton(text) {
    return Array.from(
      panel.querySelectorAll("button")
    ).find(el => el.textContent.includes(text));
  }

  function isWelcome() {
    return $("wmo-title").textContent.trim()
      === "歡迎來到暖伴";
  }

  function syncCover() {
    const welcome = isWelcome();

    if (welcome && login.style.display !== "none") {
      if (cover.hidden) showCover();
    } else {
      hideCover();
    }

    const next = $("wmo-next");
    const member = findButton("我已經是會員");
    const status = $("wmo-error");

    $("wm8-start").disabled =
      !next || next.disabled || next.hidden;

    $("wm8-member").disabled =
      !member || member.disabled;

    $("wm8-profile").disabled =
      !member || member.disabled;

    $("wm8-demo").disabled =
      $("wmo-demo").disabled;

    if (welcome) {
      $("wm8-status").textContent =
        status ? status.textContent : "";
    }
  }

  // 第一次使用：沿用原本的註冊程式

  $("wm8-start").onclick = () => {
    const next = $("wmo-next");

    if (!next || next.disabled || next.hidden) return;

    next.click();
  };

  // 已有會員：由原本程式確認登入狀態

  $("wm8-member").onclick = () => {
    const member = findButton("我已經是會員");

    if (member && !member.disabled) {
      member.click();
    }
  };

  // 展示版

  $("wm8-demo").onclick = () => {
    const demo = $("wmo-demo");

    if (!demo.disabled) demo.click();
  };

  // 我的資料：先確認會員身分

  $("wm8-profile").onclick = () => {
    const member = findButton("我已經是會員");

    if (!member || member.disabled) return;

    member.click();

    $("wm8-status").textContent =
      "請先確認會員身分，再編輯個人資料。";
  };

  // 同步原本的註冊及會員頁面

  const observer = new MutationObserver(syncCover);

  observer.observe(panel, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["hidden", "disabled"]
  });

  observer.observe(login, {
    attributes: true,
    attributeFilter: ["style"]
  });

  syncCover();

  console.log(
    "暖伴 2.0.8 浪漫粉漾封面已載入"
  );

})();
