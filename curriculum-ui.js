"use strict";

/* AI ENGLISH ACADEMY — ADAPTIVE LEARNING SYSTEM */

(function () {
  const API = "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const LEVELS = ["Beginner", "Elementary", "Intermediate", "Advanced"];
  const SUBJECTS = [
    "Grammar",
    "Vocabulary",
    "Sentence Building",
    "Reading & Writing",
    "Listening & Speaking"
  ];

  let currentLesson = null;
  let placementQuestions = [];
  let currentMode = "lesson";
  let busy = false;

  const $ = id => document.getElementById(id);

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
  }

  function addStyles() {
    if ($("aea-adaptive-style")) return;

    const style = document.createElement("style");
    style.id = "aea-adaptive-style";
    style.textContent = `
      #aea-adaptive { margin:18px 0 24px; }
      #aea-adaptive .aea-card {
        background:var(--card,#fff);
        border:1px solid var(--line,#e5e7eb);
        border-radius:16px;
        padding:18px;
        margin:14px 0;
      }
      #aea-adaptive .aea-title {
        font-size:20px;font-weight:800;margin:5px 0 10px;
      }
      #aea-adaptive .aea-muted {
        color:var(--muted,#667085);font-size:13px;line-height:1.8;
      }
      #aea-adaptive .aea-field {
        width:100%;padding:12px;border:1px solid var(--line,#ddd);
        border-radius:10px;background:var(--bg,#fff);
        color:inherit;font:inherit;margin:7px 0 13px;
      }
      #aea-adaptive .aea-grid {
        display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;
      }
      #aea-adaptive .aea-question {
        padding:14px 0;border-bottom:1px solid var(--line,#e5e7eb);
      }
      #aea-adaptive .aea-option {
        display:block;width:100%;text-align:left;padding:12px;
        margin:7px 0;border:1px solid var(--line,#ddd);
        border-radius:10px;background:transparent;color:inherit;
      }
      #aea-adaptive .aea-option:focus,
      #aea-adaptive .aea-option.selected {
        border-color:var(--primary,#6478ff);
        background:rgba(100,120,255,.09);
      }
      #aea-adaptive .aea-result {
        padding:12px;border-radius:10px;margin:9px 0;
        background:rgba(30,160,100,.08);
      }
      #aea-adaptive .aea-error {
        padding:12px;border-radius:10px;margin:10px 0;
        background:rgba(220,60,60,.09);color:#c33;
      }
      #aea-adaptive .aea-section-title {
        font-weight:800;font-size:16px;margin:20px 0 9px;
      }
      #aea-adaptive .aea-example {
        padding:12px;border-left:3px solid var(--primary,#6478ff);
        background:rgba(100,120,255,.06);border-radius:8px;margin:8px 0;
      }
      #aea-adaptive button:disabled {opacity:.55;cursor:not-allowed}
      @media(max-width:520px) {
        #aea-adaptive .aea-grid {grid-template-columns:1fr}
        #aea-adaptive .aea-card {padding:14px}
      }
    `;
    document.head.appendChild(style);
  }

  function createInterface() {
    addStyles();

    const page = $("page-lessons");
    if (!page || $("aea-adaptive")) return;

    const panel = document.createElement("div");
    panel.id = "aea-adaptive";

    panel.innerHTML = `
      <div class="aea-card">
        <div class="eyebrow">YOUR PERSONAL AI LEARNING PATH</div>
        <div class="aea-title">AI အဆင့်လိုက် သင်ယူမှု 🎓</div>
        <p class="aea-muted">
          သင့် English အဆင့်ကို စစ်ဆေးပြီး သင့်အတွက် သင့်တော်တဲ့
          သင်ခန်းစာတွေကို AI က တစ်ခုပြီးတစ်ခု ဖန်တီးပေးပါမယ်။
        </p>

        <div class="aea-section-title">၁။ သင့်အဆင့်ကို သတ်မှတ်ပါ</div>
        <p class="aea-muted" id="aea-level-status">လက်ရှိအဆင့်ကို စစ်ဆေးနေပါတယ်...</p>
        <button class="btn blue" id="aea-placement-btn">
          English Level စစ်ဆေးမယ်
        </button>

        <div class="aea-section-title">၂။ သင်ခန်းစာရွေးချယ်ပါ</div>
        <label class="label">English Level</label>
        <select class="aea-field" id="aea-level">
          ${LEVELS.map(x => `<option>${x}</option>`).join("")}
        </select>

        <label class="label">သင်ခန်းစာအမျိုးအစား</label>
        <select class="aea-field" id="aea-subject">
          ${SUBJECTS.map(x => `<option>${x}</option>`).join("")}
        </select>

        <button class="btn" id="aea-generate-btn">
          AI သင်ခန်းစာ စတင်ဖန်တီးမယ် ✨
        </button>

        <div id="aea-status" class="aea-muted" style="margin-top:12px"></div>
      </div>

      <div id="aea-lesson-area"></div>
    `;

    const list = $("lessonList");
    if (list) {
      page.insertBefore(panel, list);
    } else {
      page.appendChild(panel);
    }

    $("aea-level").value =
      LEVELS.includes(profile.academyLevel)
        ? profile.academyLevel
        : "Beginner";

    $("aea-level-status").textContent =
      "လက်ရှိအဆင့် — " + (profile.academyLevel || "Beginner");

    $("aea-placement-btn").addEventListener("click", startPlacement);
    $("aea-generate-btn").addEventListener("click", generateLesson);
  }

  async function callAI(payload) {
    if (!user) throw new Error("အကောင့်ဝင်ထားရန် လိုအပ်ပါတယ်။");

    const token = await user.getIdToken();

    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(payload)
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("AI Server မှ အဖြေမရရှိပါ။");
    }

    if (!response.ok) {
      throw new Error(result.error || "AI Server Error: " + response.status);
    }

    if (result.success === false) {
      throw new Error(result.error || "AI လုပ်ဆောင်မှု မအောင်မြင်ပါ။");
    }

    return result.data || result;
  }

  function setStatus(message, error = false) {
    const el = $("aea-status");
    if (!el) return;
    el.className = error ? "aea-error" : "aea-muted";
    el.textContent = message;
  }

  async function startPlacement() {
    if (busy) return;
    busy = true;

    const button = $("aea-placement-btn");
    button.disabled = true;
    button.textContent = "မေးခွန်းများ ဖန်တီးနေပါတယ်...";

    $("aea-lesson-area").innerHTML = "";
    setStatus("သင့် English အဆင့်ကို စစ်ဆေးဖို့ မေးခွန်းများ ပြင်ဆင်နေပါတယ်...");

    try {
      const data = await callAI({ action: "placement" });

      placementQuestions = data.questions || data.exercises || [];

      if (!placementQuestions.length) {
        throw new Error("Placement မေးခွန်းများ မရရှိပါ။");
      }

      currentMode = "placement";
      renderQuestions(
        "English Placement Test",
        "မေးခွန်းအားလုံးကို ဖြေဆိုပါ။ မသေချာလျှင် သိသလောက် ဖြေဆိုနိုင်ပါတယ်။",
        placementQuestions
      );

      setStatus("မေးခွန်း " + placementQuestions.length + " ခု ရရှိပါပြီ။");
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "English Level စစ်ဆေးမယ်";
    }
  }

  async function generateLesson() {
    if (busy) return;
    busy = true;

    const button = $("aea-generate-btn");
    button.disabled = true;
    button.textContent = "AI သင်ခန်းစာ ဖန်တီးနေပါတယ်...";

    $("aea-lesson-area").innerHTML = "";
    setStatus("သင့်အဆင့်နဲ့ကိုက်ညီတဲ့ သင်ခန်းစာကို AI က ပြင်ဆင်နေပါတယ်...");

    const level = $("aea-level").value;
    const subject = $("aea-subject").value;

    try {
      const data = await callAI({
        action: "lesson",
        level,
        subject,
        learnerProfile: {
          level,
          strengths: profile.learningStrengths || [],
          weaknesses: profile.learningWeaknesses || [],
          completedLessons: profile.aiLessonsCompleted || 0,
          lastScore: profile.lastLessonScore || 0
        },
        previousLesson: profile.lastLessonTitle || null
      });

      currentLesson = data.lesson || data;
      currentMode = "lesson";

      if (!currentLesson.exercises || !currentLesson.exercises.length) {
        throw new Error("ဒီသင်ခန်းစာမှာ လေ့ကျင့်ခန်း မပါဝင်ပါ။");
      }

      renderLesson(currentLesson);
      setStatus("သင်ခန်းစာ အသင့်ဖြစ်ပါပြီ။ အစမှအဆုံး လေ့လာပါ။");
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "AI သင်ခန်းစာ စတင်ဖန်တီးမယ် ✨";
    }
  }

  function renderLesson(lesson) {
    const area = $("aea-lesson-area");

    const examples = (lesson.examples || []).map(item => {
      if (typeof item === "string") {
        return `<div class="aea-example">${escapeHTML(item)}</div>`;
      }

      return `
        <div class="aea-example">
          <b>${escapeHTML(item.english || item.sentence || "")}</b>
          <p class="aea-muted">${escapeHTML(item.burmese || item.translation || "")}</p>
          ${item.note ? `<p class="aea-muted">${escapeHTML(item.note)}</p>` : ""}
        </div>
      `;
    }).join("");

    const steps = (lesson.steps || []).map((x, i) =>
      `<li style="margin:8px 0">${escapeHTML(typeof x === "string" ? x : x.description || x.text || "")}</li>`
    ).join("");

    const forms = (lesson.forms || []).map(item => {
      if (typeof item === "string") return `<li>${escapeHTML(item)}</li>`;
      return `<li><b>${escapeHTML(item.type || item.name || "")}</b>: ${escapeHTML(item.formula || item.example || "")}</li>`;
    }).join("");

    const mistakes = (lesson.mistakes || []).map(item => {
      if (typeof item === "string") return `<li>${escapeHTML(item)}</li>`;
      return `<li>${escapeHTML(item.wrong || "")} → <b>${escapeHTML(item.correct || "")}</b> ${escapeHTML(item.explanation || "")}</li>`;
    }).join("");

    area.innerHTML = `
      <div class="aea-card">
        <span class="pill green">${escapeHTML(lesson.level || $("aea-level").value)}</span>
        <span class="pill">${escapeHTML(lesson.subject || $("aea-subject").value)}</span>

        <div class="aea-title">${escapeHTML(lesson.title || "AI English Lesson")}</div>
        <p class="aea-muted">${escapeHTML(lesson.objective || "")}</p>
        <p class="aea-muted">⏱️ ခန့်မှန်းကြာချိန် — ${escapeHTML(lesson.estimatedMinutes || 20)} မိနစ်</p>

        <div class="aea-section-title">သင်ခန်းစာရှင်းလင်းချက်</div>
        <div style="line-height:1.9;white-space:pre-wrap">${escapeHTML(lesson.explanation || "")}</div>

        ${lesson.formula ? `
          <div class="aea-section-title">Grammar Formula / Pattern</div>
          <div class="aea-example"><b>${escapeHTML(lesson.formula)}</b></div>
        ` : ""}

        ${steps ? `
          <div class="aea-section-title">တစ်ဆင့်ချင်း လေ့လာရန်</div>
          <ol>${steps}</ol>
        ` : ""}

        ${forms ? `
          <div class="aea-section-title">Positive / Negative / Question Forms</div>
          <ul>${forms}</ul>
        ` : ""}

        ${examples ? `
          <div class="aea-section-title">ဥပမာများ</div>
          ${examples}
        ` : ""}

        ${mistakes ? `
          <div class="aea-section-title">မကြာခဏ မှားတတ်သောအချက်များ</div>
          <ul>${mistakes}</ul>
        ` : ""}
      </div>
    `;

    renderQuestions(
      "လေ့ကျင့်ခန်းများ",
      "သင်ခန်းစာကို နားလည်မှုရှိမရှိ စစ်ဆေးဖို့ အဖြေအားလုံး ဖြေဆိုပါ။",
      lesson.exercises
    );

    area.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderQuestions(title, description, questions) {
    const area = $("aea-lesson-area");

    let html = `
      <div class="aea-card" id="aea-exercise-card">
        <div class="aea-title">${escapeHTML(title)}</div>
        <p class="aea-muted">${escapeHTML(description)}</p>
    `;

    questions.forEach((q, index) => {
      const question = q.question || q.prompt || q.text || "Question " + (index + 1);
      const options = q.options || q.choices || [];

      html += `
        <div class="aea-question" data-question="${index}">
          <b>${index + 1}. ${escapeHTML(question)}</b>
          ${q.burmese ? `<p class="aea-muted">${escapeHTML(q.burmese)}</p>` : ""}
      `;

      if (options.length) {
        options.forEach((option, optionIndex) => {
          const value = typeof option === "string"
            ? option
            : option.text || option.label || option.value || "";

          html += `
            <button type="button" class="aea-option"
              data-option="${escapeHTML(value)}">
              ${escapeHTML(value)}
            </button>
          `;
        });
      } else {
        html += `
          <textarea class="aea-field" rows="2"
            placeholder="သင့်အဖြေကို ဒီမှာရေးပါ..."
            data-answer></textarea>
        `;
      }

      html += `</div>`;
    });

    html += `
        <button class="btn" id="aea-submit-answers">
          အဖြေများ စစ်ဆေးမယ်
        </button>
        <div id="aea-feedback" style="margin-top:14px"></div>
      </div>
    `;

    area.insertAdjacentHTML("beforeend", html);

    const card = $("aea-exercise-card");

    card.querySelectorAll(".aea-option").forEach(button => {
      button.addEventListener("click", () => {
        const question = button.closest(".aea-question");
        question.querySelectorAll(".aea-option").forEach(x => {
          x.classList.remove("selected");
        });
        button.classList.add("selected");
      });
    });

    $("aea-submit-answers").addEventListener("click", submitAnswers);
  }

  function collectAnswers(questions) {
    return questions.map((q, index) => {
      const questionBox = document.querySelector(
        `#aea-exercise-card [data-question="${index}"]`
      );

      const selected = questionBox.querySelector(".aea-option.selected");
      const input = questionBox.querySelector("[data-answer]");

      return {
        question: q.question || q.prompt || q.text || "",
        answer: selected
          ? selected.dataset.option
          : input ? input.value.trim() : ""
      };
    });
  }

  async function submitAnswers() {
    if (busy) return;

    const questions = currentMode === "placement"
      ? placementQuestions
      : currentLesson.exercises;

    const answers = collectAnswers(questions);

    if (answers.some(x => !x.answer)) {
      $("aea-feedback").innerHTML =
        `<div class="aea-error">မဖြေရသေးတဲ့ မေးခွန်းရှိပါတယ်။ အားလုံးဖြေဆိုပြီးမှ ဆက်လုပ်ပါ။</div>`;
      return;
    }

    busy = true;
    const button = $("aea-submit-answers");
    button.disabled = true;
    button.textContent = "AI က အဖြေတွေ စစ်ဆေးနေပါတယ်...";

    try {
      const data = await callAI({
        action: "evaluate",
        level: currentMode === "placement"
          ? "Placement"
          : currentLesson.level || $("aea-level").value,
        lesson: currentMode === "placement"
          ? {
              title: "English Placement Test",
              exercises: placementQuestions
            }
          : currentLesson,
        answers
      });

      if (currentMode === "placement") {
        await finishPlacement(data);
      } else {
        await finishLesson(data);
      }
    } catch (error) {
      $("aea-feedback").innerHTML =
        `<div class="aea-error">${escapeHTML(error.message)}</div>`;
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "အဖြေများ စစ်ဆေးမယ်";
    }
  }

  async function finishPlacement(result) {
    const percentage = Number(
      result.percentage ??
      (Number(result.score || 0) / Math.max(Number(result.total || placementQuestions.length), 1)) * 100
    );

    let level = "Beginner";

    if (percentage >= 90) level = "Advanced";
    else if (percentage >= 75) level = "Intermediate";
    else if (percentage >= 50) level = "Elementary";

    await db.collection("users").doc(user.uid).set({
      academyLevel: level,
      placementScore: Math.round(percentage),
      placementCompleted: true,
      placementUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    profile.academyLevel = level;
    profile.placementScore = Math.round(percentage);

    $("aea-level").value = level;
    $("aea-level-status").textContent =
      "သတ်မှတ်ပြီးသောအဆင့် — " + level + " (" + Math.round(percentage) + "%)";

    if ($("levelSelect")) {
      $("levelSelect").value = level;
    }

    if (typeof renderProfile === "function") renderProfile();

    $("aea-feedback").innerHTML = `
      <div class="aea-result">
        <h3>Placement Test ပြီးပါပြီ 🎉</h3>
        <div class="aea-title">${escapeHTML(level)}</div>
        <p>ရမှတ် — ${Math.round(percentage)}%</p>
        <p>${escapeHTML(result.overallFeedback || "သင့်အဆင့်ကို သတ်မှတ်ပြီးပါပြီ။")}</p>
        <p>ယခုအဆင့်နဲ့ကိုက်ညီတဲ့ သင်ခန်းစာကို စတင်နိုင်ပါပြီ။</p>
      </div>
      <button class="btn" id="aea-start-level">ဒီအဆင့်နဲ့ သင်ယူမယ်</button>
    `;

    $("aea-start-level").addEventListener("click", generateLesson);
  }

  async function finishLesson(result) {
    const percentage = Number(
      result.percentage ??
      (Number(result.score || 0) / Math.max(Number(result.total || currentLesson.exercises.length), 1)) * 100
    );

    const passed = result.passed === true || percentage >= 80;

    const strengths = Array.isArray(result.strengths)
      ? result.strengths
      : [];

    const weaknesses = Array.isArray(result.weaknesses)
      ? result.weaknesses
      : [];

    const update = {
      lastLessonScore: Math.round(percentage),
      lastLessonTitle: currentLesson.title || "AI Lesson",
      lastLessonPassed: passed,
      learningStrengths: strengths,
      learningWeaknesses: weaknesses,
      lastLessonDate: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (passed) {
      update.aiLessonsCompleted = firebase.firestore.FieldValue.increment(1);
    }

    await db.collection("users").doc(user.uid).set(update, { merge: true });

    profile.lastLessonScore = Math.round(percentage);
    profile.lastLessonTitle = currentLesson.title;
    profile.lastLessonPassed = passed;
    profile.learningStrengths = strengths;
    profile.learningWeaknesses = weaknesses;

    if (passed) {
      profile.aiLessonsCompleted = Number(profile.aiLessonsCompleted || 0) + 1;

      if (typeof addXP === "function") {
        await addXP(20, true);
      }
    }

    const resultItems = (result.results || []).map(item => `
      <div class="aea-result">
        <b>${escapeHTML(item.question || "")}</b>
        <p>${escapeHTML(item.feedback || item.explanation || "")}</p>
        ${item.correctAnswer
          ? `<p>အဖြေမှန် — <b>${escapeHTML(item.correctAnswer)}</b></p>`
          : ""}
      </div>
    `).join("");

    $("aea-feedback").innerHTML = `
      <div class="${passed ? "aea-result" : "aea-error"}">
        <h3>${passed ? "သင်ခန်းစာ အောင်မြင်ပါပြီ 🎉" : "ထပ်မံလေ့ကျင့်ဖို့ လိုအပ်ပါတယ်"}</h3>
        <div class="aea-title">${Math.round(percentage)}%</div>
        <p>${escapeHTML(result.overallFeedback || "")}</p>
        <p>${passed
          ? "နောက်သင်ခန်းစာကို ဆက်လက်သင်ယူနိုင်ပါပြီ။"
          : "ရှင်းလင်းချက်ကို ပြန်လေ့လာပြီး လေ့ကျင့်ခန်းကို ထပ်ဖြေကြည့်ပါ။"}
        </p>
      </div>

      ${resultItems}

      ${strengths.length ? `
        <div class="aea-section-title">သင်အားသာတဲ့အချက်များ</div>
        <ul>${strengths.map(x => `<li>${escapeHTML(x)}</li>`).join("")}</ul>
      ` : ""}

      ${weaknesses.length ? `
        <div class="aea-section-title">ထပ်မံလေ့ကျင့်ရန်</div>
        <ul>${weaknesses.map(x => `<li>${escapeHTML(x)}</li>`).join("")}</ul>
      ` : ""}

      <p class="aea-muted">${escapeHTML(result.nextLessonAdvice || "")}</p>

      <button class="btn" id="aea-next-action">
        ${passed ? "နောက်သင်ခန်းစာ ဆက်သင်မယ် →" : "ဒီသင်ခန်းစာကို ပြန်လေ့ကျင့်မယ်"}
      </button>
    `;

    $("aea-next-action").addEventListener("click", () => {
      if (passed) {
        generateLesson();
      } else {
        renderLesson(currentLesson);
      }
    });
  }

  function initialize() {
    createInterface();

    if (profile && profile.academyLevel && $("aea-level")) {
      $("aea-level").value = profile.academyLevel;
      $("aea-level-status").textContent =
        "လက်ရှိအဆင့် — " + profile.academyLevel;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  // Login ပြီးမှ Profile ဖတ်ပြီး UI ကို ပြန်ချိတ်ဆက်ရန်
  const oldShowApp = window.showApp;
  if (typeof oldShowApp === "function") {
    window.showApp = function () {
      oldShowApp();
      setTimeout(initialize, 100);
    };
  }

  window.AEA = {
    generateLesson,
    startPlacement
  };
})();
