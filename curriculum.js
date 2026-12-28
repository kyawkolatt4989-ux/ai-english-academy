"use strict";

/* AI ENGLISH ACADEMY — AI LEARNING SYSTEM V10 (FIXED) */

(function () {
  const $ = id => document.getElementById(id);

  let roadmap = null;
  let currentLesson = null;
  let completedIds = [];
  let placementQuestions = [];
  let busy = false;

  // Fallback Core if curriculum-ui.js isn't loaded or doesn't define AEACore
  const Core = window.AEACore || {
    LEVELS: ["Beginner A1", "Elementary A2", "Intermediate B1", "Upper Intermediate B2", "Advanced C1"],
    getProfile: () => window.profile || {},
    getLevel: () => window.profile?.level || "A1",
    userRef: () => {
      const user = window.auth?.currentUser;
      return user && window.db ? window.db.collection("users").doc(user.uid) : null;
    },
    escapeHTML: value => String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]),
    formatText: text => String(text ?? "")
      .replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch])
      .replace(/\n/g, "<br>"),
    request: async (type, payload) => {
      if (typeof window.callAI !== "function") {
        throw new Error("AI API (callAI) မတွေ့ပါ။");
      }
      let prompt = "";
      if (type === "roadmap") {
        prompt = `Create an English learning roadmap JSON for level "${payload.level}" and goal "${payload.goal}". Return ONLY valid JSON with structure: {"title":"...","description":"...","levels":[{"name":"...","units":[{"name":"...","lessons":[{"id":"l1","title":"...","topic":"...","description":"..."}]}]}]}`;
      } else if (type === "lesson") {
        prompt = `Write a detailed English lesson for level "${payload.level}" on topic: "${payload.topic}". Explain clearly in Burmese with English examples and include a practice exercise at the end.`;
      } else if (type === "evaluate") {
        prompt = `Evaluate this student's English answer for topic "${payload.topic}". Question: "${payload.question}". Student answer: "${payload.answer}". Give a score out of 100 like "Score: 85/100" and explain mistakes in Burmese.`;
      } else if (type === "placement") {
        prompt = `Create a 5-question English placement test. Return ONLY valid JSON: {"questions":[{"question":"...","options":["A","B","C","D"],"correctAnswer":"exact option text"}]}`;
      }
      return await window.callAI(prompt, { type, ...payload });
    }
  };

  function userRef() {
    return Core.userRef();
  }

  function status(message, error = false) {
    const el = $("aea-status");
    if (!el) return;

    el.textContent = message;
    el.style.color = error ? "#dc2626" : "#16834a";
  }

  function setBusy(value) {
    busy = value;
    document.querySelectorAll("[data-aea-action]").forEach(button => {
      button.disabled = value;
    });
  }

  function initialize() {
    // FIXED: support both page-course (index.html) and page-lessons
    const page = $("aea-course-root") || $("page-course") || $("page-lessons");
    if (!page) return;

    if ($("aea-learning-system")) {
      loadProgress();
      return;
    }

    page.innerHTML = `
      <section id="aea-learning-system">
        <style>
          #aea-learning-system { margin: 16px 0; color: inherit; }
          #aea-learning-system .aea-panel {
            background: var(--card-bg, #fff);
            border: 1px solid var(--border-color, #e5e7eb);
            border-radius: 16px;
            padding: 16px;
            margin-bottom: 14px;
          }
          #aea-learning-system input,
          #aea-learning-system select,
          #aea-learning-system textarea {
            width: 100%; box-sizing: border-box;
            padding: 12px; margin: 8px 0;
            border: 1px solid #d1d5db; border-radius: 10px; font: inherit;
          }
          #aea-learning-system button {
            border: 0; border-radius: 10px; padding: 11px 15px;
            margin: 5px 4px 5px 0; cursor: pointer;
            background: #2563eb; color: white; font: inherit;
          }
          #aea-learning-system button:disabled { opacity: .5; cursor: not-allowed; }
          #aea-learning-system .aea-secondary { background: #64748b; }
          #aea-learning-system .aea-lesson {
            display: block; width: 100%; text-align: left;
            background: transparent; color: inherit;
            border: 1px solid #d1d5db; margin: 8px 0;
          }
          #aea-learning-system .aea-lesson:disabled { opacity: .45; }
          #aea-learning-system .aea-answer { line-height: 1.8; overflow-wrap: anywhere; }
          #aea-learning-system .aea-question {
            padding: 12px; border: 1px solid #e5e7eb;
            border-radius: 10px; margin: 12px 0;
          }
          #aea-learning-system .aea-question label { display: block; margin: 9px 0; }
          #aea-learning-system input[type="radio"] { width: auto; margin-right: 8px; }
          #aea-learning-system .aea-muted { color: #64748b; font-size: 13px; }
        </style>

        <div class="aea-panel">
          <h2>🤖 AI English Course</h2>
          <p>AI က သင့်အဆင့်အလိုက် သင်ရိုးနဲ့ သင်ခန်းစာတွေကို ဖန်တီးပေးမယ်။</p>

          <label>သင့်ရဲ့ English Level</label>
          <select id="aea-level">
            ${Core.LEVELS.map(level =>
              `<option value="${Core.escapeHTML(level)}">${Core.escapeHTML(level)}</option>`
            ).join("")}
          </select>

          <label>သင်ယူလိုတဲ့ ရည်မှန်းချက်</label>
          <input id="aea-goal" placeholder="ဥပမာ - Speaking, Grammar, Business English">

          <button data-aea-action="roadmap">✨ Generate My AI Course</button>
          <button class="aea-secondary" data-aea-action="load">Load Saved Course</button>
          <button class="aea-secondary" data-aea-action="placement">Take Placement Test</button>

          <p id="aea-status" class="aea-muted"></p>
        </div>

        <div id="aea-progress" class="aea-panel" hidden></div>
        <div id="aea-roadmap" class="aea-panel" hidden></div>
        <div id="aea-lesson" class="aea-panel" hidden></div>
        <div id="aea-placement" class="aea-panel" hidden></div>
      </section>
    `;

    const levelSelect = $("aea-level");
    if (levelSelect) levelSelect.value = Core.getLevel();

    loadProgress();
  }

  async function loadProgress() {
    const ref = userRef();
    if (!ref) return;

    try {
      const doc = await ref.get();
      if (!doc.exists) return;

      const data = doc.data() || {};
      completedIds = Array.isArray(data.aiCompletedLessonIds) ? data.aiCompletedLessonIds : [];

      const saved = data.aiCourseRoadmap;
      if (saved && saved.levels) {
        roadmap = saved;
        renderRoadmap();
      }

      renderProgress(data.aiLessonsCompleted || completedIds.length);
    } catch (error) {
      console.error("Progress load:", error);
    }
  }

  function renderProgress(count = completedIds.length) {
    const el = $("aea-progress");
    if (!el) return;

    el.hidden = false;
    el.innerHTML = `
      <h3>📈 Your Learning Progress</h3>
      <p>Completed Lessons: <strong>${Number(count) || 0}</strong></p>
      <p>Completed Lesson Records: ${completedIds.length}</p>
    `;
  }

  function normalizeRoadmap(data) {
    let result = data?.data || data?.roadmap || data;

    if (typeof result === "string") {
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      result = JSON.parse(jsonMatch ? jsonMatch[0] : result);
    }

    if (!result || !Array.isArray(result.levels)) {
      throw new Error("AI က သင်ရိုးကို မှန်ကန်စွာ မထုတ်ပေးနိုင်ပါ။ ထပ်ကြိုးစားပါ။");
    }

    let index = 0;
    result.levels = result.levels.map((level, li) => ({
      ...level,
      name: level.name || `Level ${li + 1}`,
      units: (level.units || []).map((unit, ui) => ({
        ...unit,
        name: unit.name || `Unit ${ui + 1}`,
        lessons: (unit.lessons || []).map(lesson => ({
          ...lesson,
          id: String(lesson.id || `lesson-${li}-${ui}-${index++}`),
          title: lesson.title || "Untitled Lesson",
          topic: lesson.topic || lesson.title || "English"
        }))
      }))
    }));

    return result;
  }

  async function generateRoadmap() {
    if (busy) return;

    setBusy(true);
    status("AI က သင့်အတွက် သင်ရိုးဖန်တီးနေပါတယ်...");

    try {
      const level = $("aea-level")?.value || Core.getLevel();
      const goal = $("aea-goal")?.value.trim() || "Complete English";

      const result = await Core.request("roadmap", { level, topic: goal, goal });
      roadmap = normalizeRoadmap(result.answer ? result.answer : result);
      await saveRoadmap();

      renderRoadmap();
      status("AI Course ဖန်တီးပြီးပါပြီ။");
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  async function saveRoadmap() {
    const ref = userRef();
    if (!ref || !roadmap) return;

    await ref.set({
      aiCourseRoadmap: roadmap,
      aiCompletedLessonIds: completedIds,
      aiCourseUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }

  async function loadRoadmap() {
    if (busy) return;

    setBusy(true);
    status("Saved course ကို ဖတ်နေပါတယ်...");

    try {
      const ref = userRef();
      if (!ref) throw new Error("အရင် Login ဝင်ပေးပါ။");

      const doc = await ref.get();
      const data = doc.data() || {};

      if (!data.aiCourseRoadmap) {
        throw new Error("Saved Course မရှိသေးပါ။ Generate လုပ်ပေးပါ။");
      }

      roadmap = normalizeRoadmap(data.aiCourseRoadmap);
      completedIds = data.aiCompletedLessonIds || [];

      renderRoadmap();
      renderProgress(data.aiLessonsCompleted || completedIds.length);
      status("Saved course ဖွင့်ပြီးပါပြီ။");
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  function allLessons() {
    if (!roadmap) return [];
    const lessons = [];
    roadmap.levels.forEach((level, li) => {
      (level.units || []).forEach((unit, ui) => {
        (unit.lessons || []).forEach(lesson => {
          lessons.push({
            ...lesson,
            levelName: level.name,
            unitName: unit.name,
            index: lessons.length,
            levelIndex: li,
            unitIndex: ui
          });
        });
      });
    });
    return lessons;
  }

  function renderRoadmap() {
    const el = $("aea-roadmap");
    if (!el || !roadmap) return;

    const lessons = allLessons();
    const completed = lessons.filter(item => completedIds.includes(item.id)).length;

    el.hidden = false;
    let html = `
      <h2>${Core.escapeHTML(roadmap.title || "My AI Course")}</h2>
      <p>${Core.escapeHTML(roadmap.description || "")}</p>
      <p>Progress: ${completed} / ${lessons.length} lessons</p>
    `;

    roadmap.levels.forEach(level => {
      html += `<h3>${Core.escapeHTML(level.name)}</h3>`;
      (level.units || []).forEach(unit => {
        html += `<h4>${Core.escapeHTML(unit.name)}</h4>`;
        (unit.lessons || []).forEach(lesson => {
          const index = lessons.findIndex(item => item.id === lesson.id);
          const done = completedIds.includes(lesson.id);
          const previousDone = index === 0 || completedIds.includes(lessons[index - 1]?.id);
          const locked = !done && !previousDone;

          html += `
            <button class="aea-lesson"
              data-aea-action="lesson"
              data-lesson-id="${Core.escapeHTML(lesson.id)}"
              ${locked ? "disabled" : ""}>
              ${done ? "✅" : locked ? "🔒" : "📘"}
              ${Core.escapeHTML(lesson.title)}
              <br>
              <span class="aea-muted">${Core.escapeHTML(lesson.description || lesson.skill || "")}</span>
            </button>
          `;
        });
      });
    });

    el.innerHTML = html;
  }

  async function generateLesson(id) {
    if (busy) return;
    const meta = allLessons().find(item => item.id === id);
    if (!meta) return;

    currentLesson = meta;
    setBusy(true);
    status("AI က သင်ခန်းစာ ပြင်ဆင်နေပါတယ်...");

    try {
      const result = await Core.request("lesson", {
        level: $("aea-level")?.value || Core.getLevel(),
        topic: `${meta.title}. ${meta.topic}`,
        previousLesson: meta.description || "",
        lessonId: meta.id
      });

      renderLesson(result.answer || result.reply || "Lesson content unavailable.");
      status("သင်ခန်းစာ အသင့်ဖြစ်ပါပြီ။");
      $("aea-lesson")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  function renderLesson(answer) {
    const el = $("aea-lesson");
    if (!el) return;

    el.hidden = false;
    el.innerHTML = `
      <h2>📖 ${Core.escapeHTML(currentLesson?.title || "AI Lesson")}</h2>
      <div class="aea-answer">${Core.formatText(answer)}</div>
      <hr>
      <h3>✍️ Practice Your English</h3>
      <p>AI သင်ခန်းစာထဲက လေ့ကျင့်ခန်းကို ဖြေဆိုပါ။</p>
      <textarea id="aea-student-answer" rows="6" placeholder="Write your answer here..."></textarea>
      <button data-aea-action="evaluate">Check My Answer</button>
      <div id="aea-evaluation"></div>
    `;
  }

  async function evaluateAnswer() {
    if (busy || !currentLesson) return;

    const answer = $("aea-student-answer")?.value.trim();
    if (!answer) {
      status("အဖြေကို အရင်ရေးပေးပါ။", true);
      return;
    }

    setBusy(true);
    status("AI က သင့်အဖြေကို စစ်ဆေးနေပါတယ်...");

    try {
      const result = await Core.request("evaluate", {
        topic: currentLesson.title,
        question: currentLesson.topic,
        answer,
        expectedAnswer: currentLesson.description || ""
      });

      const text = result.answer || result.reply || "";
      const scoreMatch = text.match(/(?:score|အမှတ်)\s*[:：]?\s*(\d{1,3})\s*\/\s*100/i);
      const score = scoreMatch ? Math.min(100, Number(scoreMatch[1])) : 0;

      const output = $("aea-evaluation");
      output.innerHTML = `
        <div class="aea-panel">
          <h3>AI Feedback</h3>
          ${scoreMatch ? `<h2>${score}/100</h2>` : ""}
          <div class="aea-answer">${Core.formatText(text)}</div>
        </div>
      `;

      if (score >= 80) {
        await completeLessonOnce(currentLesson);
        status("အောင်မြင်ပါတယ်။ သင်ခန်းစာပြီးမြောက်ပါပြီ။");
      } else {
        status("ထပ်မံလေ့ကျင့်ပါ။ 80 မှတ်ရမှ သင်ခန်းစာပြီးမြောက်ပါမယ်။");
      }
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  async function completeLessonOnce(meta) {
    const ref = userRef();
    if (!ref) return;

    const lessonId = String(meta.id);
    let newlyCompleted = false;

    await firebase.firestore().runTransaction(async transaction => {
      const doc = await transaction.get(ref);
      const data = doc.exists ? doc.data() : {};
      const ids = Array.isArray(data.aiCompletedLessonIds) ? data.aiCompletedLessonIds : [];

      if (ids.includes(lessonId)) {
        completedIds = ids;
        return;
      }

      const nextIds = [...ids, lessonId];
      transaction.set(ref, {
        aiCompletedLessonIds: nextIds,
        aiLessonsCompleted: nextIds.length,
        lastCompletedLesson: {
          id: lessonId,
          title: meta.title || "",
          completedAt: new Date().toISOString()
        }
      }, { merge: true });

      completedIds = nextIds;
      newlyCompleted = true;
    });

    if (newlyCompleted && typeof window.addXP === "function") {
      await window.addXP(20, true);
    }

    renderRoadmap();
    renderProgress(completedIds.length);
  }

  async function startPlacement() {
    if (busy) return;
    setBusy(true);
    status("AI က Placement Test ဖန်တီးနေပါတယ်...");

    try {
      const result = await Core.request("placement", {});
      let data = result.data;
      if (!data && result.answer) {
        const jsonMatch = String(result.answer).match(/\{[\s\S]*\}/);
        data = JSON.parse(jsonMatch ? jsonMatch[0] : result.answer);
      }

      placementQuestions = Array.isArray(data?.questions) ? data.questions : [];
      if (!placementQuestions.length) throw new Error("Placement questions မရရှိပါ။");

      renderPlacement();
      status("Placement Test အသင့်ဖြစ်ပါပြီ။");
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  function renderPlacement() {
    const el = $("aea-placement");
    if (!el) return;

    el.hidden = false;
    let html = `
      <h2>📝 AI Placement Test</h2>
      <p>မေးခွန်းအားလုံးကို ဖြေဆိုပြီး Submit လုပ်ပါ။</p>
      <form id="aea-placement-form">
    `;

    placementQuestions.forEach((q, index) => {
      html += `
        <div class="aea-question">
          <strong>${index + 1}. ${Core.escapeHTML(q.question)}</strong>
          ${(q.options || []).map(option => `
            <label>
              <input type="radio" name="aea-q-${index}" value="${Core.escapeHTML(option)}">
              ${Core.escapeHTML(option)}
            </label>
          `).join("")}
        </div>
      `;
    });

    html += `
        <button type="submit">Submit Placement Test</button>
      </form>
      <div id="aea-placement-result"></div>
    `;

    el.innerHTML = html;
    $("aea-placement-form").addEventListener("submit", submitPlacement);
  }

  async function submitPlacement(event) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const answers = placementQuestions.map((q, index) =>
      form.querySelector(`input[name="aea-q-${index}"]:checked`)?.value || ""
    );

    if (answers.some(answer => !answer)) {
      status("မေးခွန်းအားလုံး ဖြေဆိုပေးပါ။", true);
      return;
    }

    setBusy(true);
    status("သင့်အဖြေတွေကို စစ်ဆေးနေပါတယ်...");

    try {
      const correct = placementQuestions.filter((q, index) =>
        String(q.correctAnswer).trim().toLowerCase() === String(answers[index]).trim().toLowerCase()
      ).length;

      const score = Math.round(correct / placementQuestions.length * 100);
      let level = "Beginner A1";
      if (score >= 90) level = "Advanced C1";
      else if (score >= 75) level = "Upper Intermediate B2";
      else if (score >= 55) level = "Intermediate B1";
      else if (score >= 35) level = "Elementary A2";

      const ref = userRef();
      if (ref) {
        await ref.set({
          academyLevel: level,
          placementScore: score,
          placementCompleted: true,
          placementUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      }

      if (window.profile) {
        window.profile.academyLevel = level;
        window.profile.placementScore = score;
        window.profile.placementCompleted = true;
      }

      if ($("aea-level")) $("aea-level").value = level;

      $("aea-placement-result").innerHTML = `
        <div class="aea-panel">
          <h3>Placement Result</h3>
          <h2>${score}/100</h2>
          <p>Your estimated level: <strong>${Core.escapeHTML(level)}</strong></p>
          <p>သင့်အဆင့်အလိုက် သင်ရိုးအသစ် ဖန်တီးနိုင်ပါပြီ။</p>
          <button type="button" data-aea-action="roadmap">Generate My Course</button>
        </div>
      `;

      status("Placement Test ပြီးပါပြီ။");
    } catch (error) {
      status(error.message, true);
    } finally {
      setBusy(false);
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-aea-action]");
    if (!button || button.disabled) return;

    const action = button.dataset.aeaAction;
    if (action === "roadmap") generateRoadmap();
    if (action === "load") loadRoadmap();
    if (action === "placement") startPlacement();
    if (action === "lesson") generateLesson(button.dataset.lessonId);
    if (action === "evaluate") evaluateAnswer();
  });

  window.AEA = {
    init: initialize,
    generateRoadmap,
    loadRoadmap,
    generateLesson,
    startPlacement,
    renderRoadmap
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
