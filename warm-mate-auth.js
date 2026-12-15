
/* 暖伴 2.0｜正式會員登入系統 */
(() => {
  "use strict";

  const URL =
    "https://lbldcvztgdzwrddnglzyc.supabase.co";

  const KEY =
    "sb_publishable_Ux_ROGdKyRBneN9idsp40g_hb8gMSXP";

  const $ = id => document.getElementById(id);

  const login = $("login");

  if (!login) return;

  const style = document.createElement("style");

  style.textContent = `
    #wm-auth, #wm-member {
      max-width: 440px;
      margin: 25px auto;
      padding: 26px 22px;

      background: #fffdf9;

      border: 1px solid #edd5cb;
      border-radius: 32px;

      box-shadow: 0 6px 24px #80504012;

      text-align: center;
    }

    #wm-auth[hidden],
    #wm-member[hidden],
    #wm-auth [hidden] {
      display: none !important;
    }

    .wm-auth-bear {
      font-size: 68px;

      animation:
        wm-auth-float 3s ease-in-out infinite;
    }

    @keyframes wm-auth-float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-5px);
      }
    }

    #wm-auth h2, #wm-member h2 {
      color: #a74955;
      margin: 12px 0;
    }

    #wm-auth label {
      display: block;

      text-align: left;

      font-size: 18px;
      font-weight: bold;

      margin: 15px 0 8px;
      color: #68443e;
    }

    #wm-auth input {
      font-size: 18px;
      min-height: 52px;

      border-radius: 18px;

      background: #fffaf5;
      border: 1px solid #dfc4bb;
    }

    .wm-password-row {
      display: flex;

      align-items: center;
      gap: 8px;
    }

    .wm-password-row input {
      flex: 1;
      min-width: 0;
    }

    #login #wm-password-toggle {
      width: auto;
      min-width: 65px;

      padding: 8px 12px;
      margin: 0;

      font-size: 15px;

      background: #f5dfd7;
      color: #80534b;
    }

    #login #wm-auth button,
    #login #wm-member button {
      font-size: 18px;
    }

    #wm-auth-status,
    #wm-member-status {
      color: #8e4551;

      background: #fff0e5;

      padding: 14px;
      border-radius: 18px;

      line-height: 1.6;
      font-size: 17px;

      overflow-wrap: anywhere;
    }

    #wm-auth-status:empty,
    #wm-member-status:empty {
      display: none;
    }

    #wm-member-email {
      font-size: 16px;
      overflow-wrap: anywhere;
      color: #816b65;
    }

    #wm-member input,
    #wm-member textarea {
      margin: 8px 0;
    }

    #wm-auth button:disabled,
    #wm-member button:disabled {
      opacity: .55;
    }

    @media (prefers-reduced-motion: reduce) {
      .wm-auth-bear {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  // 保留原本展示版入口

  const demoEnter = window.enterApp;

  const originalButtons = Array.from(
    login.querySelectorAll("button")
  );

  originalButtons.forEach(button => {
    button.hidden = true;
    button.style.display = "none";
  });

  const panel = document.createElement("section");

  panel.id = "wm-auth";

  panel.innerHTML = `
    <div class="wm-auth-bear">🧸</div>

    <h2 id="wm-auth-title">歡迎回到暖伴</h2>

    <p id="wm-auth-description">
      暖暖陪您度過每個溫暖的日子 ♡
    </p>

    <form id="wm-auth-form">

      <div id="wm-email-group">
        <label for="wm-email">
          📧 電子郵件
        </label>

        <input id="wm-email"
          type="email"
          autocomplete="email"
          placeholder="請輸入電子郵件"
          required>
      </div>

      <div id="wm-password-group">
        <label for="wm-password">
          🔑 密碼
        </label>

        <div class="wm-password-row">

          <input id="wm-password"
            type="password"
            autocomplete="current-password"
            placeholder="請輸入密碼"
            required>

          <button id="wm-password-toggle"
            type="button">
            顯示
          </button>

        </div>
      </div>

      <p id="wm-auth-status"
        role="status"
        aria-live="polite"></p>

      <button id="wm-auth-submit"
        class="primary"
        type="submit">
        會員登入
      </button>

    </form>

    <button id="wm-register"
      class="secondary"
      type="button">
      🌷 註冊新會員
    </button>

    <button id="wm-forgot"
      class="secondary"
      type="button">
      忘記密碼
    </button>

    <button id="wm-back-login"
      class="secondary"
      type="button"
      hidden>
      返回登入
    </button>

    <button id="wm-demo"
      class="secondary"
      type="button">
      👵🏻 體驗展示版
    </button>
  `;

  login.appendChild(panel);

  // 獨立正式會員中心

  const member = document.createElement("section");

  member.id = "wm-member";
  member.hidden = true;

  member.innerHTML = `
    <div class="wm-auth-bear">🧸</div>

    <h2>歡迎加入暖伴 ♡</h2>

    <p id="wm-member-email"></p>

    <label for="wm-member-name">
      我的暱稱
    </label>

    <input id="wm-member-name"
      maxlength="30"
      placeholder="暖伴朋友">

    <label for="wm-member-bio">
      自我介紹
    </label>

    <textarea id="wm-member-bio"
      maxlength="300"></textarea>

    <p id="wm-member-status"
      role="status"></p>

    <button id="wm-member-save"
      class="primary"
      type="button">
      儲存我的資料
    </button>

    <p class="notice">
      🌷 暖伴 2.0 會員測試版。
      正式好友與即時聊天功能尚在開發中。
    </p>

    <button id="wm-member-logout"
      class="secondary"
      type="button">
      安全登出
    </button>
  `;

  login.appendChild(member);

  let client = null;
  let mode = "login";
  let busy = false;
  let currentUser = null;
  let revision = 0;

  function status(message) {
    $("wm-auth-status").textContent =
      message || "";
  }

  function memberStatus(message) {
    $("wm-member-status").textContent =
      message || "";
  }

  function cleanURL() {
    const url = new window.URL(location.href);

    url.search = "";
    url.hash = "";

    return url.href;
  }

  function redirectURL() {
    return cleanURL();
  }

  function setBusy(value) {
    busy = value;

    panel.querySelectorAll("button, input")
      .forEach(el => {
        el.disabled = value;
      });

    member.querySelectorAll("button, input, textarea")
      .forEach(el => {
        el.disabled = value;
      });
  }

  function errorMessage(error) {
    const message = String(
      error?.message || ""
    ).toLowerCase();

    if (message.includes("invalid login")) {
      return "電子郵件或密碼不正確。";
    }

    if (message.includes("email not confirmed")) {
      return "請先完成電子郵件驗證。";
    }

    if (
      message.includes("rate limit") ||
      message.includes("too many")
    ) {
      return "操作太頻繁，請稍後再試。";
    }

    if (message.includes("password")) {
      return "請確認密碼符合安全要求。";
    }

    if (
      message.includes("fetch") ||
      message.includes("network")
    ) {
      return "網路連線異常，請確認網路。";
    }

    return "目前無法完成操作，請稍後再試。";
  }

  function setMode(value) {
    mode = value;

    panel.hidden = false;
    member.hidden = true;

    status("");

    const email = $("wm-email");
    const password = $("wm-password");

    const isReset = value === "reset";
    const isForgot = value === "forgot";

    $("wm-email-group").hidden = isReset;
    $("wm-password-group").hidden = isForgot;

    email.required = !isReset;
    password.required = !isForgot;

    password.minLength =
      value === "login" ? 0 : 8;

    password.autocomplete =
      value === "login"
        ? "current-password"
        : "new-password";

    password.value = "";
    password.type = "password";

    $("wm-password-toggle").textContent =
      "顯示";

    $("wm-register").hidden =
      value !== "login";

    $("wm-forgot").hidden =
      value !== "login";

    $("wm-demo").hidden =
      value === "reset";

    $("wm-back-login").hidden =
      value === "login" || value === "reset";

    const titles = {
      login: [
        "歡迎回到暖伴",
        "暖暖陪您度過每個溫暖的日子 ♡",
        "會員登入"
      ],

      register: [
        "加入暖伴大家庭",
        "請輸入電子郵件，設定至少八個字元的密碼。",
        "建立新會員"
      ],

      forgot: [
        "忘記密碼了嗎？",
        "暖暖會陪您重新設定密碼。",
        "寄出密碼重設信"
      ],

      reset: [
        "設定新的密碼",
        "請設定至少八個字元的新密碼。",
        "更新密碼"
      ]
    };

    const labels = titles[value];

    $("wm-auth-title").textContent =
      labels[0];

    $("wm-auth-description").textContent =
      labels[1];

    $("wm-auth-submit").textContent =
      labels[2];
  }

  $("wm-password-toggle").onclick = () => {
    const input = $("wm-password");

    const hidden = input.type === "password";

    input.type = hidden ? "text" : "password";

    $("wm-password-toggle").textContent =
      hidden ? "隱藏" : "顯示";
  };

  $("wm-register").onclick = () => {
    setMode("register");
  };

  $("wm-forgot").onclick = () => {
    setMode("forgot");
  };

  $("wm-back-login").onclick = () => {
    setMode("login");
  };

  async function openMember() {
    const token = ++revision;

    const { data, error } =
      await client.auth.getUser();

    if (token !== revision) return;

    if (error || !data.user) {
      currentUser = null;
      setMode("login");
      status("請重新登入。");
      return;
    }

    currentUser = data.user;

    const id = currentUser.id;

    $("wm-member-email").textContent =
      currentUser.email || "";

    panel.hidden = true;
    member.hidden = false;

    $("wm-member-name").value = "";
    $("wm-member-bio").value = "";

    $("wm-member-save").disabled = true;

    memberStatus("正在讀取會員資料…");

    let result = await client
      .from("profiles")
      .select("id, display_name, bio")
      .eq("id", id)
      .maybeSingle();

    if (token !== revision) return;

    // 第一次登入才建立自己的資料列

    if (!result.error && !result.data) {
      const created = await client
        .from("profiles")
        .insert({
          id,
          display_name: "暖伴朋友",
          bio: "很高興認識大家！"
        });

      if (token !== revision) return;

      if (
        created.error &&
        created.error.code !== "23505"
      ) {
        memberStatus(
          "會員資料建立失敗，請重新登入。"
        );
        return;
      }

      result = await client
        .from("profiles")
        .select("id, display_name, bio")
        .eq("id", id)
        .single();
    }

    if (token !== revision) return;

    if (result.error || !result.data) {
      memberStatus(
        "無法讀取會員資料，請重新登入。"
      );

      return;
    }

    $("wm-member-name").value =
      result.data.display_name || "";

    $("wm-member-bio").value =
      result.data.bio || "";

    $("wm-member-save").disabled = false;

    memberStatus("登入成功，歡迎您 ♡");
  }

  $("wm-auth-form").onsubmit = async event => {
    event.preventDefault();

    if (!client || busy) return;

    const email =
      $("wm-email").value.trim();

    const password =
      $("wm-password").value;

    setBusy(true);
    status("暖暖正在處理…");

    try {
      if (mode === "register") {
        const { error } = await client.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectURL()
          }
        });

        if (error) throw error;

        setMode("login");

        status(
          "若此信箱可以註冊，請到信箱完成驗證後再登入。"
        );

      } else if (mode === "forgot") {
        const { error } =
          await client.auth.resetPasswordForEmail(
            email,
            {
              redirectTo: redirectURL()
            }
          );

        if (error) throw error;

        setMode("login");

        status(
          "若此信箱已有會員帳號，請查看密碼重設信。"
        );

      } else if (mode === "reset") {
        const { error } =
          await client.auth.updateUser({
            password
          });

        if (error) throw error;

        const logout =
          await client.auth.signOut();

        if (logout.error) throw logout.error;

        currentUser = null;
        revision++;

        history.replaceState(
          null, "", cleanURL()
        );

        setMode("login");

        status("密碼已更新，請重新登入。");

      } else {
        const { error } =
          await client.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;

        $("wm-password").value = "";

        await openMember();
      }

    } catch (error) {
      status(errorMessage(error));

    } finally {
      $("wm-password").value = "";
      setBusy(false);
    }
  };

  $("wm-member-save").onclick = async () => {
    if (!currentUser || busy) return;

    const id = currentUser.id;

    const display_name =
      $("wm-member-name").value.trim();

    const bio =
      $("wm-member-bio").value.trim();

    if (!display_name) {
      memberStatus("請輸入您的暱稱。");
      return;
    }

    setBusy(true);

    try {
      const { data, error } = await client
        .from("profiles")
        .update({
          display_name,
          bio
        })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Save failed");
      }

      memberStatus("個人資料已儲存 ♡");

    } catch {
      memberStatus("儲存失敗，請再試一次。");

    } finally {
      setBusy(false);
    }
  };

  $("wm-member-logout").onclick = async () => {
    if (!client || busy) return;

    setBusy(true);

    try {
      const { error } =
        await client.auth.signOut();

      if (error) throw error;

      revision++;
      currentUser = null;

      $("wm-member-email").textContent = "";
      $("wm-member-name").value = "";
      $("wm-member-bio").value = "";

      setMode("login");

      status("已安全登出，下次見 ♡");

    } catch {
      memberStatus("登出失敗，請重新嘗試。");

    } finally {
      setBusy(false);
    }
  };

  // 正式會員與展示版分離

  $("wm-demo").onclick = async () => {
    if (busy) return;

    setBusy(true);

    try {
      if (client) {
        const { error } =
          await client.auth.signOut();

        if (error) throw error;
      }

      currentUser = null;
      revision++;

      $("wm-password").value = "";

      demoEnter();

    } catch {
      status("無法切換展示模式，請重新嘗試。");

    } finally {
      setBusy(false);
    }
  };

  // 初始化 Supabase

  async function initialize() {
    setBusy(true);

    try {
      if (!window.supabase?.createClient) {
        throw new Error("SDK unavailable");
      }

      const recovery =
        new URLSearchParams(
          location.hash.slice(1)
        ).get("type") === "recovery";

      client = window.supabase.createClient(
        URL,
        KEY,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storageKey: "warm-mate-member-v2"
          }
        }
      );

      client.auth.onAuthStateChange(event => {
        if (event === "PASSWORD_RECOVERY") {
          revision++;
          currentUser = null;
          setMode("reset");
        }

        if (event === "SIGNED_OUT") {
          revision++;
          currentUser = null;

          $("wm-member-email").textContent = "";
          $("wm-member-name").value = "";
          $("wm-member-bio").value = "";

          setMode("login");
        }
      });

      const { data, error } =
        await client.auth.getSession();

      if (error) throw error;

      if (
        mode === "reset" ||
        (recovery && data.session)
      ) {
        setMode("reset");

      } else if (data.session) {
        await openMember();

      } else {
        setMode("login");
      }

    } catch {
      status(
        "會員系統暫時無法連線，仍可體驗展示版。"
      );

    } finally {
      setBusy(false);
    }
  }

  initialize();

})();
