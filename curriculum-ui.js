
"use strict";

/* AI ENGLISH ACADEMY — AI ROADMAP & SEQUENTIAL LEARNING V8 */

(function () {
  const API =
    "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const LEVELS = [
    "Beginner",
    "Elementary",
    "Intermediate",
    "Advanced"
  ];

  const SUBJECTS = [
    "Grammar",
    "Vocabulary",
    "Sentence Building",
    "Reading",
    "Writing",
    "Listening",
    "Speaking",
    "Pronunciation",
    "Everyday English"
  ];

  let roadmap = null;
  let currentLesson = null;
  let currentLessonMeta = null;
  let placementQuestions = [];
  let currentMode = "lesson";
  let busy = false;
  let completedLessonIds = [];
  let currentLessonIds = [];

  const $ = id => document.getElementById(id);

  function getProfile() {
    return typeof profile !== "undefined" && profile
      ? profile
      : {};
  }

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
        font-size:20px;
        font-weight:800;
        margin:5px 0 10px;
      }

      #aea-adaptive .aea-muted {
        color:var(--muted,#667085);
        font-size:13px;
        line-height:1.8;
      }

      #aea-adaptive .aea-field {
        width:100%;
        padding:12px;
        border:1px solid var(--line,#ddd);
        border-radius:10px;
        background:var(--bg,#fff);
        color:inherit;
        font:inherit;
        margin:7px 0 13px;
      }

      #aea-adaptive .aea-question {
        padding:14px 0;
        border-bottom:1px solid var(--line,#e5e7eb);
      }

      #aea-adaptive .aea-option {
        display:block;
        width:100%;
        text-align:left;
        padding:12px;
        margin:7px 0;
        border:1px solid var(--line,#ddd);
        border-radius:10px;
        background:transparent;
        color:inherit;
      }

      #aea-adaptive .aea-option.selected {
        border-color:var(--primary,#6478ff);
        background:rgba(100,120,255,.09);
      }

      #aea-adaptive .aea-result {
        padding:12px;
        border-radius:10px;
        margin:9px 0;
        background:rgba(30,160,100,.08);
      }

      #aea-adaptive .aea-error {
        padding:12px;
        border-radius:10px;
        margin:10px 0;
        background:rgba(220,60,60,.09);
        color:#c33;
      }

      #aea-adaptive .aea-section-title {
        font-weight:800;
        font-size:16px;
        margin:20px 0 9px;
      }

      #aea-adaptive .aea-example {
        padding:12px;
        border-left:3px solid var(--primary,#6478ff);
        background:rgba(100,120,255,.06);
        border-radius:8px;
        margin:8px 0;
      }

      #aea-adaptive .aea-unit {
        border:1px solid var(--line,#ddd);
        border-radius:12px;
        padding:13px;
        margin:12px 0;
      }

      #aea-adaptive .aea-lesson-row {
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:10px;
        padding:12px 0;
        border-bottom:1px solid var(--line,#eee);
      }

      #aea-adaptive .aea-lesson-row:last-child {
        border-bottom:0;
      }

      #aea-adaptive .aea-lesson-info {
        flex:1;
        min-width:0;
      }

      #aea-adaptive .aea-lesson-button {
        border:1px solid var(--line,#ddd);
        border-radius:9px;
        padding:9px 12px;
        background:transparent;
        color:inherit;
        white-space:nowrap;
      }

      #aea-adaptive .aea-lesson-button:disabled {
        opacity:.4;
        cursor:not-allowed;
      }

      #aea-adaptive .aea-progress {
        height:8px;
        background:var(--line,#eee);
        border-radius:20px;
        overflow:hidden;
        margin:12px 0;
      }

      #aea-adaptive .aea-progress > div {
        height:100%;
        background:var(--primary,#6478ff);
        width:0;
      }

      #aea-adaptive button:disabled {
        opacity:.55;
        cursor:not-allowed;
      }

      @media(max-width:520px) {
        #aea-adaptive .aea-card {padding:14px}
        #aea-adaptive .aea-lesson-row {
          align-items:flex-start;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createInterface() {
    addStyles();

    const page = $("page-lessons");
    if (!page) return;

    let panel = $("aea-adaptive");

    if (!panel) {
      panel = document.createElement("div");
      panel.id = "aea-adaptive";

      const list = $("lessonList");

      if (list) {
        page.insertBefore(panel, list);
      } else {
        page.appendChild(panel);
      }
    }

    panel.innerHTML = `
      <div class="aea-card">
        <div class="eyebrow">YOUR PERSONAL AI LEARNING PATH</div>

        <div class="aea-title">AI English Academy 🎓</div>

        <p class="aea-muted">
          သင့်ရဲ့ English အဆင့်၊ အားသာချက်နဲ့ အားနည်းချက်တွေအပေါ်
          အခြေခံပြီး AI က သင်ခန်းစာအစီအစဉ် အပြည့်အစုံ ဖန်တီးပေးပါမယ်။
        </p>

        <div class="aea-section-title">၁။ English Level</div>

        <p class="aea-muted" id="aea-level-status">
          လက်ရှိအဆင့်ကို စစ်ဆေးနေပါတယ်...
        </p>

        <button class="btn blue" id="aea-placement-btn">
          English Level စစ်ဆေးမယ်
        </button>

        <div class="aea-section-title">၂။ ကိုယ်ပိုင် Course ဖန်တီးရန်</div>

        <label class="label">လက်ရှိ English Level</label>

        <select class="aea-field" id="aea-level">
          ${LEVELS.map(x =>
            `<option value="${x}">${x}</option>`
          ).join("")}
        </select>

        <label class="label">သင်ယူလိုသော ရည်မှန်းချက်</label>

        <select class="aea-field" id="aea-goal">
          <option value="Complete English from Beginner to Advanced">
            အခြေခံမှ အဆင့်မြင့်အထိ အားလုံးသင်ယူမယ်
          </option>
          <option value="Daily conversation and speaking">
            နေ့စဉ်စကားပြော ကျွမ်းကျင်ချင်တယ်
          </option>
          <option value="Academic English">
            Academic English သင်ယူချင်တယ်
          </option>
          <option value="Business English">
            Business English သင်ယူချင်တယ်
          </option>
          <option value="IELTS preparation">
            IELTS အတွက် ပြင်ဆင်ချင်တယ်
          </option>
        </select>

        <button class="btn" id="aea-roadmap-btn">
          AI က ကျွန်တော့် Course ဖန်တီးပေးမယ် ✨
        </button>

        <div style="margin-top:12px">
          <button class="btn blue" id="aea-load-btn">
            သိမ်းထားတဲ့ Course ပြန်ဖွင့်မယ်
          </button>
        </div>

        <div id="aea-status" class="aea-muted"
          style="margin-top:12px"></div>
      </div>

      <div id="aea-roadmap-area"></div>
      <div id="aea-lesson-area"></div>
    `;

    const p = getProfile();

    $("aea-level").value =
      LEVELS.includes(p.academyLevel)
        ? p.academyLevel
        : "Beginner";

    $("aea-level-status").textContent =
      "လက်ရှိအဆင့် — " + (p.academyLevel || "Beginner");

    $("aea-placement-btn").onclick = startPlacement;
    $("aea-roadmap-btn").onclick = generateRoadmap;
    $("aea-load-btn").onclick = loadRoadmap;
  }

  // =====================================
  // API
  // =====================================

  async function callAI(payload) {
    if (typeof user === "undefined" || !user) {
      throw new Error("အကောင့်ဝင်ထားရန် လိုအပ်ပါတယ်။");
    }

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

    if (!response.ok || result.success === false) {
      throw new Error(
        result.error || "AI Server Error: " + response.status
      );
    }

    return result.data || result;
  }

  function setStatus(message, error = false) {
    const el = $("aea-status");
    if (!el) return;

    el.className = error ? "aea-error" : "aea-muted";
    el.textContent = message;
  }

  function getUserDocument() {
    if (
      typeof db === "undefined" ||
      typeof user === "undefined" ||
      !user
    ) {
      throw new Error("Firebase အကောင့်ချိတ်ဆက်မှု မရှိပါ။");
    }

    return db.collection("users").doc(user.uid);
  }

  // =====================================
  // PLACEMENT
  // =====================================

  async function startPlacement() {
    if (busy) return;

    busy = true;

    const button = $("aea-placement-btn");
    button.disabled = true;
    button.textContent = "မေးခွန်းများ ဖန်တီးနေပါတယ်...";

    $("aea-lesson-area").innerHTML = "";

    setStatus("English အဆင့်စစ်ဆေးမှု ပြင်ဆင်နေပါတယ်...");

    try {
      const data = await callAI({
        action: "placement"
      });

      placementQuestions =
        data.questions || data.exercises || [];

      if (!placementQuestions.length) {
        throw new Error("Placement မေးခွန်းများ မရရှိပါ။");
      }

      currentMode = "placement";

      renderQuestions(
        "English Placement Test",
        "မေးခွန်းအားလုံးကို ဖြေဆိုပါ။",
        placementQuestions
      );

      setStatus(
        "မေးခွန်း " + placementQuestions.length + " ခု ရရှိပါပြီ။"
      );

    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "English Level စစ်ဆေးမယ်";
    }
  }

  // =====================================
  // GENERATE ROADMAP
  // =====================================

  async function generateRoadmap() {
    if (busy) return;

    busy = true;

    const button = $("aea-roadmap-btn");
    button.disabled = true;
    button.textContent = "AI Course ဖန်တီးနေပါတယ်...";

    $("aea-roadmap-area").innerHTML = "";
    $("aea-lesson-area").innerHTML = "";

    const level = $("aea-level").value;
    const goal = $("aea-goal").value;
    const p = getProfile();

    setStatus(
      "သင့်အတွက် Course Roadmap အပြည့်အစုံ ဖန်တီးနေပါတယ်။ ခဏစောင့်ပါ..."
    );

    try {
      const data = await callAI({
        action: "roadmap",
        level,
        learningGoals: {
          goal,
          target: "Long-term English fluency"
        },
        placementResult: {
          score: p.placementScore || 0,
          completed: p.placementCompleted || false
        },
        learnerProfile: {
          strengths: p.learningStrengths || [],
          weaknesses: p.learningWeaknesses || [],
          completedLessons: p.aiLessonsCompleted || 0
        }
      });

      roadmap = data.roadmap || data;

      if (
        !roadmap.levels ||
        !Array.isArray(roadmap.levels) ||
        !roadmap.levels.length
      ) {
        throw new Error("Course Roadmap မရရှိပါ။");
      }

      completedLessonIds = [];

      await saveRoadmap();

      renderRoadmap();

      setStatus("သင့်ရဲ့ AI Course အောင်မြင်စွာ ဖန်တီးပြီးပါပြီ။");

    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "AI က ကျွန်တော့် Course ဖန်တီးပေးမယ် ✨";
    }
  }

  // =====================================
  // FIREBASE SAVE / LOAD
  // =====================================

  async function saveRoadmap() {
    const doc = getUserDocument();

    const data = {
      aiCourseRoadmap: roadmap,
      aiCompletedLessonIds: completedLessonIds,
      aiCourseUpdatedAt:
        firebase.firestore.FieldValue.serverTimestamp()
    };

    await doc.set(data, { merge: true });

    const p = getProfile();
    p.aiCourseRoadmap = roadmap;
    p.aiCompletedLessonIds = completedLessonIds;
  }

  async function loadRoadmap() {
    if (busy) return;

    busy = true;

    const button = $("aea-load-btn");
    button.disabled = true;
    button.textContent = "Course ဖတ်နေပါတယ်...";

    try {
      const doc = await getUserDocument().get();

      if (!doc.exists) {
        throw new Error("သိမ်းထားတဲ့ Course မတွေ့ပါ။");
      }

      const saved = doc.data() || {};

      roadmap = saved.aiCourseRoadmap || null;

      completedLessonIds =
        Array.isArray(saved.aiCompletedLessonIds)
          ? saved.aiCompletedLessonIds
          : [];

      if (!roadmap || !Array.isArray(roadmap.levels)) {
        throw new Error("သိမ်းထားတဲ့ Roadmap မရှိသေးပါ။");
      }

      const p = getProfile();
      p.aiCourseRoadmap = roadmap;
      p.aiCompletedLessonIds = completedLessonIds;

      renderRoadmap();

      setStatus("သိမ်းထားတဲ့ Course ကို ပြန်ဖွင့်ပြီးပါပြီ။");

    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "သိမ်းထားတဲ့ Course ပြန်ဖွင့်မယ်";
    }
  }

  // =====================================
  // ROADMAP DISPLAY
  // =====================================

  function flattenLessons() {
    const list = [];

    if (!roadmap || !Array.isArray(roadmap.levels)) {
      return list;
    }

    roadmap.levels.forEach((level, levelIndex) => {
      (level.units || []).forEach((unit, unitIndex) => {
        (unit.lessons || []).forEach((lesson, lessonIndex) => {
          list.push({
            ...lesson,
            levelIndex,
            unitIndex,
            lessonIndex,
            levelName: level.level || level.name || "",
            unitTitle: unit.title || ""
          });
        });
      });
    });

    return list;
  }

  function renderRoadmap() {
    const area = $("aea-roadmap-area");

    if (!area || !roadmap) return;

    const allLessons = flattenLessons();

    const completedCount = allLessons.filter(x =>
      completedLessonIds.includes(x.lessonId)
    ).length;

    const percentage = allLessons.length
      ? Math.round(completedCount / allLessons.length * 100)
      : 0;

    let globalIndex = 0;

    let html = `
      <div class="aea-card">
        <div class="aea-title">
          ${escapeHTML(roadmap.courseTitle || "My English Course")}
        </div>

        <p class="aea-muted">
          ${escapeHTML(roadmap.description || "")}
        </p>

        <div class="aea-section-title">သင်ယူမှုတိုးတက်မှု</div>

        <div class="aea-progress">
          <div style="width:${percentage}%"></div>
        </div>

        <p class="aea-muted">
          ${completedCount} / ${allLessons.length} Lessons ပြီးမြောက်ပြီး
          (${percentage}%)
        </p>
      </div>
    `;

    roadmap.levels.forEach((level, levelIndex) => {
      html += `
        <div class="aea-card">
          <div class="aea-title">
            ${escapeHTML(level.level || level.name || "Level")}
          </div>

          <p class="aea-muted">
            ${escapeHTML(level.description || "")}
          </p>
      `;

      if (level.learningOutcomes?.length) {
        html += `
          <div class="aea-section-title">သင်ယူရမည့်အရာများ</div>
          <ul>
            ${level.learningOutcomes.map(x =>
              `<li>${escapeHTML(x)}</li>`
            ).join("")}
          </ul>
        `;
      }

      (level.units || []).forEach((unit, unitIndex) => {
        html += `
          <div class="aea-unit">
            <b>${escapeHTML(unit.title || "Unit")}</b>
            <p class="aea-muted">
              ${escapeHTML(unit.description || "")}
            </p>
        `;

        (unit.lessons || []).forEach((lesson, lessonIndex) => {
          const index = globalIndex++;

          const done =
            completedLessonIds.includes(lesson.lessonId);

          const previousLessons =
            flattenLessons().slice(0, index);

          const unlocked = previousLessons.every(x =>
            completedLessonIds.includes(x.lessonId)
          );

          const buttonText = done
            ? "ပြီးပါပြီ ✓"
            : unlocked
              ? "စတင်မယ် →"
              : "🔒";

          html += `
            <div class="aea-lesson-row">
              <div class="aea-lesson-info">
                <b>${index + 1}. ${escapeHTML(lesson.title)}</b>
                <div class="aea-muted">
                  ${escapeHTML(lesson.subject || "English")}
                  · ${Number(lesson.estimatedMinutes) || 30} မိနစ်
                </div>
              </div>

              <button
                class="aea-lesson-button"
                data-lesson-index="${index}"
                ${!unlocked ? "disabled" : ""}
              >
                ${buttonText}
              </button>
            </div>
          `;
        });

        html += `</div>`;
      });

      html += `</div>`;
    });

    area.innerHTML = html;

    area.querySelectorAll("[data-lesson-index]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.lessonIndex);
        const lesson = flattenLessons()[index];

        if (lesson) {
          generateRoadmapLesson(lesson);
        }
      });
    });
  }

  // =====================================
  // GENERATE ONE ROADMAP LESSON
  // =====================================

  async function generateRoadmapLesson(meta) {
    if (busy) return;

    busy = true;
    currentLessonMeta = meta;

    $("aea-lesson-area").innerHTML = "";

    setStatus(
      "AI က သင်ခန်းစာအသေးစိတ်ကို ဖန်တီးနေပါတယ်..."
    );

    try {
      const p = getProfile();

      const data = await callAI({
        action: "lesson",
        lessonId: meta.lessonId,
        level: meta.levelName || p.academyLevel || "Beginner",
        subject: meta.subject || "English",
        roadmapLesson: {
          lessonId: meta.lessonId,
          title: meta.title,
          subject: meta.subject,
          objective: meta.objective,
          estimatedMinutes: meta.estimatedMinutes
        },
        courseContext: {
          courseTitle: roadmap.courseTitle,
          unitTitle: meta.unitTitle,
          level: meta.levelName
        },
        learnerProfile: {
          strengths: p.learningStrengths || [],
          weaknesses: p.learningWeaknesses || [],
          completedLessons: p.aiLessonsCompleted || 0
        },
        completedLessons: completedLessonIds,
        weaknesses: p.learningWeaknesses || [],
        previousLesson: p.lastLessonTitle || null
      });

      currentLesson = data.lesson || data;
      currentMode = "lesson";

      if (
        !currentLesson.exercises ||
        !currentLesson.exercises.length
      ) {
        throw new Error("ဒီသင်ခန်းစာမှာ လေ့ကျင့်ခန်း မပါဝင်ပါ။");
      }

      renderLesson(currentLesson);

      setStatus("သင်ခန်းစာ အသင့်ဖြစ်ပါပြီ။");

    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
    }
  }

  // =====================================
  // LESSON DISPLAY
  // =====================================

  function renderLesson(lesson) {
    const area = $("aea-lesson-area");

    const examples = (lesson.examples || []).map(item => {
      if (typeof item === "string") {
        return `<div class="aea-example">${escapeHTML(item)}</div>`;
      }

      return `
        <div class="aea-example">
          <b>${escapeHTML(item.english || item.sentence || "")}</b>
          <p class="aea-muted">
            ${escapeHTML(item.burmese || item.translation || "")}
          </p>
          ${item.note
            ? `<p class="aea-muted">${escapeHTML(item.note)}</p>`
            : ""}
        </div>
      `;
    }).join("");

    const steps = (lesson.steps || []).map(x =>
      `<li style="margin:8px 0">${
        escapeHTML(typeof x === "string" ? x : x.description || x.text || "")
      }</li>`
    ).join("");

    const forms = (lesson.forms || []).map(item => {
      if (typeof item === "string") {
        return `<li>${escapeHTML(item)}</li>`;
      }

      return `
        <li>
          <b>${escapeHTML(item.type || item.name || "")}</b>:
          ${escapeHTML(item.formula || "")}
          ${escapeHTML(item.example || "")}
        </li>
      `;
    }).join("");

    const mistakes = (lesson.mistakes || []).map(item => {
      if (typeof item === "string") {
        return `<li>${escapeHTML(item)}</li>`;
      }

      return `
        <li>
          ${escapeHTML(item.wrong || "")}
          → <b>${escapeHTML(item.correct || "")}</b>
          ${escapeHTML(item.explanation || "")}
        </li>
      `;
    }).join("");

    area.innerHTML = `
      <div class="aea-card">
        <div class="aea-title">
          ${escapeHTML(lesson.title || "AI English Lesson")}
        </div>

        <p class="aea-muted">
          ${escapeHTML(lesson.level || "")}
          · ${escapeHTML(lesson.subject || "")}
        </p>

        <p>${escapeHTML(lesson.objective || "")}</p>

        <p class="aea-muted">
          ⏱️ ${Number(lesson.estimatedMinutes) || 30} မိနစ်
        </p>

        <div class="aea-section-title">
          သင်ခန်းစာရှင်းလင်းချက်
        </div>

        <div style="line-height:1.9;white-space:pre-wrap">
          ${escapeHTML(lesson.explanation || "")}
        </div>

        ${lesson.formula ? `
          <div class="aea-section-title">Formula / Pattern</div>
          <div class="aea-example">
            <b>${escapeHTML(lesson.formula)}</b>
          </div>
        ` : ""}

        ${steps ? `
          <div class="aea-section-title">တစ်ဆင့်ချင်း လေ့လာရန်</div>
          <ol>${steps}</ol>
        ` : ""}

        ${forms ? `
          <div class="aea-section-title">Sentence Forms</div>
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
      "သင်ခန်းစာကို နားလည်မှုရှိမရှိ စစ်ဆေးပါ။",
      lesson.exercises
    );

    area.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // =====================================
  // QUESTIONS
  // =====================================

  function renderQuestions(title, description, questions) {
    const area = $("aea-lesson-area");

    let html = `
      <div class="aea-card" id="aea-exercise-card">
        <div class="aea-title">${escapeHTML(title)}</div>
        <p class="aea-muted">${escapeHTML(description)}</p>
    `;

    questions.forEach((q, index) => {
      const question =
        q.question || q.prompt || q.text || "Question " + (index + 1);

      const options = q.options || q.choices || [];

      html += `
        <div class="aea-question" data-question="${index}">
          <b>${index + 1}. ${escapeHTML(question)}</b>

          ${q.burmese
            ? `<p class="aea-muted">${escapeHTML(q.burmese)}</p>`
            : ""}
      `;

      if (options.length) {
        options.forEach(option => {
          const value = typeof option === "string"
            ? option
            : option.text || option.label || option.value || "";

          html += `
            <button type="button"
              class="aea-option"
              data-option="${escapeHTML(value)}">
              ${escapeHTML(value)}
            </button>
          `;
        });
      } else {
        html += `
          <textarea class="aea-field"
            rows="2"
            placeholder="သင့်အဖြေကို ရေးပါ..."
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

    $("aea-submit-answers").onclick = submitAnswers;
  }

  function collectAnswers(questions) {
    return questions.map((q, index) => {
      const box = document.querySelector(
        `#aea-exercise-card [data-question="${index}"]`
      );

      const selected = box.querySelector(".aea-option.selected");
      const input = box.querySelector("[data-answer]");

      return {
        question: q.question || q.prompt || q.text || "",
        answer: selected
          ? selected.dataset.option
          : input
            ? input.value.trim()
            : ""
      };
    });
  }

  // =====================================
  // SUBMIT
  // =====================================

  async function submitAnswers() {
    if (busy) return;

    const questions = currentMode === "placement"
      ? placementQuestions
      : currentLesson.exercises;

    const answers = collectAnswers(questions);

    if (answers.some(x => !x.answer)) {
      $("aea-feedback").innerHTML = `
        <div class="aea-error">
          မဖြေရသေးတဲ့ မေးခွန်းရှိပါတယ်။ အားလုံးဖြေဆိုပါ။
        </div>
      `;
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
          : currentLesson.level || "Beginner",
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
      $("aea-feedback").innerHTML = `
        <div class="aea-error">${escapeHTML(error.message)}</div>
      `;
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = "အဖြေများ စစ်ဆေးမယ်";
    }
  }

  // =====================================
  // PLACEMENT RESULT
  // =====================================

  async function finishPlacement(result) {
    const percentage = Number(
      result.percentage ??
      (
        Number(result.score || 0) /
        Math.max(Number(result.total || placementQuestions.length), 1)
      ) * 100
    );

    let level = "Beginner";

    if (percentage >= 90) level = "Advanced";
    else if (percentage >= 75) level = "Intermediate";
    else if (percentage >= 50) level = "Elementary";

    await getUserDocument().set({
      academyLevel: level,
      placementScore: Math.round(percentage),
      placementCompleted: true,
      placementUpdatedAt:
        firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    const p = getProfile();

    p.academyLevel = level;
    p.placementScore = Math.round(percentage);

    $("aea-level").value = level;

    $("aea-level-status").textContent =
      "သတ်မှတ်ပြီးသောအဆင့် — " +
      level + " (" + Math.round(percentage) + "%)";

    if ($("levelSelect")) {
      $("levelSelect").value = level;
    }

    if (typeof renderProfile === "function") {
      renderProfile();
    }

    $("aea-feedback").innerHTML = `
      <div class="aea-result">
        <h3>Placement Test ပြီးပါပြီ 🎉</h3>
        <div class="aea-title">${escapeHTML(level)}</div>
        <p>ရမှတ် — ${Math.round(percentage)}%</p>
        <p>${escapeHTML(result.overallFeedback || "")}</p>
      </div>

      <button class="btn" id="aea-create-course">
        ကျွန်တော့် Course ဖန်တီးမယ်
      </button>
    `;

    $("aea-create-course").onclick = generateRoadmap;
  }

  // =====================================
  // LESSON RESULT
  // =====================================

  async function finishLesson(result) {
    const percentage = Number(
      result.percentage ??
      (
        Number(result.score || 0) /
        Math.max(Number(result.total || currentLesson.exercises.length), 1)
      ) * 100
    );

    const passed = percentage >= 80;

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
      lastLessonDate:
        firebase.firestore.FieldValue.serverTimestamp()
    };

    if (passed && currentLessonMeta) {
      if (!completedLessonIds.includes(currentLessonMeta.lessonId)) {
        completedLessonIds.push(currentLessonMeta.lessonId);
      }

      update.aiCompletedLessonIds = completedLessonIds;

      update.aiLessonsCompleted =
        firebase.firestore.FieldValue.increment(1);
    }

    await getUserDocument().set(update, { merge: true });

    const p = getProfile();

    p.lastLessonScore = Math.round(percentage);
    p.lastLessonTitle = currentLesson.title;
    p.lastLessonPassed = passed;
    p.learningStrengths = strengths;
    p.learningWeaknesses = weaknesses;

    if (passed && currentLessonMeta) {
      p.aiCompletedLessonIds = completedLessonIds;

      p.aiLessonsCompleted =
        Number(p.aiLessonsCompleted || 0) + 1;

      if (typeof addXP === "function") {
        await addXP(20, true);
      }

      renderRoadmap();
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
        <h3>
          ${passed
            ? "သင်ခန်းစာ အောင်မြင်ပါပြီ 🎉"
            : "ထပ်မံလေ့ကျင့်ဖို့ လိုအပ်ပါတယ်"}
        </h3>

        <div class="aea-title">${Math.round(percentage)}%</div>

        <p>${escapeHTML(result.overallFeedback || "")}</p>

        <p>
          ${passed
            ? "နောက်သင်ခန်းစာကို ဖွင့်နိုင်ပါပြီ။"
            : "ဒီသင်ခန်းစာကို ပြန်လေ့လာပြီး ထပ်ဖြေကြည့်ပါ။"}
        </p>
      </div>

      ${resultItems}

      ${strengths.length ? `
        <div class="aea-section-title">အားသာချက်များ</div>
        <ul>
          ${strengths.map(x => `<li>${escapeHTML(x)}</li>`).join("")}
        </ul>
      ` : ""}

      ${weaknesses.length ? `
        <div class="aea-section-title">ထပ်မံလေ့ကျင့်ရန်</div>
        <ul>
          ${weaknesses.map(x => `<li>${escapeHTML(x)}</li>`).join("")}
        </ul>
      ` : ""}

      <button class="btn" id="aea-next-action">
        ${passed
          ? "နောက်သင်ခန်းစာ ဆက်သင်မယ် →"
          : "ဒီသင်ခန်းစာ ပြန်လေ့ကျင့်မယ်"}
      </button>
    `;

    $("aea-next-action").onclick = () => {
      if (passed) {
        renderRoadmap();

        $("aea-roadmap-area").scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      } else {
        renderLesson(currentLesson);
      }
    };
  }

  // =====================================
  // INITIALIZATION
  // =====================================

  function initialize() {
    createInterface();

    const p = getProfile();

    if (p.academyLevel && $("aea-level")) {
      $("aea-level").value = LEVELS.includes(p.academyLevel)
        ? p.academyLevel
        : "Beginner";

      $("aea-level-status").textContent =
        "လက်ရှိအဆင့် — " + p.academyLevel;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  window.AEA = {
    generateRoadmap,
    loadRoadmap,
    generateLesson: generateRoadmapLesson,
    startPlacement
  };

})();
