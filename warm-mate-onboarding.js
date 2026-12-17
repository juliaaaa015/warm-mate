
/* 暖伴 2.0.4｜暖暖陪您註冊 */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const login = $("login");

  if (!login) return;

  const demoEnter = window.enterApp;

  let step = 0;
  let typingTimer;
  let photoTask = 0;

  const profile = {
    name: "",
    photo: "",
    gender: "",
    calendar: "roc",
    year: "",
    month: "",
    day: ""
  };

  const style = document.createElement("style");

  style.textContent = `
    #wm-onboarding {
      max-width: 460px;
      margin: 20px auto;
      padding: 24px 20px;
      background: #fffdf9;
      border: 1px solid #edd5cb;
      border-radius: 32px;
      box-shadow: 0 6px 24px #80504015;
      text-align: center;
    }

    #wm-onboarding h2 {
      color: #a74955;
      font-size: 27px;
      margin: 16px 0;
    }

    .wmo-bear {
      font-size: 68px;
      animation: wmo-float 3s ease-in-out infinite;
    }

    @keyframes wmo-float {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-6px);
      }
    }

    #wmo-guide {
      background: #e2f1ff;
      color: #234765;
      border: 1px solid #b5dfff;
      border-radius: 28px;
      padding: 16px;
      font-weight: bold;
      line-height: 1.7;
      min-height: 95px;
      box-shadow: 0 0 12px #b5dfff66;
    }

    #wmo-voice {
      background: #edf6ff;
      color: #245985;
      font-size: 16px !important;
      width: auto !important;
      padding: 10px 20px;
    }

    #wmo-content {
      margin: 22px 0;
    }

    #wm-onboarding button {
      font-size: 19px;
      min-height: 52px;
    }

    #wm-onboarding input,
    #wm-onboarding select {
      width: 100%;
      padding: 15px;
      font-size: 20px;
      border: 1px solid #dfc4bb;
      border-radius: 18px;
      background: #fffaf5;
      color: #533b36;
    }

    .wmo-progress {
      display: flex;
      gap: 7px;
      margin: 16px 0;
    }

    .wmo-progress span {
      flex: 1;
      height: 8px;
      border-radius: 10px;
      background: #f3e2db;
    }

    .wmo-progress span.done {
      background: #bb6775;
    }

    .wmo-photo {
      width: 145px;
      height: 145px;
      border-radius: 50%;
      overflow: hidden;
      background: #f7e1da;
      margin: 18px auto;
      display: grid;
      place-items: center;
      font-size: 80px;
      border: 4px solid white;
      box-shadow: 0 0 0 2px #e5b9b0;
    }

    .wmo-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .wmo-choice {
      width: 100%;
      background: #f8e5df;
      color: #69443e;
      border: 2px solid transparent;
    }

    .wmo-choice.selected {
      background: #f1c9cf;
      border-color: #b95060;
      font-weight: bold;
    }

    .wmo-calendar {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
    }

    .wmo-date {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 8px;
    }

    .wmo-date select {
      min-width: 0;
      padding: 12px 5px !important;
      font-size: 17px !important;
    }

    .wmo-date label {
      display: block;
      margin-bottom: 8px;
      font-weight: bold;
    }

    .wmo-summary {
      background: #fff2e5;
      border-radius: 22px;
      padding: 18px;
      text-align: left;
      line-height: 2;
      overflow-wrap: anywhere;
    }

    #wmo-error {
      color: #a13d49;
      font-weight: bold;
      line-height: 1.5;
    }

    #wmo-next:disabled {
      opacity: .6;
    }

    #wm-onboarding [hidden] {
      display: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .wmo-bear {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  login.querySelectorAll("button")
    .forEach(button => {
      button.style.display = "none";
    });

  const panel = document.createElement("section");

  panel.id = "wm-onboarding";

  panel.innerHTML = `
    <div class="wmo-bear">🧸</div>

    <h2 id="wmo-title"></h2>

    <div id="wmo-progress"
      class="wmo-progress"></div>

    <div id="wmo-guide"></div>

    <button id="wmo-voice" type="button">
      🔊 聽暖暖說話
    </button>

    <div id="wmo-content"></div>

    <p id="wmo-error" role="status"></p>

    <button id="wmo-next"
      class="primary" type="button">
      下一步 ♡
    </button>

    <button id="wmo-back"
      class="secondary" type="button">
      ‹ 返回
    </button>

    <button id="wmo-demo"
      class="secondary" type="button">
      👵🏻 體驗展示版
    </button>

    <p class="muted">
      🌷 目前為註冊介面測試版，
      請使用虛構資料。
    </p>
  `;

  login.appendChild(panel);

  const content = $("wmo-content");
  function wm12GreetingVisible(visible) {
    [panel.querySelector(".wmo-bear"), $("wmo-title"), $("wmo-guide"), $("wmo-voice")].forEach(el => {
      if (!el) return;
      el.hidden = !visible;
      if (visible) el.style.removeProperty("display");
      else el.style.setProperty("display","none","important");
    });
  }

  const lessons = [
    {
      title: "歡迎來到暖伴",
      text: "您好呀！我是暖暖。讓我們一起建立您的個人資料吧！"
    },
    {
      title: "您的姓名",
      text: "請告訴暖暖，該怎麼稱呼您呢？"
    },
    {
      title: "您的照片",
      text: "選一張您喜歡的照片吧！也可以使用可愛的預設頭像。"
    },
    {
      title: "您的性別",
      text: "請點選適合您的選項，也可以選擇不公開。"
    },
    {
      title: "您的出生年月日",
      text: "請選擇您的出生年份、月份和日期。"
    },
    {
      title: "確認個人資料",
      text: "看看資料是否正確，有需要都可以返回修改喔！"
    },
    {
      title: "暖暖歡迎您",
      text: "太棒了！您已經完成註冊畫面的體驗。"
    }
  ];

  function speak() {
    wm6Greeting(lessons[step].text);
  }

  function typeGuide(text) {
    clearInterval(typingTimer);

    const box = $("wmo-guide");

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      box.textContent = text;
      return;
    }

    box.textContent = "";

    const letters = Array.from(text);
    let index = 0;

    typingTimer = setInterval(() => {
      if (index >= letters.length) {
        clearInterval(typingTimer);
        return;
      }

      box.textContent += letters[index++];
    }, 75);
  }

  function button(text, action, className) {
    const el = document.createElement("button");

    el.type = "button";
    el.textContent = text;
    el.className = className || "secondary";
    el.onclick = action;

    return el;
  }

  function error(text) {
    $("wmo-error").textContent = text || "";
  }

  function showPhoto(parent) {
    const box = document.createElement("div");

    box.className = "wmo-photo";

    if (profile.photo) {
      const img = document.createElement("img");
      img.src = profile.photo;
      img.alt = "個人照片預覽";

      box.appendChild(img);
    } else {
      box.textContent = "🧸";
    }

    parent.appendChild(box);
  }

  // 照片壓縮與格式轉換

  function compressPhoto(file) {
    return new Promise((resolve, reject) => {
      if (!file || file.size > 30 * 1024 * 1024) {
        reject(new Error("照片太大"));
        return;
      }

      const objectURL = URL.createObjectURL(file);
      const image = new Image();

      image.onload = () => {
        try {
          const scale = Math.min(
            1,
            640 / Math.max(
              image.width,
              image.height
            )
          );

          const canvas =
            document.createElement("canvas");

          canvas.width = Math.max(
            1, Math.round(image.width * scale)
          );

          canvas.height = Math.max(
            1, Math.round(image.height * scale)
          );

          const ctx = canvas.getContext("2d");

          ctx.fillStyle = "#ffffff";
          ctx.fillRect(
            0, 0, canvas.width, canvas.height
          );

          ctx.drawImage(
            image,
            0, 0,
            canvas.width,
            canvas.height
          );

          resolve(
            canvas.toDataURL("image/jpeg", 0.82)
          );

        } catch (e) {
          reject(e);

        } finally {
          URL.revokeObjectURL(objectURL);
        }
      };

      image.onerror = () => {
        URL.revokeObjectURL(objectURL);

        reject(
          new Error("無法讀取此照片")
        );
      };

      image.src = objectURL;
    });
  }

  function photoPicker(camera) {
    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/*";
    input.hidden = true;

    if (camera) {
      input.setAttribute("capture", "user");
    }

    input.onchange = async () => {
      const file = input.files[0];

      if (!file) return;

      const task = ++photoTask;

      $("wmo-next").disabled = true;

      error("暖暖正在處理照片…");

      try {
        const photo = await compressPhoto(file);

        if (task !== photoTask || step !== 2) {
          return;
        }

        profile.photo = photo;
        render();

      } catch {
        if (task === photoTask && step === 2) {
          error(
            "無法讀取照片，請換一張試試。"
          );
        }

      } finally {
        if (task === photoTask) {
          $("wmo-next").disabled = false;
        }
      }
    };

    content.appendChild(input);

    input.click();
  }

  function addOption(select, value, label) {
    const option = document.createElement("option");

    option.value = value;
    option.textContent = label;

    select.appendChild(option);
  }

  function dateSelect(label, id) {
    const wrap = document.createElement("div");
    const title = document.createElement("label");

    title.textContent = label;
    title.htmlFor = id;

    const select = document.createElement("select");

    select.id = id;

    addOption(select, "", label);

    wrap.append(title, select);

    return { wrap, select };
  }

  function birthDate() {
    if (
      !profile.year ||
      !profile.month ||
      !profile.day
    ) return "";

    return [
      profile.year,
      String(profile.month).padStart(2, "0"),
      String(profile.day).padStart(2, "0")
    ].join("-");
  }

  function validBirthDate() {
    if (!birthDate()) return false;

    const now = new Date();

    const date = new Date(
      Number(profile.year),
      Number(profile.month) - 1,
      Number(profile.day)
    );

    return date <= now &&
      Number(profile.year) >= 1900;
  }

  function clearProfile() {
    photoTask++;

    profile.name = "";
    profile.photo = "";
    profile.gender = "";
    profile.calendar = "roc";
    profile.year = "";
    profile.month = "";
    profile.day = "";
  }

  function render() {
    error("");

    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }

    $("wmo-title").textContent =
      lessons[step].title;

    typeGuide(lessons[step].text);

    const progress = $("wmo-progress");

    progress.replaceChildren();

    for (let i = 1; i <= 4; i++) {
      const bar = document.createElement("span");

      if (step >= i) {
        bar.className = "done";
      }

      progress.appendChild(bar);
    }

    content.replaceChildren();

    $("wmo-back").hidden = step === 0;

    $("wmo-next").disabled = false;

    $("wmo-next").textContent =
      step === 0 ? "🌷 第一次使用" :
      step === 5 ? "確認完成 ♡" :
      step === 6 ? "返回歡迎頁" :
      "下一步 ♡";

    if (step === 0) {
      content.appendChild(
        button("我已經是會員", () => {
          error(
            "正式免密碼登入尚未開放，請由工作人員協助。"
          );
        })
      );
    }

    // ① 姓名

    if (step === 1) {
      const input = document.createElement("input");

      input.id = "wmo-name";
      input.placeholder = "請輸入姓名或暱稱";
      input.setAttribute("aria-label", "姓名");
      input.maxLength = 30;
      input.value = profile.name;

      input.oninput = () => {
        profile.name = input.value;
      };

      content.appendChild(input);
    }

    // ② 個人照片

    if (step === 2) {
      showPhoto(content);

      content.append(
        button("📷 現在拍照", () => {
          photoPicker(true);
        }),

        button("🖼️ 從相簿選取", () => {
          photoPicker(false);
        }),

        button("🧸 使用預設頭像", () => {
          photoTask++;
          profile.photo = "";
          render();
        })
      );
    }

    // ③ 性別

    if (step === 3) {
      const choices = [
        ["male", "👴🏻 男性"],
        ["female", "👵🏻 女性"],
        ["other", "其他"],
        ["undisclosed", "不公開"]
      ];

      choices.forEach(([value, label]) => {
        const el = button(
          label,
          () => {
            profile.gender = value;
            render();
          },
          "wmo-choice"
        );

        if (profile.gender === value) {
          el.classList.add("selected");
        }

        el.setAttribute(
          "aria-pressed",
          String(profile.gender === value)
        );

        content.appendChild(el);
      });
    }

    // ④ 出生年月日

    if (step === 4) {
      const calendar =
        document.createElement("div");

      calendar.className = "wmo-calendar";

      [
        ["roc", "民國"],
        ["ad", "西元"]
      ].forEach(([value, label]) => {
        const el = button(label, () => {
          profile.calendar = value;
          render();
        }, "wmo-choice");

        if (profile.calendar === value) {
          el.classList.add("selected");
        }

        el.setAttribute(
          "aria-pressed",
          String(profile.calendar === value)
        );

        calendar.appendChild(el);
      });

      const row = document.createElement("div");

      row.className = "wmo-date";

      const year = dateSelect("年份", "wmo-year");
      const month = dateSelect("月份", "wmo-month");
      const day = dateSelect("日期", "wmo-day");

      const currentYear = new Date().getFullYear();

      const earliest =
        profile.calendar === "roc" ? 1912 : 1900;

      for (let y = currentYear; y >= earliest; y--) {
        addOption(
          year.select,
          y,
          profile.calendar === "roc"
            ? (y - 1911) + "年"
            : y + "年"
        );
      }

      for (let m = 1; m <= 12; m++) {
        addOption(month.select, m, m + "月");
      }

      function updateDays() {
        day.select.replaceChildren();

        addOption(day.select, "", "日期");

        const count =
          profile.year && profile.month
            ? new Date(
                Number(profile.year),
                Number(profile.month),
                0
              ).getDate()
            : 31;

        for (let d = 1; d <= count; d++) {
          addOption(day.select, d, d + "日");
        }

        if (Number(profile.day) > count) {
          profile.day = "";
        }

        day.select.value = profile.day;
      }

      year.select.value = profile.year;
      month.select.value = profile.month;

      year.select.onchange = () => {
        profile.year = year.select.value;
        updateDays();
      };

      month.select.onchange = () => {
        profile.month = month.select.value;
        updateDays();
      };

      day.select.onchange = () => {
        profile.day = day.select.value;
      };

      updateDays();

      row.append(
        year.wrap,
        month.wrap,
        day.wrap
      );

      content.append(calendar, row);
    }

    // ⑤ 資料確認

    if (step === 5) {
      showPhoto(content);

      const summary =
        document.createElement("div");

      summary.className = "wmo-summary";

      const genders = {
        male: "男性",
        female: "女性",
        other: "其他",
        undisclosed: "不公開"
      };

      const values = [
        ["姓名", profile.name],
        ["性別", genders[profile.gender]],
        ["生日", birthDate().replace(/-/g, "/")]
      ];

      values.forEach(([label, value]) => {
        const row = document.createElement("div");
        row.textContent = label + "：" + value;

        summary.appendChild(row);
      });

      const notice = document.createElement("p");

      notice.className = "notice";

      notice.textContent =
        "🔒 目前僅為介面體驗，資料不會上傳或永久保存。";

      content.append(summary, notice);
    }

    // ⑥ 完成體驗

    if (step === 6) {
      const greeting = document.createElement("h3");

      greeting.textContent = "🎉 體驗完成！";

      const notice = document.createElement("p");

      notice.textContent =
        "正式會員登入功能尚未開放，本次沒有建立會員帳號。";

      content.append(greeting, notice);
    }
  }

  $("wmo-next").onclick = () => {
    error("");

    if (step === 1 && !profile.name.trim()) {
      error("請先輸入您的姓名。");
      return;
    }

    if (step === 3 && !profile.gender) {
      error("請選擇一個選項。");
      return;
    }

    if (step === 4 && !validBirthDate()) {
      error("請選擇正確的出生年月日。");
      return;
    }

    if (step === 5) {
      clearProfile();
    }

    if (step === 6) {
      clearProfile();
      step = 0;

    } else {
      step++;
    }

    render();
    speak();

    panel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  $("wmo-back").onclick = () => {
    photoTask++;

    step = step === 6
      ? 0
      : Math.max(0, step - 1);

    render();
    speak();
  };

  $("wmo-voice").onclick = speak;

  $("wmo-demo").onclick = () => {
    clearInterval(typingTimer);

    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
    }

    clearProfile();
    step = 0;
    render();
    clearInterval(typingTimer);

    $("wmo-guide").textContent =
      lessons[0].text;

    demoEnter();
  };

  // ===================================
  // 暖伴 2.0.5 免密碼會員測試
  // ===================================

  const client = window.supabase.createClient(
    "https://lbldcvztgdzwrdnglzyc.supabase.co",
    "sb_publishable_Ux_ROGdKyRBneN9idsp40g_hb8gMSXP",
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: "warm-mate-device-v205"
      }
    }
  );

  let saving = false;

  function setLocked(value) {
    saving = value;

    panel.querySelectorAll("button, input, select")
      .forEach(el => {
        el.disabled = value;
      });
  }

  async function getDeviceUser(create = false) {
    const sessionResult =
      await client.auth.getSession();

    if (sessionResult.error) {
      throw sessionResult.error;
    }

    if (!sessionResult.data.session) {
      if (!create) return null;

      const result =
        await client.auth.signInAnonymously();

      if (result.error) throw result.error;
    }

    const result = await client.auth.getUser();

    if (result.error) throw result.error;

    const user = result.data.user;

    if (!user) {
      throw new Error("invalid_device_session");
    }

    return user;
  }

  async function readProfile(user) {
    const { data, error } = await client
      .from("profiles")
      .select(
        "id,display_name,avatar_url,gender,birth_date,onboarding_completed"
      )
      .eq("id", user.id)
      .maybeSingle();

    if (error) throw error;

    return data;
  }

  async function saveProfileToCloud() {
    const user = await getDeviceUser(true);

    const existing = await readProfile(user);

    // 不覆蓋已完成的會員資料

    if (existing?.onboarding_completed) {
      return existing;
    }

    let avatarPath = null;

    if (profile.photo) {
      const response = await fetch(profile.photo);
      const blob = await response.blob();

      avatarPath = user.id + "/avatar.jpg";

      const upload = await client.storage
        .from("warm-avatars")
        .upload(avatarPath, blob, {
          contentType: "image/jpeg",
          upsert: true
        });

      if (upload.error) throw upload.error;
    }

    const values = {
      display_name: profile.name.trim(),
      avatar_url: avatarPath,
      gender: profile.gender,
      birth_date: birthDate(),
      onboarding_completed: true
    };

    let result;

    if (existing) {
      result = await client
        .from("profiles")
        .update(values)
        .eq("id", user.id)
        .select("id")
        .single();

    } else {
      result = await client
        .from("profiles")
        .insert({
          id: user.id,
          ...values
        })
        .select("id")
        .single();
    }

    if (result.error) throw result.error;

    return await readProfile(user);
  }

  // ===================================
  // 顯示自己的會員照片與姓名
  // ===================================

  async function showMember(data) {
    clearProfile();

    clearInterval(typingTimer);

    wm12GreetingVisible(false);
    $("wmo-title").textContent = "";
    $("wmo-guide").textContent = "";

    $("wmo-progress").hidden = true;

    content.replaceChildren();

    const photoBox =
      document.createElement("div");

    photoBox.className = "wmo-photo";
    photoBox.textContent = "🧸";

    content.appendChild(photoBox);

    if (data.avatar_url) {
      const result = await client.storage
        .from("warm-avatars")
        .createSignedUrl(
          data.avatar_url,
          300
        );

      if (!result.error) {
        const image =
          document.createElement("img");

        image.src = result.data.signedUrl;
        image.alt = "您的會員照片";

        photoBox.replaceChildren(image);
      }
    }

    const name =
      document.createElement("h2");

    name.textContent = data.display_name;

    content.appendChild(name);

    const notice =
      document.createElement("p");

    notice.className = "notice";

    notice.textContent =
      "🔒 個人裝置會員測試版，您的資料已保存。正式交友功能尚未開放。";

    content.appendChild(notice);

    $("wmo-next").hidden = true;
    $("wmo-back").hidden = true;
    $("wmo-demo").hidden = true;

    $("wmo-voice").onclick = null;

    content.appendChild(
      button("🔄 重新確認會員資料", () => {
        location.reload();
      })
    );

    error("");
  }

  // ===================================
  // 保留原本四步驟註冊介面
  // ===================================

  const previousRender = render;

  render = function() {
    wm12GreetingVisible(true);
    panel.classList.remove("wm11-wide","wm12-compact-member");
    $("wmo-voice").onclick = speak;
    previousRender();

    if (step === 0) {
      const memberButton =
        content.querySelector("button");

      if (memberButton) {
        memberButton.onclick = async () => {
          if (saving) return;

          setLocked(true);

          try {
            error("正在確認會員資料，請稍候…");
            const data = await wmReadDeadline((async () => {
              const user = await getDeviceUser(false);
              return user ? await readProfile(user) : null;
            })());

            if (data?.onboarding_completed) {
              await showMember(data);
            } else {
              error(
                "此裝置沒有已完成的會員資料，請勿重複註冊原有帳號。"
              );
            }

          } catch (e) {
            error(
              "無法讀取會員資料，請確認網路或尋求協助。"
            );

            console.warn(
              "Warm Mate:",
              e.code || e.name
            );

          } finally {
            setLocked(false);
          }
        };
      }
    }

    if (step === 5) {
      const notice =
        content.querySelector(".notice");

      if (notice) {
        notice.textContent =
          "🔒 確認後將保存測試會員資料。請只使用虛構姓名、生日及測試照片。";
      }

      $("wmo-next").textContent =
        "建立測試會員 ♡";
    }
  };

  const previousNext =
    $("wmo-next").onclick;

  $("wmo-next").onclick = async () => {
    if (saving) return;

    if (step !== 5) {
      previousNext();
      return;
    }

    setLocked(true);

    error("🧸 暖暖正在保存您的資料…");

    try {
      const data =
        await saveProfileToCloud();

      if (!data?.onboarding_completed) {
        throw new Error("save_not_verified");
      }

      await showMember(data);

    } catch (e) {
      error(
        "資料保存未完成，請確認網路後再試。錯誤代碼：" +
        String(e.code || e.name || "UNKNOWN")
      );

    } finally {
      setLocked(false);
    }
  };

  // ===================================
  // 重新開啟網站時確認登入狀態
  // ===================================

  // Only bound read-only startup work; never time out a database write.
  function wmReadDeadline(task, ms = 8000) {
    let timer;
    return Promise.race([
      task,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("MEMBER_READ_TIMEOUT")), ms);
      })
    ]).finally(() => clearTimeout(timer));
  }

  async function restoreMember() {
    setLocked(true);
    error("正在確認會員狀態，請稍候…");

    try {
      const data = await wmReadDeadline((async () => {
        const user = await getDeviceUser(false);
        return user ? await readProfile(user) : null;
      })());
      error("");

      if (data?.onboarding_completed) {
        await showMember(data);
      }

    } catch (e) {
      error(
        "暫時無法確認會員資料，可再次點選會員入口或體驗展示版。"
      );

    } finally {
      setLocked(false);
    }
  }

 
  // =====================================
  // 暖伴 2.0.6｜我的會員中心
  // =====================================

  const memberStyle = document.createElement("style");

  memberStyle.textContent = `
    .wm6-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0,1fr));
      gap: 12px;
      margin: 20px 0;
    }

    #login .wm6-tile {
      width: 100%;
      min-height: 120px;
      margin: 0;
      padding: 14px 8px;
      font-size: 19px;
      font-weight: bold;
      color: #68443e;
      border: 2px solid #ffffffaa;
      border-radius: 24px;
      box-shadow: 0 4px 12px #80504012;
    }

    .wm6-tile span {
      display: block;
      font-size: 36px;
      margin-bottom: 8px;
    }

    .wm6-editor {
      text-align: left;
      padding: 18px;
      background: #fff5e9;
      border-radius: 24px;
    }

    .wm6-editor label {
      display: block;
      font-weight: bold;
      margin: 16px 0 8px;
    }

    .wm6-editor input,
    .wm6-editor select {
      min-height: 52px;
    }

    .wm6-home-banner {
      padding: 20px;
      background: linear-gradient(
        135deg,#f7d6d8,#fff0da
      );
      border-radius: 24px;
      margin: 16px 0;
    }

    .wm6-home-banner h2 {
      margin: 8px 0 !important;
    }

    #wm-onboarding[hidden] {
      display: none !important;
    }

    #wmo-content .wm6-caption {
      color: #816b65;
      font-size: 16px;
      line-height: 1.6;
    }
  `;

  document.head.appendChild(memberStyle);

  let wm6Member = null;
  let wm6Photo = null;
  let wm6PhotoBusy = false;

  // 確認目前登入者與會員相同

  async function wm6VerifyUser() {
    const user = await getDeviceUser(false);

    if (
      !user ||
      !wm6Member ||
      user.id !== wm6Member.id
    ) {
      throw new Error("SESSION_INVALID");
    }

    return user;
  }

  // 顯示會員頭像

  async function wm6Avatar(parent, data) {
    const box = document.createElement("div");

    box.className = "wmo-photo";
    box.textContent = "🧸";

    parent.appendChild(box);

    if (!data.avatar_url) return box;

    try {
      const result = await client.storage
        .from("warm-avatars")
        .createSignedUrl(data.avatar_url, 300);

      if (result.error) throw result.error;

      const image = document.createElement("img");

      image.src = result.data.signedUrl;
      image.alt = "您的個人照片";

      box.replaceChildren(image);

    } catch {
      const hint = document.createElement("p");

      hint.className = "wm6-caption";
      hint.textContent = "照片暫時無法載入。";

      parent.appendChild(hint);
    }

    return box;
  }

  // 暖暖個人化問候

  var wmVoiceActive;
  function wm6Greeting(text,onEnd) {
    if (!("speechSynthesis" in window)) return;
    const synth=window.speechSynthesis;
    synth.cancel();
    const voice=new SpeechSynthesisUtterance(text);
    wmVoiceActive=voice;
    voice.lang="zh-TW";voice.rate=0.85;voice.volume=1;
    const voices=synth.getVoices();
    const selected=voices.find(v=>v.lang.toLowerCase()==="zh-tw");
    if(selected)voice.voice=selected;
    voice.onend=()=>{if(wmVoiceActive!==voice)return;wmVoiceActive=null;onEnd?.();};
    voice.onerror=()=>{if(wmVoiceActive!==voice)return;wmVoiceActive=null;};
    synth.resume();
    synth.speak(voice);
  }

  // 隱藏原本的註冊操作鍵

  function wm6MemberLayout(title, message) {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    wm15Close();
    wm13Close();
    wm12GreetingVisible(true);
    panel.classList.remove("wm11-wide","wm12-compact-member");
    clearInterval(typingTimer);

    $("wmo-title").textContent = title;
    $("wmo-guide").textContent = message;

    $("wmo-progress").hidden = true;
    $("wmo-next").hidden = true;
    $("wmo-back").hidden = true;
    $("wmo-demo").hidden = true;

    $("wmo-voice").onclick = () => {
      wm6Greeting(message);
    };

    content.replaceChildren();
    const help=button("🧸 暖暖教學",async()=>{if(saving)return;await wm6Home();const grid=content.querySelector(".wm6-grid");if(grid)wm13Start(grid);},"secondary");
    help.id="wm-member-help";
    content.append(help);

    error("");
  }

  // 會員功能尚未開放提示

  function wm6Unavailable(name) {
    error(
      name + "正在準備中，暖暖會陪您慢慢探索！"
    );

    wm6Greeting(
      name + "目前還沒有開放喔。"
    );
  }

  // =====================================
  // 獨立正式會員首頁
  // =====================================


  // 暖伴 2.1.1：獨立會員首頁及功能導覽（社交功能仍未開放）
  const wm11Items = [
    ["🤝","認識新朋友","朋友","您可以在這裡練習搜尋朋友、邀請與管理好友。"],
    ["💬","我的聊天","聊天","您可以和虛構好友練習文字、貼圖和語音聊天。"],
    ["🎨","興趣社團","社團","未來可在這裡探索自己喜歡的興趣社團。"],
    ["📅","相約活動","活動","未來可在這裡查看活動與報名資訊。"],
    ["📷","生活分享","分享","未來可在這裡分享生活點滴。"],
    ["👤","我的資料","我的","您可以查看及修改自己的會員資料。"]
  ];
  const wm11Style = document.createElement("style");
  wm11Style.textContent = `
    #wm-onboarding.wm11-wide {
      width:100%!important;max-width:1050px!important;
      padding:20px clamp(14px,3vw,32px) 12px!important;
      margin:18px auto 0!important;border-radius:30px!important;
    }
    #wm-onboarding.wm11-wide>.wmo-bear,
    #wm-onboarding.wm11-wide>#wmo-title,
    #wm-onboarding.wm11-wide>#wmo-guide,
    #wm-onboarding.wm11-wide>#wmo-voice {display:none!important}
    #wm-onboarding.wm11-wide::after {display:none}
    #wm-onboarding.wm11-wide #wmo-content {margin:0}
    .wm11-brand {display:flex;align-items:center;justify-content:space-between;gap:10px;
      padding:4px 3px 10px;border-bottom:2px dotted #edb8ca;text-align:left}
    .wm11-brand strong {font-size:26px;color:#963b58}
    .wm11-brand small {display:block;font-size:14px;color:#78535f}
    #login .wm11-brand button {width:auto;max-width:none;margin:0;font-size:16px;min-height:48px;padding:8px 12px}
    #wm-onboarding .wm11-banner {display:flex;align-items:center;gap:18px;text-align:left;padding:16px;margin:14px 0!important}
    #wm-onboarding .wm11-banner .wmo-photo {width:86px;height:86px;font-size:48px;flex:none;margin:0}
    .wm11-banner h2 {font-size:clamp(20px,3vw,28px)!important;overflow-wrap:anywhere}
    .wm11-banner p {margin:6px 0;line-height:1.5}
    .wm11-banner-text {min-width:0;flex:1}
    #wm-onboarding.wm11-wide .wm6-grid {gap:12px;margin:14px 0;grid-template-columns:repeat(2,minmax(0,1fr))}
    #login #wm-onboarding.wm11-wide .wm6-tile {max-width:none;min-height:112px;font-size:20px}
    #wm-onboarding .wm11-nav {position:sticky;bottom:0;z-index:12;display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;
      padding:8px 4px calc(8px + env(safe-area-inset-bottom));background:#fff7fa;
      border:1px solid #edc0d0;border-radius:22px;box-shadow:0 -4px 14px #ac52751a}
    #login #wm-onboarding .wm11-nav button {margin:0;max-width:none;min-width:0;min-height:60px;
      font-size:16px;padding:5px 2px;background:transparent;color:#754353}
    #login #wm-onboarding .wm11-nav button[aria-current="page"] {background:#f5d5e2;color:#87304f;font-weight:bold}
    .wm11-nav span {display:block;font-size:24px}
    .wm11-feature {padding:24px 12px;min-height:200px;display:grid;align-content:center;justify-items:center}
    .wm11-feature-icon {font-size:58px}
    .wm11-feature p {max-width:42ch;line-height:1.7}
    .wm11-feature .notice {font-weight:bold}
    #login #wm-onboarding .wm11-return {max-width:none;font-size:18px;margin:12px auto}
    @media(min-width:700px){#wm-onboarding.wm11-wide .wm6-grid {grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(max-width:380px){#wm-onboarding .wm11-banner {gap:10px;padding:10px}
      #wm-onboarding .wm11-banner .wmo-photo {width:64px;height:64px;font-size:38px}
      #login #wm-onboarding.wm11-wide .wm6-tile {font-size:17px}}
  `;
  document.head.appendChild(wm11Style);
  const compactMemberStyle = document.createElement("style");
  compactMemberStyle.textContent = `
    #wm-onboarding.wm12-compact-member > .wmo-bear,
    #wm-onboarding.wm12-compact-member > #wmo-title,
    #wm-onboarding.wm12-compact-member > #wmo-guide,
    #wm-onboarding.wm12-compact-member > #wmo-voice {display:none!important}
    #wm-onboarding.wm12-compact-member #wmo-content {margin:4px 0 14px}
    #wm-onboarding.wm12-compact-member #wmo-content > .wmo-photo {margin:8px auto 14px}
  `;
  document.head.appendChild(compactMemberStyle);

  function wm11Scroll() {
    window.scrollTo(0,0);
  }

  function wm11Header(message) {
    const header = document.createElement("div");
    header.className = "wm11-brand";
    const brand = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = "♡ 暖伴";
    const sub = document.createElement("small");
    sub.textContent = "Warm Mate・會員測試版";
    brand.append(title,sub);
    header.append(brand,button("🧸 聽暖暖說話",()=>wm6Greeting(message)));
    content.appendChild(header);
  }

  function wm11Nav(active) {
    const nav = document.createElement("div");
    nav.className = "wm11-nav";
    nav.setAttribute("role","navigation");
    nav.setAttribute("aria-label","會員功能導覽");
    [["🏠","首頁",-1],["🤝","朋友",0],["💬","聊天",1],["👤","我的",5]].forEach(([icon,label,i])=>{
      const b = button("",()=>wm11Go(i));
      const s = document.createElement("span");
      s.textContent=icon;
      s.setAttribute("aria-hidden","true");
      b.append(s,document.createTextNode(label));
      if(active===i)b.setAttribute("aria-current","page");
      nav.appendChild(b);
    });
    content.appendChild(nav);
  }

  // 2.1.4: fictional friend prototype, session memory only, no database calls.
  const wm14People=[
    {id:"WM-1001",name:"小花阿姨",icon:"🌷",interest:"園藝、散步"},
    {id:"WM-1002",name:"阿福伯伯",icon:"🧢",interest:"下棋、音樂"},
    {id:"WM-1003",name:"美美阿姨",icon:"🌼",interest:"畫畫、唱歌"},
    {id:"WM-1004",name:"陽光叔叔",icon:"🌞",interest:"運動、旅行"}
  ];
  let wm14Owner=null, wm14State={};
  const wm14Style=document.createElement("style");
  wm14Style.textContent=`
    .wm14-area{text-align:left;color:#754353}
    .wm14-area h2{margin:14px 0 8px;font-size:26px}
    .wm14-area p{line-height:1.6}
    .wm14-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0}
    #login .wm14-tabs button{margin:0;max-width:none;min-height:56px;font-size:17px;padding:8px 3px}
    #login .wm14-tabs button[aria-pressed=true]{background:#a74e70;color:white}
    .wm14-search{width:100%;box-sizing:border-box;border:2px solid #e5bdcd;border-radius:16px;padding:13px;font-size:19px;background:white;color:#613c49}
    .wm14-card{border:2px dashed #e8becd;border-radius:24px;background:#fff9f2;padding:16px;margin:12px 0;display:grid;gap:8px}
    .wm14-person{display:flex;align-items:center;gap:14px}
    .wm14-avatar{width:64px;height:64px;flex:none;display:grid;place-items:center;border-radius:50%;background:#f7dce8;font-size:36px}
    .wm14-name{font-size:22px;font-weight:bold;overflow-wrap:anywhere}
    .wm14-meta{font-size:17px;line-height:1.6}
    .wm14-actions{display:flex;flex-wrap:wrap;gap:8px}
    #login .wm14-actions button{flex:1 1 125px;max-width:none;margin:0;min-height:48px;font-size:17px;padding:9px}
    .wm14-help{background:#e7f3ff;border-radius:22px;padding:14px;color:#274b65}
    .wm14-status{min-height:1.6em;font-weight:bold;color:#8d365b}
    @media(max-width:380px){#login .wm14-tabs button{font-size:15px}}
  `;
  document.head.appendChild(wm14Style);


  function wm22FriendsPreview(){
    if(!wm6Member||saving)return;
    const owner=wm6Member.id;
    const message="您可以建立好友編號，自行決定是否開放搜尋。這是好友功能測試版。";
    wm6MemberLayout("認識新朋友",message);
    panel.classList.add("wm11-wide");wm11Header(message);
    const area=document.createElement("section");area.className="wm14-area";
    const make=(tag,value,cls)=>{const el=document.createElement(tag);el.textContent=value;if(cls)el.className=cls;return el;};
    const card=()=>{const el=document.createElement("section");el.className="wm14-card";return el;};
    const status=make("p","","wm14-status");status.setAttribute("role","status");
    let directory=null,busy=false,selected=0,epoch=0;
    const active=()=>area.isConnected&&wm6Member?.id===owner;
    const verify=async()=>{if(!active())throw Error("STALE");const u=await wm6VerifyUser();if(u.id!==owner||!active())throw Error("STALE");};
    const unwrap=r=>{if(r.error)throw r.error;return r.data;};
    const run=async(fn)=>{if(busy||!active())return;busy=true;status.textContent="暖暖正在處理…";sync();try{await verify();await fn();}catch(e){if(active())status.textContent="操作未確認成功，請重新整理後再試。";}finally{busy=false;if(active())sync();}};
    area.append(make("h2","🤝 我的朋友"),make("p","🌷 好友功能測試・請只與信任的人交換編號。真人邀請仍在測試階段。","notice"));
    const identity=card();
    const code=make("strong","載入中…","wm14-name");code.style.display="block";code.style.overflowWrap="anywhere";
    const privacy=make("p","正在確認搜尋設定");
    identity.append(make("h3","🪪 我的暖伴好友編號"),code,privacy,make("p","開放搜尋後，知道完整編號的會員可以查到您的顯示名稱。不公開生日、照片或其他個人資料。","wm14-meta"));
    const actions=document.createElement("div");actions.className="wm14-actions";
    const copy=button("複製編號",()=>{if(!directory||!active())return;navigator.clipboard?.writeText(directory.friend_code).then(()=>{if(active())status.textContent="已複製好友編號 ♡";}).catch(()=>{if(active())status.textContent="請長按上方編號手動複製。";});if(!navigator.clipboard)status.textContent="請長按上方編號手動複製。";});
    const enable=button("開啟好友搜尋",()=>run(async()=>{
      if(!directory)return;
      const next=!directory.discoverable;
      if(next&&!confirm("開啟後，知道完整好友編號的會員可以查到您的顯示名稱。確定開啟？")){status.textContent="已取消。";return;}
      await verify();
      directory=unwrap(await client.from("friend_directory").update({discoverable:next}).eq("user_id",owner).select("friend_code,discoverable").single());
      if(active()){status.textContent=next?"已開啟好友搜尋。":"已關閉好友搜尋。";paint();}
    }));
    actions.append(copy,enable);identity.append(actions);area.append(identity,status);
    const binding=card();binding.hidden=true;
    const email=document.createElement("input");email.type="email";email.autocomplete="email";email.placeholder="請輸入電子郵件";email.setAttribute("aria-label","電子郵件");
    const token=document.createElement("input");token.inputMode="numeric";token.autocomplete="one-time-code";token.placeholder="請輸入驗證碼";token.setAttribute("aria-label","電子郵件驗證碼");
    let pendingEmail="";
    binding.append(make("h3","🔐 保護我的帳號"),make("p","驗證電子郵件後即可使用真人好友，原有資料會保留。"),email,button("寄送驗證信",()=>run(async()=>{const u=await wm6VerifyUser();if(!u.is_anonymous)return;const address=email.value.trim();if(!email.checkValidity()||!address){status.textContent="請輸入有效的電子郵件。";return;}unwrap(await client.auth.updateUser({email:address}));pendingEmail=address;status.textContent="請查看驗證信。如果信中有驗證碼，請輸入下方。";})),token,button("確認驗證碼",()=>run(async()=>{if(!pendingEmail||!/^\\d{6,10}$/.test(token.value.trim())){status.textContent="請先寄送驗證信並輸入驗證碼。";return;}const result=unwrap(await client.auth.verifyOtp({email:pendingEmail,token:token.value.trim(),type:"email_change"}));if(result.user?.id!==owner)throw Error("SESSION_INVALID");await finishBinding();})),button("我已完成驗證",()=>run(finishBinding)));area.append(binding);
    async function finishBinding(){const refreshed=unwrap(await client.auth.refreshSession());if(refreshed.user?.id!==owner||refreshed.user.is_anonymous){status.textContent="尚未完成驗證，請確認信箱。";return;}if(active())wm22FriendsPreview();}
    const tabs=document.createElement("div");tabs.className="wm14-tabs";tabs.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";
    const list=card();const choices=["🔍 找朋友","💌 收到邀請","📤 送出邀請","🤝 我的好友"];
    const bs=choices.map((t,i)=>button(t,()=>{selected=i;paint();},"secondary"));tabs.append(...bs);
    let searchButton=null;
    function sync(){
      code.textContent=directory?.friend_code||"尚未取得編號";
      privacy.textContent=directory?(directory.discoverable?"好友搜尋：開啟":"好友搜尋：關閉"):"尚未確認搜尋設定";
      copy.disabled=busy||!directory;enable.disabled=busy||!directory;
      enable.textContent=directory?.discoverable?"關閉好友搜尋":"開啟好友搜尋";
      if(searchButton)searchButton.disabled=busy||!directory?.discoverable;
    }
    function paint(){
      const ticket=++epoch;searchButton=null;
      bs.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===selected)));
      list.replaceChildren(make("h3",choices[selected]));
      if(selected===0){
        const input=document.createElement("input");input.className="wm14-search";input.placeholder="輸入完整暖伴好友編號";input.setAttribute("aria-label","好友編號");input.maxLength=19;input.autocapitalize="characters";input.spellcheck=false;
        const results=document.createElement("div");
        input.addEventListener("input",()=>results.replaceChildren());
        searchButton=button("🔍 搜尋朋友",()=>run(async()=>{
          const query=input.value.trim().toUpperCase();results.replaceChildren();
          if(!/^WM-[0-9A-F]{16}$/.test(query)){status.textContent="請輸入完整好友編號。";return;}
          if(query===directory.friend_code){status.textContent="這是您自己的好友編號。";return;}
          const data=unwrap(await client.rpc("find_friend_by_code",{code:query}));
          if(!active()||ticket!==epoch||input.value.trim().toUpperCase()!==query)return;
          if(!data?.length){results.append(make("p","找不到朋友，請確認編號及對方的搜尋設定。"));status.textContent="搜尋完成。";return;}
          for(const person of data){const row=card();row.append(make("strong","🧸 "+person.display_name,"wm14-name"));
            const invite=button("💌 發送好友邀請",()=>run(async()=>{
              if(!confirm("確定邀請 "+person.display_name+" 成為好友？")){status.textContent="已取消。";return;}
              await verify();
              const sent=await client.from("friend_requests").insert({recipient_id:person.user_id}).select("id,status").single();
              if(sent.error?.code==="23505"){status.textContent="您與這位朋友已有邀請紀錄。";return;}
              unwrap(sent);
              if(active()){selected=2;paint();status.textContent="已送出好友邀請 ♡";}
            }),"primary");row.append(invite);results.append(row);}
          status.textContent="搜尋完成。";
        }),"primary");
        list.append(input,searchButton,results,make("p","雙方須開啟好友搜尋，才能透過完整編號找到朋友。","wm14-meta"));
      }else{
        const output=document.createElement("div");
        list.append(output);
        const load=async()=>{
          if(!active()||ticket!==epoch)return;
          output.replaceChildren(make("p","正在載入…"));
          try{
            await verify();
            const data=unwrap(await client.rpc("list_friend_connections"));
            if(!active()||ticket!==epoch)return;
            const rows=(data||[]).filter(p=>selected===1?p.direction==="incoming"&&p.status==="pending":selected===2?p.direction==="outgoing":p.status==="accepted");
            output.replaceChildren();
            if(!rows.length)output.append(make("p","目前沒有紀錄。"));
            for(const p of rows){
              const item=card();
              item.append(make("strong","🧸 "+p.display_name,"wm14-name"),make("p",({pending:"等待回覆",accepted:"已成為好友",rejected:"邀請已婉拒"})[p.status]||"未知狀態"));
              if(selected===1){
                const decide=(next)=>run(async()=>{
                  if(!confirm(next==="accepted"?"確定接受這位朋友？":"確定婉拒這個邀請？")){status.textContent="已取消。";return;}
                  await verify();
                  unwrap(await client.from("friend_requests").update({status:next}).eq("id",p.request_id).eq("status","pending").select("id,status").single());
                  if(active()){status.textContent=next==="accepted"?"已成為好友 ♡":"已婉拒邀請。";paint();}
                });
                const controls=document.createElement("div");controls.className="wm14-actions";
                controls.append(button("💗 接受",()=>decide("accepted"),"primary"),button("婉拒",()=>decide("rejected"),"secondary"));item.append(controls);
              }
              output.append(item);
            }
          }catch{if(active()&&ticket===epoch)output.replaceChildren(make("p","無法載入，請按重新整理再試。"));}
        };
        list.append(button("重新整理",()=>void load(),"secondary"));
        void load();
      }
      sync();
    }
    area.append(tabs,list);
    const practice=card();practice.append(make("h3","🧸 練習交朋友"),make("p","和虛構人物練習，不會影響真人好友。"),button("開始練習",wm14Friends,"primary"));
    area.append(practice,button("🏠 返回首頁",wm6Home,"secondary wm11-return"));
    content.append(area);wm11Nav(0);paint();wm11Scroll();
    void run(async()=>{
      const user=await wm6VerifyUser();if(user.is_anonymous){binding.hidden=false;status.textContent="請先驗證電子郵件，即可取得好友編號。";return;}
      directory=unwrap(await client.from("friend_directory").select("friend_code,discoverable").eq("user_id",owner).maybeSingle());
      if(!directory){await verify();const created=await client.from("friend_directory").insert({user_id:owner}).select("friend_code,discoverable").single();if(created.error?.code==="23505"){directory=unwrap(await client.from("friend_directory").select("friend_code,discoverable").eq("user_id",owner).single());}else directory=unwrap(created);}
      if(active()){status.textContent="好友編號已準備好 ♡";paint();}
    });
  }

  function wm14Friends(){
    if(!wm6Member||saving)return;
    if(wm14Owner!==wm6Member){wm14Owner=wm6Member;wm14State={"WM-1003":"incoming","WM-1004":"friend"};}
    const message="這裡可以練習認識新朋友。這些都是虛構人物，不會真的送出邀請。";
    wm6MemberLayout("認識新朋友",message);
    panel.classList.add("wm11-wide");
    wm11Header(message);
    const area=document.createElement("section");area.className="wm14-area";
    const h=document.createElement("h2");h.textContent="🤝 認識新朋友";
    const warning=document.createElement("p");warning.className="notice";warning.textContent="🌷 操作練習版・全部為虛構好友，離開或重新整理後可能重置，不會傳送任何真實邀請。";
    const help=document.createElement("div");help.className="wm14-help";help.textContent="🧸 暖暖：可以搜尋名字或好友代碼，找到喜歡的朋友，再按下邀請。";
    help.append(button("🔊 聽暖暖說明",()=>wm6Greeting(help.firstChild.textContent),"secondary"));
    const tabs=document.createElement("div");tabs.className="wm14-tabs";
    const search=document.createElement("input");search.className="wm14-search";search.type="search";search.placeholder="搜尋名字或好友代碼";search.setAttribute("aria-label","搜尋朋友");
    const status=document.createElement("p");status.className="wm14-status";status.setAttribute("role","status");
    const list=document.createElement("div");let tab=0;
    const tabButtons=["🔍 找朋友","💌 好友申請","👥 我的好友"].map((label,i)=>button(label,()=>{tab=i;status.textContent="";paint();},"secondary"));
    tabs.append(...tabButtons);
    function paint(){
      tabButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===tab)));
      search.hidden=tab!==0;
      list.replaceChildren();
      const q=search.value.trim().toLowerCase();
      const people=wm14People.filter(p=>{
        const st=wm14State[p.id];
        if(st==="blocked"||st==="reported")return false;
        if(tab===1)return st==="incoming";
        if(tab===2)return st==="friend";
        return st!=="friend"&&st!=="incoming"&&(!q||(p.name+" "+p.id).toLowerCase().includes(q));
      });
      if(!people.length){const empty=document.createElement("p");empty.textContent=["找不到符合的朋友。","目前沒有新的好友申請。","目前沒有好友。"][tab];list.append(empty);}
      people.forEach(p=>{
        const card=document.createElement("article");card.className="wm14-card";
        const row=document.createElement("div");row.className="wm14-person";
        const avatar=document.createElement("span");avatar.className="wm14-avatar";avatar.textContent=p.icon;
        const detail=document.createElement("div");
        const name=document.createElement("div");name.className="wm14-name";name.textContent=p.name;
        const meta=document.createElement("div");meta.className="wm14-meta";meta.textContent=p.interest+" · "+p.id;
        detail.append(name,meta);row.append(avatar,detail);card.append(row);
        const actions=document.createElement("div");actions.className="wm14-actions";
        const change=(state,msg)=>{wm14State[p.id]=state;status.textContent=msg;paint();};
        const st=wm14State[p.id];
        if(tab===1){actions.append(button("💗 接受",()=>change("friend","已練習接受 "+p.name+" 的邀請"),"primary"),button("婉拒",()=>change("declined","已婉拒練習邀請"),"secondary"));}
        else if(tab===2){actions.append(button("移除好友",()=>{if(confirm("移除這位練習好友？"))change("","已移除練習好友");},"secondary"));}
        else if(st==="pending"){actions.append(button("取消邀請",()=>change("","已取消練習邀請"),"secondary"));const pending=document.createElement("p");pending.textContent="💌 已送出練習邀請";card.append(pending);}
        else{actions.append(button("💌 加為好友",()=>change("pending","已送出練習邀請給 "+p.name),"primary"));}
        actions.append(button("封鎖",()=>{if(confirm("封鎖這位虛構好友？"))change("blocked","已練習封鎖");},"secondary"),button("檢舉",()=>{if(confirm("送出模擬檢舉？不會傳送真實資料。"))change("reported","已完成模擬檢舉");},"secondary"));
        card.append(actions);list.append(card);
      });
    }
    search.addEventListener("input",paint);
    area.append(h,warning,help,tabs,search,status,list,button("🏠 返回首頁",wm6Home,"secondary wm11-return"));
    content.append(area);wm11Nav(0);paint();wm11Scroll();
  }

  // 2.1.5: private, fictional chat practice. Nothing is transmitted or persisted.
  let wm15Owner=null, wm15History={}, wm15Cleanup=null;
  function wm15Close(){if(wm15Cleanup){const cleanup=wm15Cleanup;wm15Cleanup=null;cleanup();}}
  function wm15Prepare(){
    if(wm14Owner!==wm6Member){wm14Owner=wm6Member;wm14State={"WM-1003":"incoming","WM-1004":"friend"};}
    if(wm15Owner!==wm6Member){Object.values(wm15History).flat().forEach(item=>{if(item.kind==="audio")URL.revokeObjectURL(item.value);});wm15Owner=wm6Member;wm15History={};}
  }
  const wm15Style=document.createElement("style");
  wm15Style.textContent=`
    .wm15-area{text-align:left;color:#754353}
    .wm15-area h2{margin:14px 0 8px;font-size:26px}
    .wm15-messages{background:#fff9f4;border:2px dashed #edc2d2;border-radius:24px;padding:12px;min-height:180px;max-height:360px;overflow:auto;display:flex;flex-direction:column;gap:10px}
    .wm15-bubble{align-self:flex-start;max-width:88%;padding:12px 15px;border-radius:22px 22px 22px 5px;background:#fff;color:#654651;overflow-wrap:anywhere;font-size:19px;line-height:1.5}
    .wm15-bubble.mine{align-self:flex-end;border-radius:22px 22px 5px 22px;background:#f8dbe7}
    .wm15-bubble small{display:block;font-size:13px;color:#795964;margin-top:5px}
    .wm15-bubble audio,.wm15-record audio{width:min(250px,100%);display:block;margin:8px 0}
    .wm15-actions{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}
    #login .wm15-quick:not([hidden]){display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
    #login .wm15-quick button{width:100%;min-width:0;overflow-wrap:anywhere}
    #login .wm15-actions button{flex:1 1 110px;max-width:none;margin:0;min-height:48px;padding:8px;font-size:17px}
    .wm15-input{width:100%;border:2px solid #e6b7ca;border-radius:20px;padding:12px;font-size:19px;background:white;color:#654651;resize:vertical}
    .wm15-record{padding:10px;border-radius:18px;background:#e7f3ff}
    #login .wm15-area [hidden]{display:none!important}
    #login .wm15-area .wm15-toolbar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0}
    #login .wm15-toolbar button{width:100%;max-width:none;margin:0;min-height:48px;padding:8px 4px;font-size:17px}
    #login .wm15-area .wm15-composer{display:flex;align-items:center;gap:8px;margin-top:12px}
    #login .wm15-composer textarea{min-width:0;flex:1;margin:0;box-sizing:border-box;min-height:52px}
    #login .wm15-composer button{width:auto;flex:none;margin:0;min-height:52px;padding:10px 16px}
    #login .wm15-area .wm15-roomhead{display:flex;gap:8px;margin-bottom:12px}
    #login .wm15-roomhead button{flex:1;width:auto;max-width:none;margin:0;min-height:44px;font-size:16px;padding:8px}
    #login .wm15-area .wm15-stickers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-height:260px;overflow:auto;padding:8px;background:#fff7fa;border-radius:20px}
    #login .wm15-stickers button{margin:0;padding:5px;width:100%;max-width:none;background:white;min-width:0}
    .wm15-picture{display:block;width:100%;aspect-ratio:1;object-fit:contain;border-radius:12px}
    .wm15-bubble .wm15-picture{width:150px;max-width:100%;aspect-ratio:auto}
    .wm15-preview{padding:12px;background:#fff5f9;border:1px solid #e8b5ca;border-radius:20px;text-align:center}
    .wm15-preview img{width:150px;max-width:100%;margin:auto}
    #login .wm15-area .wm15-messages{min-height:clamp(220px,38vh,400px);max-height:52vh}
    #login .wm15-area .wm15-roomnotice{font-size:14px;margin:6px 0 12px;padding:6px}
    #login .wm15-area .wm15-roomtitle{margin:6px 0;font-size:24px}
  `;
  document.head.appendChild(wm15Style);
  function wm15Chats(person,tutorial=false){
    if(!wm6Member||saving)return;
    wm15Prepare();
    const message="這是聊天練習區。所有好友都是虛構的，訊息只留在目前頁面工作階段，不會傳送給其他人。";
    wm6MemberLayout("我的聊天",message);
    panel.classList.add("wm11-wide");wm11Header(message);
    const area=document.createElement("section");area.className="wm15-area";
    const heading=document.createElement("h2");heading.textContent=person?person.icon+" "+person.name:"💬 我的聊天";
    const notice=document.createElement("p");notice.className="notice";notice.textContent="🌷 虛構好友聊天練習・重新整理後清除。請勿輸入真實個資。";
    if(person){heading.classList.add("wm15-roomtitle");notice.classList.add("wm15-roomnotice");}area.append(heading,notice);
    if(!person){
      const friends=wm14People.filter(p=>wm14State[p.id]==="friend");
      friends.forEach(p=>{
        const card=document.createElement("div");card.className="wm14-card";
        const b=button(p.icon+" "+p.name+"　›",()=>wm15Chats(p),"secondary");
        const count=document.createElement("small");count.textContent=(wm15History[p.id]?.length||0)+" 則練習訊息";
        card.append(b,count);area.append(card);
      });
      if(!friends.length){const empty=document.createElement("p");empty.textContent="目前沒有練習好友，請先到朋友功能接受邀請。";area.append(empty);}
      area.append(button("🤝 前往朋友",wm14Friends),button("🏠 返回首頁",wm6Home));
    }else{
      if(!tutorial&&wm14State[person.id]!=="friend"){wm15Chats();return;}
      const roomhead=document.createElement("div");roomhead.className="wm15-roomhead";roomhead.append(button("‹ 聊天名單",()=>wm15Chats()));
      const help=button("🧸 聽暖暖說明",()=>wm6Greeting("可以輸入文字、使用建議回覆、貼圖或錄音。錄音可以先試聽，再決定是否加入練習聊天室。"));
      roomhead.append(help);area.append(roomhead);
      const log=document.createElement("div");log.className="wm15-messages";log.setAttribute("role","log");log.setAttribute("aria-label","練習聊天紀錄");
      const input=document.createElement("textarea");input.className="wm15-input";input.rows=1;input.maxLength=500;input.placeholder="想跟朋友說什麼呢？";input.setAttribute("aria-label","聊天訊息");
      const status=document.createElement("p");status.setAttribute("role","status");
      const history=wm15History[person.id]||(wm15History[person.id]=[]);
      const make=(kind,value)=>{if(history.length>=100){status.textContent="本次練習已達100則訊息上限。";return false;}history.push({kind,value,time:new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})});paint();return true;};
      function paint(){
        log.replaceChildren();
        const hello=document.createElement("div");hello.className="wm15-bubble";hello.textContent="您好呀！這是暖伴的練習聊天室 ♡";log.append(hello);
        history.forEach(item=>{
          const bubble=document.createElement("div");bubble.className="wm15-bubble mine";
          if(item.kind==="audio"){const audio=document.createElement("audio");audio.controls=true;audio.src=item.value;bubble.append(audio);}
          else if(item.kind==="picture"){const img=document.createElement("img");img.className="wm15-picture";img.src=item.value.src;img.alt=item.value.label;bubble.append(img);}
          else bubble.textContent=item.value;
          const t=document.createElement("small");t.textContent=item.time+"・練習訊息";bubble.append(t);log.append(bubble);
        });
        log.scrollTop=log.scrollHeight;
      }
      const actions=document.createElement("div");actions.className="wm15-actions";
      const quick=document.createElement("div");quick.className="wm15-actions wm15-quick";quick.hidden=true;
      ["早安呀！","吃飽了嗎？","今天好嗎？","謝謝您 ♡","晚安～","祝您有美好的一天！"].forEach(t=>quick.append(button(t,()=>{input.value=t;quick.hidden=true;if(tutorial&&area.wmTourAdvance?.("quick"))input.blur();else input.focus();})));
      const stickers=document.createElement("div");stickers.className="wm15-stickers";stickers.hidden=true;
      const preview=document.createElement("div");preview.className="wm15-preview";preview.hidden=true;
      const labels=["早安！","一起聊天吧♡","想你喔♡","您真棒！","喝杯茶吧～","一起運動！","謝謝您♡","抱抱♡","一起唱歌♪","來畫畫吧！","下棋嗎？","晚安～"];
      const sheet=new Image();
      sheet.onload=()=>{
        if(!alive)return;
        labels.forEach((label,i)=>{
          const w=sheet.naturalWidth/4,h=sheet.naturalHeight/3;
          const canvas=document.createElement("canvas");canvas.width=Math.round(w);canvas.height=Math.round(h);
          canvas.getContext("2d").drawImage(sheet,(i%4)*w,Math.floor(i/4)*h,w,h,0,0,canvas.width,canvas.height);
          const src=canvas.toDataURL("image/png");
          const b=button("",()=>{
            stickers.hidden=true;preview.hidden=false;
            const img=document.createElement("img");img.className="wm15-picture";img.src=src;img.alt=label;
            const row=document.createElement("div");row.className="wm15-actions";
            row.append(button("傳送貼圖",()=>{if(make("picture",{src,label})){preview.hidden=true;preview.replaceChildren();if(tutorial)area.wmTourAdvance?.("sticker");}},"primary"),button("取消",()=>{preview.hidden=true;preview.replaceChildren();stickers.hidden=false;}));
            preview.replaceChildren(img,row);
          });
          b.setAttribute("aria-label",label);const img=document.createElement("img");img.className="wm15-picture";img.src=src;img.alt=label;b.append(img);stickers.append(b);
        });
      };
      sheet.onerror=()=>{stickers.textContent="貼圖載入失敗，請重新開啟聊天室。";};
      sheet.src="./417C31A4-4784-4BD7-A3BD-D301F1AE96CA.png";
      const recording=document.createElement("div");recording.className="wm15-record";recording.hidden=true;
      let recorder=null,stream=null,previewUrl=null,recordTimer=null,alive=true,recordGeneration=0;
      function release(){clearTimeout(recordTimer);recordTimer=null;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}}
      function discard(){recordGeneration++;if(recorder&&recorder.state!=="inactive")recorder.stop();recorder=null;release();if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;recording.replaceChildren();recording.hidden=true;}
      wm15Cleanup=()=>{alive=false;discard();};
      function stop(){if(recorder?.state==="recording")recorder.stop();}
      async function record(){
        if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent="此瀏覽器不支援錄音，仍可使用文字與貼圖。";return;}
        if(recorder?.state==="recording"){stop();return;}
        discard();const generation=recordGeneration;
        try{
          const incoming=await navigator.mediaDevices.getUserMedia({audio:true});
          if(!alive||generation!==recordGeneration){incoming.getTracks().forEach(t=>t.stop());return;}
          stream=incoming;const chunks=[];recorder=new MediaRecorder(stream);
          recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
          recorder.onstop=()=>{
            if(!alive||generation!==recordGeneration)return;
            release();recorder=null;
            if(!chunks.length){discard();status.textContent="未錄到聲音，請再試一次。";return;}
            const blob=new Blob(chunks,{type:chunks[0].type||"audio/mp4"});
            previewUrl=URL.createObjectURL(blob);
            const audio=document.createElement("audio");audio.controls=true;audio.src=previewUrl;
            const label=document.createElement("p");label.textContent="先試聽，再決定是否加入練習訊息。";
            recording.replaceChildren(label,audio,button("加入語音訊息",()=>{const url=previewUrl;if(url&&make("audio",url)){previewUrl=null;discard();status.textContent="已加入練習語音。";if(tutorial)area.wmTourAdvance?.("voice");}},"primary"),button("取消錄音",discard));
          };
          recorder.onerror=()=>{discard();status.textContent="錄音失敗，請再試一次。";};
          recorder.start();recording.hidden=false;recording.replaceChildren(document.createTextNode("🔴 錄音中（最多30秒）"),button("停止錄音",stop,"primary"),button("取消錄音",discard));
          recordTimer=setTimeout(stop,30000);
        }catch{discard();status.textContent="無法使用麥克風，請確認 Safari 權限。";}
      }
      const composer=document.createElement("div");composer.className="wm15-composer";
      composer.append(input,button("傳送",()=>{const t=input.value.trim();if(t&&make("text",t)){input.value="";status.textContent="已加入練習訊息。";if(tutorial)area.wmTourAdvance?.("send");}},"primary"));
      actions.className="wm15-toolbar";
      function toggle(which){const open=which.hidden;quick.hidden=true;stickers.hidden=true;preview.hidden=true;preview.replaceChildren();which.hidden=!open;}
      actions.append(button("💬 建議回覆",()=>toggle(quick)),button("🎀 貼圖",()=>toggle(stickers)),button("🎙️ 語音",()=>{quick.hidden=true;stickers.hidden=true;preview.hidden=true;record();}));
      if(tutorial){
        const voiceDemo=document.createElement("div");voiceDemo.className="wm15-record";voiceDemo.hidden=true;
        voiceDemo.textContent="🎙️ 按語音開始 → 停止錄音 → 試聽或取消";
        area.wmTourPanel=(step)=>{
          quick.hidden=step!==1;stickers.hidden=step!==2;preview.hidden=true;preview.replaceChildren();
          voiceDemo.hidden=step!==3;
          if(step!==3)discard();
          return step===1?quick:step===2?stickers:step===3?voiceDemo:null;
        };
        area.append(log,composer,actions,quick,stickers,preview,voiceDemo,recording,status);
      }else area.append(log,composer,actions,quick,stickers,preview,recording,status);
      paint();
    }
    content.append(area);wm11Nav(1);wm11Scroll();
  }

  function wm11Go(i) {
    if (!wm6Member || saving) return;
    if (i===-1) {wm6Home();return;}
    if (i===0) {wm22FriendsPreview();return;}
    if (i===1) {wm15Chats();return;}
    if (i===5) {wm6EditProfile();wm11Scroll();return;}
    const [icon,label,short,description]=wm11Items[i];
    const message=label+"目前尚未開放。您可以返回首頁繼續探索。";
    wm6MemberLayout(label,message);
    panel.classList.add("wm11-wide");
    wm11Header(message);
    const box=document.createElement("section");
    box.className="wm11-feature card";
    const pic=document.createElement("div");
    pic.className="wm11-feature-icon";
    pic.textContent=icon;
    pic.setAttribute("aria-hidden","true");
    const heading=document.createElement("h2");
    heading.textContent=label;
    const info=document.createElement("p");
    info.textContent=description;
    const notice=document.createElement("p");
    notice.className="notice";
    notice.textContent="此功能尚未開放，不會傳送訊息、建立好友或公開任何會員資料。";
    box.append(pic,heading,info,notice);
    content.append(box,button("🏠 返回首頁",wm6Home,"primary wm11-return"));
    wm11Nav(i);
    wm11Scroll();
  }

  // 2.1.3: member-only guidance; never activates demo or social writes.
  let wm13Guide = null;
  const wm28Seen=new Set();
  function wm28Key(){return "warm-mate-member-tour-v1:"+wm6Member?.id;}
  function wm28Done(){const key=wm28Key();wm28Seen.add(key);try{localStorage.setItem(key,"done");}catch{}}
  function wm28HasSeen(){const key=wm28Key();try{return wm28Seen.has(key)||localStorage.getItem(key)==="done";}catch{return wm28Seen.has(key);}}
  function wm28Finish(){wm28Done();wm13Close();}
  function wm13Close() {
    if (!wm13Guide) return;
    clearTimeout(wm13Guide.timer);clearTimeout(wm13Guide.autoTimer);
    wm13Guide.target?.classList.remove("wm13-focus");
    wm13Guide.box.remove();
    wm13Guide = null;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
  const wm13Style = document.createElement("style");
  wm13Style.textContent = `
    #login #wm-member-help {display:block;width:auto;max-width:100%;min-height:44px;margin:4px 0 8px auto;padding:5px 12px;font-size:14px;}\n    #wm13-guide {box-sizing:border-box;width:100%;max-width:440px;margin:8px auto;padding:10px 12px;background:rgba(226,242,255,.94);border:1.5px solid #b4d9f0;border-radius:20px;color:#274b65;text-align:left}
    #wm13-guide {scroll-margin-top:12px;}\n    #wm13-guide h3 {font-size:21px;margin:4px 0;color:#234f70}
    #wm13-guide p {font-size:18px;line-height:1.5;margin:6px 0;overflow-wrap:anywhere}
    #wm13-guide .wm13-controls {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    #login #wm13-guide button {width:100%;max-width:none;margin:0;min-height:44px;font-size:15px;padding:5px}
    #login #wm13-guide {position:relative;z-index:5;pointer-events:auto;}\n    #login #wm13-guide button {position:relative;pointer-events:auto;touch-action:manipulation;}\n    #wm13-guide small {font-size:13px;font-weight:bold}
    #login #wm13-guide {padding:7px 9px;margin:5px auto;border-radius:14px}
    #login #wm13-guide h3 {font-size:18px;line-height:1.25;margin:2px 0}
    #login #wm13-guide p {font-size:16px;line-height:1.35;margin:3px 0 6px}
    #login #wm13-guide .wm13-controls {gap:3px}
    #login #wm13-guide button {min-height:44px;font-size:14px;padding:3px 5px}

    #login #wm-onboarding .wm6-tile.wm13-focus {outline:3px solid #e9a52b!important;outline-offset:2px;animation:wm13glow 1.6s ease-in-out infinite!important;position:relative;z-index:2}
    #login .wm13-focus .wm13-label {display:inline-block;animation:wm13pop 1.6s ease-in-out infinite;color:#8d3054;font-weight:900}
    #login #wm-onboarding .wm14-area .wm13-focus {outline:3px solid #e9a52b!important;outline-offset:2px;animation:wm13glow 1.6s ease-in-out infinite!important;scroll-margin-bottom:100px;}\n    #login #wm-onboarding .wm13-focus {outline:3px solid #e9a52b!important;outline-offset:2px;animation:wm13glow 1.6s ease-in-out infinite!important;scroll-margin-bottom:100px;}\n    #login #wm-onboarding .wm13-focus:not(input):not(textarea):not(select){position:relative;overflow:visible}
    #login #wm-onboarding .wm13-focus:not(input):not(textarea):not(select)::before,
    #login #wm-onboarding .wm13-focus:not(input):not(textarea):not(select)::after{content:"✧";position:absolute;z-index:3;color:#e9a52b;font-size:32px;line-height:1;pointer-events:none;text-shadow:0 0 8px white,0 0 12px #ffcf57;animation:wm13star 1.6s ease-in-out infinite}
    #login #wm-onboarding .wm13-focus::before{top:-12px;left:-8px}
    #login #wm-onboarding .wm13-focus::after{bottom:-10px;right:-8px;animation-delay:.35s}
    @keyframes wm13star{0%,100%{opacity:.65;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}
    @media(prefers-reduced-motion:reduce){#login #wm-onboarding .wm13-focus::before,#login #wm-onboarding .wm13-focus::after{animation:none}}
    @keyframes wm13pop {0%,100%{transform:scale(1)}50%{transform:scale(1.13);text-shadow:0 0 8px #fff,0 0 12px #f5bd38}}
    @keyframes wm13glow {0%,100%{box-shadow:0 0 0 3px #ffe4a4}50%{box-shadow:0 0 0 5px #fff1bc,0 0 22px #eabf62}}
    @media(prefers-reduced-motion:reduce){#login .wm13-focus{animation:none}}
  `;
  document.head.appendChild(wm13Style);
  function featureBrief(title,fallback){
    return ({"我的好友編號":"這是您的專屬編號。","好友搜尋設定":"自行決定是否開放搜尋。","找朋友":"輸入對方的好友編號。","收到邀請":"查看別人寄來的邀請。","送出邀請":"查看邀請回覆。","我的好友":"查看已加入的好友。","輸入訊息":"在這裡輸入文字。","建議回覆":"選擇一句問候語。","貼圖":"選擇喜歡的貼圖。","語音":"按下語音鍵開始錄音。","傳送":"確認後按傳送。","個人照片":"選擇自己的照片。","我的姓名":"修改顯示名稱。","我的性別":"選擇性別。","出生年月日":"選擇出生日期。","儲存資料":"確認後自行儲存。"})[title]|| (fallback.length>36?"請聽暖暖介紹此功能。":fallback);
  }
  function wm29Follow(guide,target,anchor){
    if(!target?.isConnected||!guide.box.isConnected)return;
    const box=guide.box;
    const align=()=>{
      if(wm13Guide!==guide||guide.target!==target||!target.isConnected)return;
      const viewport=window.visualViewport;
      const top=viewport?.offsetTop||0;
      const height=viewport?.height||window.innerHeight;
      const nav=content.parentElement?.querySelector(".wm11-nav")||document.querySelector(".wm11-nav");
      const bottom=Math.min(top+height-16,nav?.getBoundingClientRect().top||Infinity);
      const a=box.getBoundingClientRect(),b=target.getBoundingClientRect();
      const p=guide.panel?.getBoundingClientRect();
      const start=Math.min(a.top,b.top),end=Math.max(a.bottom,b.bottom,p?.bottom||0);
      if(end-start<=bottom-top-24){
        if(end>bottom||start<top+12)box.scrollIntoView({block:"start",behavior:"auto"});
      }else if(guide.panel)box.scrollIntoView({block:"start",behavior:"auto"});else target.scrollIntoView({block:"center",behavior:"auto"});
    };
    requestAnimationFrame(()=>requestAnimationFrame(align));
    setTimeout(align,250);
  }
  async function wm27Lesson(feature,initial=0){
    wm13Close();
    if(feature===1){
      wm15Prepare();
      const person=wm14People.find(p=>wm14State[p.id]==="friend")||wm14People[3];
      wm15Chats(person,true);
    }else if(feature===5){await wm6EditProfile();}
    else wm11Go(feature);
    const root=content.querySelector(feature===1?".wm15-area":feature===5?".wm6-editor":".wm11-feature");
    if(!root)return;
    const findButton=(label)=>Array.from(content.querySelectorAll("button")).find(b=>b.textContent.includes(label));
    const steps=feature===1?(root.querySelector(".wm15-input")?[
      ["輸入訊息","在這裡輸入想說的話。",()=>root.querySelector(".wm15-input")],
      ["建議回覆","請選一句問候語，暖暖就會帶您學習貼圖。",()=>findButton("建議回覆")],
      ["貼圖","請選擇喜歡的貼圖，確認傳送後就會進入語音教學。",()=>findButton("貼圖")],
      ["語音","點選語音開始錄音，停止後可以試聽或取消。暖暖不會替您開啟麥克風。",()=>findButton("語音")],
      ["傳送","確認文字後按傳送。這裡是虛構好友練習區。",()=>root.querySelector(".wm15-composer button")]
    ]:[["聊天練習","目前沒有練習好友。請先到朋友練習區加入虛構好友，再回來學習聊天。",()=>findButton("前往朋友")]]):feature===5?[
      ["個人照片","可以自行選擇照片，不會由教學替您上傳。",()=>content.querySelector(".wmo-photo")],
      ["我的姓名","在這裡修改顯示名稱。",()=>content.querySelector("#wm6-name")],
      ["我的性別","選擇性別，也可以選擇不公開。",()=>content.querySelector("#wm6-gender")],
      ["出生年月日","可以選擇民國或西元，再選年份、月份和日期。",()=>content.querySelector("#wm12-date")],
      ["儲存資料","確認資料後再自行儲存，教學不會替您修改資料。",()=>findButton("儲存")]
    ]:[[wm11Items[feature][1],"此功能尚未開放，暖暖會在功能完成後再帶您實際操作。",()=>root]];
    const box=document.createElement("section");box.id="wm13-guide";
    const progress=document.createElement("small"),title=document.createElement("h3"),words=document.createElement("p"),controls=document.createElement("div");controls.className="wm13-controls";
    let i=Math.min(initial,steps.length-1);const guide={box,timer:null,target:null};wm13Guide=guide;
    const say=()=>wm6Greeting(featureBrief(steps[i][0],steps[i][1]));
    const prev=button("‹ 上一步",()=>{if(i>0){i--;paint();}else if(feature===1){wm26FriendLesson(5);}else{void wm27Lesson(feature-1,99);}});
    const next=button("下一步 ›",async()=>{if(i<steps.length-1){i++;paint();return;}wm13Close();if(feature<5){await wm27Lesson(feature+1);}else {wm28Done();await wm6Home();}},"primary");
    if(feature===1)root.wmTourAdvance=(kind)=>{if(wm13Guide!==guide||!root.isConnected)return false;const expected={quick:1,sticker:2,voice:3,send:4};if(expected[kind]!==i)return false;next.click();return true;};
    controls.append(prev,next,button("🔊 再聽一次",say),button("結束教學",wm28Finish));box.append(progress,title,words,controls);
    function paint(){
      if(wm13Guide!==guide||!root.isConnected)return;
      clearTimeout(guide.timer);guide.target?.classList.remove("wm13-focus");
      const shown=feature===1?root.wmTourPanel?.(i):null;
      const target=steps[i][2]();guide.target=target;target?.classList.add("wm13-focus");
      const anchor=target?.closest(".wm15-composer,.wm15-toolbar,.wm11-feature")||((target?.parentElement===root)?target:target?.closest("label"))||root;
      anchor.before(box);
      if(shown){shown.scrollMarginBottom="12px";guide.panel=shown;}else guide.panel=null;
      progress.textContent="🧸 "+wm11Items[feature][1]+" · "+(i+1)+" / "+steps.length;
      title.textContent=steps[i][0];words.textContent="";prev.disabled=false;next.textContent=i===steps.length-1?(feature===5?"完成教學 ♡":"繼續下一項 ›"):"下一步 ›";
      const brief=featureBrief(steps[i][0],steps[i][1]);words.setAttribute("aria-label",steps[i][1]);const chars=Array.from(brief);let n=0;const type=()=>{if(wm13Guide!==guide)return;words.textContent=chars.slice(0,++n).join("");if(n<chars.length)guide.timer=setTimeout(type,45);else wm29Follow(guide,target,anchor);};
      if(matchMedia("(prefers-reduced-motion: reduce)").matches)words.textContent=brief;else type();
      wm29Follow(guide,target,anchor);say();
    }
    paint();
  }
  function wm26FriendLesson(initial=0){
    wm13Close();
    wm11Go(0);
    const area=content.querySelector(".wm14-area");
    if(!area)return;
    const steps=[
      ["我的好友編號","這是您的專屬好友編號，可以複製給認識的人。",()=>area.querySelector(".wm14-card .wm14-name")],
      ["好友搜尋設定","您可以自行決定是否開放搜尋。教學不會替您開啟。",()=>area.querySelector(".wm14-actions button:last-child")],
      ["找朋友","在這裡輸入對方的完整好友編號，再按搜尋。",()=>area.querySelector(".wm14-search")],
      ["收到邀請","點這裡查看邀請，您可以自行接受或婉拒。",()=>area.querySelector(".wm14-tabs")?.children[1]],
      ["送出邀請","在這裡查看已送出的邀請及回覆狀態。",()=>area.querySelector(".wm14-tabs")?.children[2]],
      ["我的好友","接受邀請後，好友會出現在這裡。",()=>area.querySelector(".wm14-tabs")?.children[3]]
    ];
    const box=document.createElement("section");box.id="wm13-guide";
    const progress=document.createElement("small"),title=document.createElement("h3"),words=document.createElement("p"),controls=document.createElement("div");controls.className="wm13-controls";
    let i=Math.min(initial,steps.length-1);const guide={box,timer:null,target:null};wm13Guide=guide;
    const say=()=>wm6Greeting(featureBrief(steps[i][0],steps[i][1]));
    const prev=button("‹ 上一步",async()=>{if(i>0){i--;paint();}else{wm13Close();await wm6Home();const grid=content.querySelector(".wm6-grid");if(grid)wm13Start(grid,0,false);}});
    const next=button("下一步 ›",()=>{if(i<steps.length-1){i++;paint();}else{wm13Close();void wm27Lesson(1);}},"primary");
    controls.append(prev,next,button("🔊 再聽一次",say),button("結束教學",wm28Finish));
    box.append(progress,title,words,controls);
    function paint(){
      if(wm13Guide!==guide||!area.isConnected)return;
      clearTimeout(guide.timer);guide.target?.classList.remove("wm13-focus");
      if(i>=2)area.querySelector(".wm14-tabs")?.children[i-2]?.click();
      const target=steps[i][2]();guide.target=target;
      target?.classList.add("wm13-focus");
      const anchor=i>=3?area.querySelector(".wm14-tabs"):target?.closest(".wm14-actions")||target||area.firstElementChild;
      if(anchor)anchor.before(box);else area.prepend(box);
      progress.textContent="🧸 朋友操作教學 · "+(i+1)+" / "+steps.length;
      title.textContent=steps[i][0];words.textContent="";
      prev.disabled=false;next.textContent=i===steps.length-1?"繼續聊天教學 ›":"下一步 ›";
      const brief=featureBrief(steps[i][0],steps[i][1]);words.setAttribute("aria-label",steps[i][1]);const chars=Array.from(brief);let n=0;
      const type=()=>{if(wm13Guide!==guide)return;words.textContent=chars.slice(0,++n).join("");if(n<chars.length)guide.timer=setTimeout(type,45);else wm29Follow(guide,target,anchor);};
      if(matchMedia("(prefers-reduced-motion: reduce)").matches)words.textContent=brief;else type();
      wm29Follow(guide,target,anchor);say();
    }
    paint();
  }
  function wm13Start(grid,initial=0,auto=true) {
    wm13Close();
    const box=document.createElement("section");
    box.id="wm13-guide";
    box.setAttribute("aria-label","暖暖會員功能教學");
    const progress=document.createElement("small");
    const title=document.createElement("h3");
    const words=document.createElement("p");
    const controls=document.createElement("div");
    controls.className="wm13-controls";
    let i=initial;
    const guide={box,timer:null,target:null};
    wm13Guide=guide;
    const lessons=["一起認識新朋友。","一起練習聊天。","看看興趣社團。","看看相約活動。","看看生活分享。","看看個人資料。"];
    const say=()=>{clearTimeout(guide.autoTimer);wm6Greeting(lessons[i],auto?()=>{if(wm13Guide===guide&&grid.isConnected)next.click();}:undefined);};
    const prev=button("‹ 上一步",()=>{if(i>0){i--;paint();}});
    const next=button("下一步 ›",()=>{if(i===0){wm26FriendLesson();return;}void wm27Lesson(i);},"primary");
    controls.append(prev,next);
    const more=document.createElement("details");
    const summary=document.createElement("summary");summary.textContent="更多教學操作";
    const extra=document.createElement("div");extra.className="wm13-controls";
    extra.append(button("🔊 再聽一次",say),button("前往此功能",()=>{const n=i;if(n===0){wm26FriendLesson();return;}void wm27Lesson(n);}),button("結束教學",wm28Finish));
    box.append(progress,title,words,controls,extra);
    grid.before(box);
    function paint(){
      if(wm13Guide!==guide)return;
      clearTimeout(guide.timer);clearTimeout(guide.autoTimer);
      guide.target?.classList.remove("wm13-focus");
      guide.target=grid.children[i];
      guide.target?.classList.add("wm13-focus");

      grid.before(box);
      guide.target?.scrollIntoView({block:"nearest",behavior:"auto"});
      progress.textContent="🧸 暖暖小助手 · "+(i+1)+" / 6";
      title.textContent=wm11Items[i][1];
      const message=["交換好友編號，認識朋友。","一起練習聊天。","認識興趣社團。","查看活動資訊。","分享生活點滴。","管理自己的資料。"][i];
      words.setAttribute("aria-label",message);
      prev.disabled=i===0;
      next.textContent=i===5?"完成教學 ♡":"下一步 ›";
      words.textContent="";
      const chars=Array.from(message);
      let n=0;
      if(matchMedia("(prefers-reduced-motion: reduce)").matches)words.textContent=message;
      else {
        const type=()=>{if(wm13Guide!==guide)return;words.textContent=chars.slice(0,++n).join("");if(n<chars.length)guide.timer=setTimeout(type,55);};
        type();
      }
      if(auto){
        const advance=()=>{if(wm13Guide!==guide||!grid.isConnected)return;clearTimeout(guide.autoTimer);next.click();};
        guide.autoTimer=setTimeout(()=>{if(wm13Guide===guide&&!speechSynthesis.speaking){words.textContent=message+"（若沒有聲音，請按再聽一次）";}},6500);
        wm6Greeting(lessons[i],advance);
      }else say();
    }
    paint();
    guide.target?.scrollIntoView({block:"nearest",behavior:"auto"});
  }

  async function wm6Home() {
    if (!wm6Member || saving) return;
    const data=wm6Member;
    const message=data.display_name+"，歡迎回到暖伴！今天也來度過溫暖的一天吧。";
    wm6MemberLayout("我的暖伴 ♡",message);
    panel.classList.add("wm11-wide");
    wm11Header(message);
    const banner=document.createElement("div");
    banner.className="wm6-home-banner wm11-banner";
    const avatarArea=document.createElement("div");
    const words=document.createElement("div");
    words.className="wm11-banner-text";
    const title=document.createElement("h2");
    title.textContent="您好，"+data.display_name+"！";
    const greeting=document.createElement("p");
    greeting.textContent="今天也來度過溫暖的一天吧 ♡";
    words.append(title,greeting);
    banner.append(avatarArea,words);
    content.appendChild(banner);
    void wm6Avatar(avatarArea,data);
    const grid=document.createElement("div");
    grid.className="wm6-grid";
    wm11Items.forEach(([icon,label],i)=>{
      const tile=button("",()=>wm11Go(i),"wm6-tile");
      const emoji=document.createElement("span");
      emoji.textContent=icon;
      emoji.setAttribute("aria-hidden","true");
      const labelEl=document.createElement("span");labelEl.className="wm13-label";labelEl.textContent=label;labelEl.style.fontSize="inherit";tile.append(emoji,labelEl);
      grid.appendChild(tile);
    });
    content.querySelector("#wm-member-help")?.remove();
    content.appendChild(button("🧸 暖暖陪您認識功能",()=>wm13Start(grid),"secondary"));
    content.appendChild(grid);
    const notice=document.createElement("p");
    notice.className="notice";
    notice.textContent="🌷 會員測試版：可編輯自己的資料，朋友與聊天功能可使用虛構資料練習，其餘社交功能尚未開放。";
    content.append(notice,button("‹ 返回會員中心",()=>{if(!saving)showMember(wm6Member);},"secondary wm11-return"));
    wm11Nav(-1);
    wm11Scroll();
  }

  // =====================================
  // 編輯個人資料
  // =====================================

  async function wm6EditProfile() {
    if (!wm6Member || saving) return;

    const data = wm6Member;

    wm6Photo = null;
    wm6PhotoBusy = false;
    let resetAvatar = false;

    wm6MemberLayout(
      "我的個人資料",
      "您可以在這裡修改自己的資料和照片。"
    );

    setLocked(true);
    let photoBox;
    try { photoBox = await wm6Avatar(content, data); }
    finally { setLocked(false); }

    const editor = document.createElement("div");

    editor.className = "wm6-editor";

    editor.innerHTML = `
      <label for="wm6-name">
        👤 我的姓名
      </label>

      <input id="wm6-name"
        maxlength="30">

      <label for="wm6-gender">
        我的性別
      </label>

      <select id="wm6-gender">
        <option value="male">男性</option>
        <option value="female">女性</option>
        <option value="other">其他</option>
        <option value="undisclosed">不公開</option>
      </select>

      <fieldset style="border:0;padding:0;margin:18px 0 0;min-width:0">
        <legend style="font-weight:bold">🎂 出生年月日</legend>
        <div class="wmo-calendar" id="wm12-calendar"></div>
        <div class="wmo-date" id="wm12-date"></div>
      </fieldset>
    `;

    content.appendChild(editor);

    $("wm6-name").value =
      data.display_name || "";

    $("wm6-gender").value =
      data.gender || "undisclosed";

    const now = new Date();
    const initial = (data.birth_date || "").split("-");
    let y = initial[0] || "", m = String(Number(initial[1]) || ""), d = String(Number(initial[2]) || "");
    let calendarMode = Number(y) && Number(y) < 1912 ? "ad" : "roc";
    const year = dateSelect("年份","wm12-year");
    const month = dateSelect("月份","wm12-month");
    const day = dateSelect("日期","wm12-day");
    $("wm12-date").append(year.wrap,month.wrap,day.wrap);
    for(let i=1;i<=12;i++) addOption(month.select,i,i+"月");
    month.select.value=m;
    function updateDays(){
      day.select.replaceChildren();
      addOption(day.select,"","日期");
      const count=y&&m?new Date(Number(y),Number(m),0).getDate():31;
      for(let i=1;i<=count;i++)addOption(day.select,i,i+"日");
      if(Number(d)>count)d="";
      day.select.value=d;
    }
    function updateYears(){
      year.select.replaceChildren();
      addOption(year.select,"","年份");
      for(let i=now.getFullYear();i>=1900;i--){
        const label=calendarMode==="ad"?i+"年":i>=1912?(i-1911)+"年":"民前"+(1912-i)+"年";
        addOption(year.select,i,label);
      }
      year.select.value=y;
    }
    const modes=[["roc","民國"],["ad","西元"]];
    const modeButtons=modes.map(([value,label])=>{
      const el=button(label,()=>{
        calendarMode=value;
        updateYears();
        refreshMode();
      },"wmo-choice");
      $("wm12-calendar").appendChild(el);
      return [value,el];
    });
    function refreshMode(){
      modeButtons.forEach(([value,el])=>{
        el.classList.toggle("selected",value===calendarMode);
        el.setAttribute("aria-pressed",String(value===calendarMode));
      });
    }
    year.select.onchange=()=>{y=year.select.value;updateDays();};
    month.select.onchange=()=>{m=month.select.value;updateDays();};
    day.select.onchange=()=>{d=day.select.value;};
    updateYears();updateDays();refreshMode();
    function editorBirthDate(){
      if(!y||!m||!d)return "";
      const date=new Date(Number(y),Number(m)-1,Number(d));
      if(Number(y)<1900||date>new Date()||date.getFullYear()!==Number(y)||date.getMonth()+1!==Number(m)||date.getDate()!==Number(d))return "";
      return [y,m.padStart(2,"0"),d.padStart(2,"0")].join("-");
    }
    content.appendChild(button("🔊 聽暖暖介紹操作方式",()=>wm6Greeting("您可以修改姓名、性別和生日。生日可以選民國或西元，再分別選年份、月份和日期。也可以換照片或使用熊熊頭像。完成後，請按儲存我的資料。")));

    function selectPhoto(camera) {
      if (saving || wm6PhotoBusy) return;

      const input = document.createElement("input");

      input.type = "file";
      input.accept = "image/*";
      input.hidden = true;

      if (camera) {
        input.setAttribute("capture","user");
      }

      input.onchange = async () => {
        const file = input.files[0];

        if (!file) {
          input.remove();
          return;
        }

        wm6PhotoBusy = true;
        setLocked(true);

        error("暖暖正在處理照片…");

        try {
          wm6Photo = await compressPhoto(file);
          resetAvatar = false;

          const image =
            document.createElement("img");

          image.src = wm6Photo;
          image.alt = "新照片預覽";

          photoBox.replaceChildren(image);

          error("照片已選好，請按儲存。");

        } catch {
          error(
            "無法讀取這張照片，請重新選擇。"
          );

        } finally {
          wm6PhotoBusy = false;

          input.remove();
          setLocked(false);
        }
      };

      content.appendChild(input);

      input.click();
    }

    content.append(
      button("📷 現在拍照", () => {
        selectPhoto(true);
      }),

      button("🖼️ 從相簿選取", () => {
        selectPhoto(false);
      }),
      button("🧸 恢復預設頭像", () => {
        if (saving || wm6PhotoBusy) return;
        resetAvatar = true;
        wm6Photo = null;
        photoBox.textContent = "🧸";
        error("已選擇熊熊頭像，按儲存後才會更新。");
      })
    );

    content.appendChild(
      button("🩷 儲存我的資料", async () => {
        if (saving || wm6PhotoBusy) return;

        const display_name =
          $("wm6-name").value.trim();

        const gender =
          $("wm6-gender").value;

        const birth_date =
          editorBirthDate();

        if (!display_name) {
          error("請輸入您的姓名。");
          return;
        }

        if (
          !birth_date
        ) {
          error("請選擇正確的出生年月日。");
          return;
        }

        setLocked(true);

        error("🧸 暖暖正在儲存資料…");

        let newPath = null;
        let updateAttempted = false;

        try {
          const user = await wm6VerifyUser();

          const current = await readProfile(user);

          if (!current?.onboarding_completed) {
            throw new Error("PROFILE_NOT_FOUND");
          }

          let avatar_url = resetAvatar ? null : current.avatar_url;

          if (wm6Photo) {
            const response = await fetch(wm6Photo);
            const blob = await response.blob();

            newPath =
              user.id + "/avatar-" +
              crypto.randomUUID() + ".jpg";

            const result = await client.storage
              .from("warm-avatars")
              .upload(newPath, blob, {
                contentType: "image/jpeg",
                upsert: false
              });

            if (result.error) {
              throw result.error;
            }

            avatar_url = newPath;
          }

          updateAttempted = true;

          const result = await client
            .from("profiles")
            .update({
              display_name,
              gender,
              birth_date,
              avatar_url
            })
            .eq("id", user.id)
            .select(
              "id,display_name,avatar_url,gender,birth_date,onboarding_completed"
            )
            .single();

          if (result.error) {
            throw result.error;
          }

          if (!result.data) {
            throw new Error("SAVE_NOT_VERIFIED");
          }

          wm6Member = result.data;
          wm6Photo = null;

          // 新資料保存成功後才移除舊照片

          if (
            (newPath || resetAvatar) &&
            current.avatar_url &&
            current.avatar_url !== avatar_url &&
            current.avatar_url.startsWith(
              user.id + "/"
            )
          ) {
            const cleanup = await client.storage
              .from("warm-avatars")
              .remove([current.avatar_url]);

            if (cleanup.error) {
              console.warn(
                "舊照片尚未清理"
              );
            }
          }

          await showMember(wm6Member);

          error("✅ 個人資料已成功儲存！暖暖很高興陪您完成 ♡");

          wm6Greeting("您的資料已經儲存好了。");

        } catch (e) {

          // 尚未更新資料表時才清理新照片

          if (newPath && !updateAttempted) {
            await client.storage
              .from("warm-avatars")
              .remove([newPath])
              .catch(() => {});
          }

          error(
            "資料尚未確認儲存成功，請重新確認會員資料。錯誤代碼：" +
            String(e.code || e.name || "UNKNOWN")
          );

        } finally {
          setLocked(false);
        }
      }, "primary")
    );

    content.appendChild(
      button("‹ 返回會員中心", () => {
        if (saving || wm6PhotoBusy) return;

        wm6Photo = null;

        showMember(wm6Member);
      })
    );
  }

  // =====================================
  // 升級原本會員歡迎畫面
  // =====================================

  const wm6OriginalMember = showMember;

  showMember = async function(data) {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    wm15Close();
    wm13Close();
    panel.classList.remove("wm11-wide");
    panel.classList.add("wm12-compact-member");
    wm12GreetingVisible(false);
    wm6Member = data;

    await wm6OriginalMember(data);
    if(data.onboarding_completed&&!wm28HasSeen()){
      const owner=data.id;
      const start=()=>{if(wm6Member?.id!==owner||wm28HasSeen())return;if(saving){setTimeout(start,100);return;}void wm6Home().then(()=>{const grid=content.querySelector(".wm6-grid");if(grid&&wm6Member?.id===owner)wm13Start(grid);});};
      setTimeout(start,0);
    }

    const enterButton = button(
      "🩷 進入暖伴",
      wm6Home,
      "primary"
    );

    content.appendChild(enterButton);

    content.appendChild(
      button(
        "✏️ 編輯個人資料與照片",
        wm6EditProfile
      )
    );

    content.appendChild(
      button("🏠 返回歡迎頁", () => {
        if (saving) return;

        wm6Member = null;
        wm6Photo = null;

        if ("speechSynthesis" in window) {
          speechSynthesis.cancel();
        }

        clearProfile();
        step = 0;

        $("wmo-next").hidden = false;
        $("wmo-demo").hidden = false;
        $("wmo-progress").hidden = false;
        $("wmo-voice").onclick = speak;

        render();

        // 已有會員時，不顯示重複註冊入口

        $("wmo-next").hidden = true;

        error(
          "已返回歡迎頁，登入憑證仍保留。"
        );
      })
    );
  };

  // =====================================
  // 加強出生年月日驗證
  // =====================================

  validBirthDate = function() {
    if (!birthDate()) return false;

    const y = Number(profile.year);
    const m = Number(profile.month);
    const d = Number(profile.day);

    const date = new Date(y,m-1,d);

    return (
      y >= 1900 &&
      date <= new Date() &&
      date.getFullYear() === y &&
      date.getMonth()+1 === m &&
      date.getDate() === d
    );
  };

  render();
  restoreMember();

  console.log(
    "暖伴 2.1.2.4 操作修復已載入"
  );

})();


