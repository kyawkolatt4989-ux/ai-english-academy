
"use strict";

/* AI ENGLISH ACADEMY — CURRICULUM UI V9 */

(function () {
  const API = "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const LEVELS = ["Beginner", "Elementary", "Intermediate", "Upper Intermediate", "Advanced"];

  let roadmap = null;
  let currentLesson = null;
  let currentLessonMeta = null;
  let completedLessonIds = [];
  let busy = false;
  let currentMode = "lesson";
  let placementQuestions = [];

  const $ = id => document.getElementById(id);

  function profile() {
    return typeof window.profile !== "undefined" && window.profile
      ? window.profile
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

  function userAccount() {
    return typeof window.user !== "undefined" ? window.user : null;
  }

  function firestore() {
    if (!window.db || !userAccount()) {
      throw new Error("အကောင့်ဝင်ထားရန် လိုအပ်ပါတယ်။");
    }
    return window.db.collection("users").doc(userAccount().uid);
  }

  async function callAI(payload) {
    const account = userAccount();
    const headers = { "Content-Type": "application/json" };

    if (account && typeof account.getIdToken === "function") {
      headers.Authorization = "Bearer " + await account.getIdToken();
    }

    const response = await fetch(API, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.status === "error") {
      throw new Error(result.error || "AI Server ချိတ်ဆက်မှု မအောင်မြင်ပါ။");
    }

    return result;
  }

  function status(message, error = false) {
    const el = $("aea-status");
    if (!el) return;
    el.textContent = message;
    el.className = error ? "aea-error" : "aea-muted";
  }

  function styles() {
    if ($("aea-v9-style")) return;

    const style = document.createElement("style");
    style.id = "aea-v9-style";
    style.textContent = `
      #aea-adaptive{margin:18px 0 24px}
      #aea-adaptive .aea-card{background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:16px;padding:18px;margin:14px 0}
      #aea-adaptive .aea-title{font-size:20px;font-weight:800;margin:5px 0 12px}
      #aea-adaptive .aea-muted{color:var(--muted,#667085);font-size:13px;line-height:1.8}
      #aea-adaptive .aea-field{box-sizing:border-box;width:100%;padding:12px;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--bg,#fff);color:inherit;font:inherit;margin:7px 0 13px}
      #aea-adaptive .aea-section-title{font-weight:800;font-size:16px;margin:20px 0 9px}
      #aea-adaptive .aea-unit{border:1px solid var(--line,#ddd);border-radius:12px;padding:13px;margin:12px 0}
      #aea-adaptive .aea-lesson-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid var(--line,#eee)}
      #aea-adaptive .aea-lesson-info{flex:1;min-width:0}
      #aea-adaptive .aea-lesson-button{border:1px solid var(--line,#ddd);border-radius:9px;padding:9px 12px;background:transparent;color:inherit}
      #aea-adaptive .aea-lesson-button:disabled{opacity:.4}
      #aea-adaptive .aea-progress{height:8px;background:var(--line,#eee);border-radius:20px;overflow:hidden;margin:12px 0}
      #aea-adaptive .aea-progress div{height:100%;background:var(--primary,#6478ff)}
      #aea-adaptive .aea-example{padding:12px;border-left:3px solid var(--primary,#6478ff);background:rgba(100,120,255,.06);border-radius:8px;margin:8px 0}
      #aea-adaptive .aea-result{padding:13px;border-radius:10px;margin:10px 0;background:rgba(30,160,100,.08)}
      #aea-adaptive .aea-error{padding:13px;border-radius:10px;margin:10px 0;background:rgba(220,60,60,.09);color:#c33}
      #aea-adaptive button:disabled{opacity:.5}
      #aea-adaptive .aea-content{white-space:pre-wrap;line-height:1.9;overflow-wrap:anywhere}
      @media(max-width:520px){#aea-adaptive .aea-card{padding:14px}}
    `;
    document.head.appendChild(style);
  }

  function initialize() {
    styles();

    const page = $("page-lessons");
    if (!page) return;

    let panel = $("aea-adaptive");

    if (!panel) {
      panel = document.createElement("div");
      panel.id = "aea-adaptive";
      const oldList = $("lessonList");
      if (oldList) page.insertBefore(panel, oldList);
      else page.appendChild(panel);
    }

    panel.innerHTML = `
      <div class="aea-card">
        <div class="eyebrow">PERSONALIZED AI LEARNING</div>
        <div class="aea-title">AI English Academy 🎓</div>
        <p class="aea-muted">သင့်အဆင့်နဲ့ ကိုက်ညီတဲ့ English သင်ခန်းစာတွေကို AI က အဆင့်လိုက် ဖန်တီးပေးပါမယ်။</p>

        <div class="aea-section-title">English Level စစ်ဆေးခြင်း</div>
        <p class="aea-muted" id="aea-level-status">လက်ရှိအဆင့် — ${escapeHTML(profile().academyLevel || "Beginner")}</p>
        <button class="btn blue" id="aea-placement-btn">English Level စစ်ဆေးမယ်</button>

        <div class="aea-section-title">ကိုယ်ပိုင် Course ဖန်တီးရန်</div>
        <label class="label">လက်ရှိ English Level</label>
        <select class="aea-field" id="aea-level">
          ${LEVELS.map(x => `<option>${x}</option>`).join("")}
        </select>

        <label class="label">သင်ယူလိုသော ရည်မှန်းချက်</label>
        <select class="aea-field" id="aea-goal">
          <option value="Complete English from Beginner to Advanced">အခြေခံမှ အဆင့်မြင့်အထိ အားလုံးသင်ယူမယ်</option>
          <option value="Daily conversation and speaking">နေ့စဉ်စကားပြော ကျွမ်းကျင်ချင်တယ်</option>
          <option value="Academic English">Academic English</option>
          <option value="Business English">Business English</option>
          <option value="IELTS preparation">IELTS Preparation</option>
        </select>

        <button class="btn" id="aea-roadmap-btn">AI က Course ဖန်တီးပေးမယ် ✨</button>
        <p><button class="btn blue" id="aea-load-btn">သိမ်းထားတဲ့ Course ပြန်ဖွင့်မယ်</button></p>
        <div id="aea-status" class="aea-muted"></div>
      </div>
      <div id="aea-roadmap-area"></div>
      <div id="aea-lesson-area"></div>
    `;

    $("aea-level").value = LEVELS.includes(profile().academyLevel)
      ? profile().academyLevel
      : "Beginner";

    $("aea-placement-btn").onclick = startPlacement;
    $("aea-roadmap-btn").onclick = generateRoadmap;
    $("aea-load-btn").onclick = loadRoadmap;

    loadProfileProgress();
  }

  async function loadProfileProgress() {
    try {
      const doc = await firestore().get();
      if (!doc.exists) return;
      const data = doc.data() || {};
      roadmap = data.aiCourseRoadmap || null;
      completedLessonIds = Array.isArray(data.aiCompletedLessonIds)
        ? data.aiCompletedLessonIds
        : [];

      if (roadmap) renderRoadmap();
    } catch (_) {}
  }

  function normalizeRoadmap(data) {
    let result = data.data || data;

    if (result.roadmap) result = result.roadmap;

    if (!result.levels && typeof result.answer === "string") {
      try {
        result = JSON.parse(
          result.answer.replace(/```json|```/g, "").trim()
        );
      } catch (_) {
        throw new Error("AI Roadmap JSON ဖော်မတ် မမှန်ပါ။");
      }
    }

    if (!Array.isArray(result.levels)) {
      throw new Error("AI က Course Roadmap မထုတ်ပေးနိုင်ပါ။");
    }

    let count = 0;

    result.levels.forEach((level, li) => {
      (level.units || []).forEach((unit, ui) => {
        (unit.lessons || []).forEach((lesson, xi) => {
          lesson.lessonId = String(
            lesson.lessonId || lesson.id || `L${li + 1}-${ui + 1}-${xi + 1}`
          );
          count++;
        });
      });
    });

    if (!count) throw new Error("Course ထဲတွင် သင်ခန်းစာ မပါဝင်ပါ။");
    return result;
  }

  async function generateRoadmap() {
    if (busy) return;
    busy = true;
    const button = $("aea-roadmap-btn");
    button.disabled = true;
    $("aea-roadmap-area").innerHTML = "";
    $("aea-lesson-area").innerHTML = "";
    status("AI က သင့်အတွက် Course ဖန်တီးနေပါတယ်။");

    try {
      const p = profile();
      const level = $("aea-level").value;
      const goal = $("aea-goal").value;

      const response = await callAI({
        type: "roadmap",
        level,
        topic: goal,
        studentProfile: {
          name: p.name || "",
          level,
          strengths: p.learningStrengths || [],
          weaknesses: p.learningWeaknesses || [],
          completedLessons: p.aiCompletedLessonIds || []
        }
      });

      roadmap = normalizeRoadmap(response);
      completedLessonIds = Array.isArray(p.aiCompletedLessonIds)
        ? p.aiCompletedLessonIds
        : [];

      await saveRoadmap();
      renderRoadmap();
      status("သင့်ရဲ့ AI Course ဖန်တီးပြီးပါပြီ။");

    } catch (error) {
      status(error.message, true);
    } finally {
      busy = false;
      button.disabled = false;
    }
  }

  async function saveRoadmap() {
    await firestore().set({
      aiCourseRoadmap: roadmap,
      aiCompletedLessonIds: completedLessonIds,
      aiCourseUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    profile().aiCourseRoadmap = roadmap;
    profile().aiCompletedLessonIds = completedLessonIds;
  }

  async function loadRoadmap() {
    if (busy) return;
    busy = true;
    $("aea-load-btn").disabled = true;

    try {
      const doc = await firestore().get();
      if (!doc.exists || !doc.data().aiCourseRoadmap) {
        throw new Error("သိမ်းထားတဲ့ Course မတွေ့ပါ။");
      }

      const data = doc.data();
      roadmap = data.aiCourseRoadmap;
      completedLessonIds = Array.isArray(data.aiCompletedLessonIds)
        ? data.aiCompletedLessonIds
        : [];

      renderRoadmap();
      status("သိမ်းထားတဲ့ Course ပြန်ဖွင့်ပြီးပါပြီ။");
    } catch (error) {
      status(error.message, true);
    } finally {
      busy = false;
      $("aea-load-btn").disabled = false;
    }
  }

  function flattenLessons() {
    const list = [];
    if (!roadmap || !Array.isArray(roadmap.levels)) return list;

    roadmap.levels.forEach((level, li) => {
      (level.units || []).forEach((unit, ui) => {
        (unit.lessons || []).forEach((lesson, xi) => {
          list.push({
            ...lesson,
            lessonId: String(lesson.lessonId || lesson.id || `L${li}-${ui}-${xi}`),
            levelName: level.name || level.level || "Beginner",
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

    const lessons = flattenLessons();
    const completed = lessons.filter(x =>
      completedLessonIds.includes(x.lessonId)
    ).length;
    const percent = lessons.length
      ? Math.round(completed / lessons.length * 100)
      : 0;

    let html = `
      <div class="aea-card">
        <div class="aea-title">${escapeHTML(roadmap.title || roadmap.courseTitle || "My English Course")}</div>
        <p class="aea-muted">${escapeHTML(roadmap.description || "")}</p>
        <div class="aea-section-title">သင်ယူမှုတိုးတက်မှု</div>
        <div class="aea-progress"><div style="width:${percent}%"></div></div>
        <p class="aea-muted">${completed} / ${lessons.length} Lessons (${percent}%)</p>
      </div>
    `;

    let index = 0;

    roadmap.levels.forEach(level => {
      html += `
        <div class="aea-card">
          <div class="aea-title">${escapeHTML(level.name || level.level || "Level")}</div>
          <p class="aea-muted">${escapeHTML(level.description || "")}</p>
      `;

      (level.units || []).forEach(unit => {
        html += `
          <div class="aea-unit">
            <b>${escapeHTML(unit.title || "Unit")}</b>
            <p class="aea-muted">${escapeHTML(unit.description || "")}</p>
        `;

        (unit.lessons || []).forEach(lesson => {
          const id = String(lesson.lessonId || lesson.id || "");
          const done = completedLessonIds.includes(id);
          const unlocked = index === 0 ||
            lessons.slice(0, index).every(x =>
              completedLessonIds.includes(x.lessonId)
            );

          html += `
            <div class="aea-lesson-row">
              <div class="aea-lesson-info">
                <b>${index + 1}. ${escapeHTML(lesson.title || "Lesson")}</b>
                <div class="aea-muted">${escapeHTML(lesson.subject || "English")}</div>
              </div>
              <button class="aea-lesson-button"
                data-lesson-index="${index}" ${unlocked ? "" : "disabled"}>
                ${done ? "ပြန်လေ့လာမယ်" : unlocked ? "စတင်မယ် →" : "🔒"}
              </button>
            </div>
          `;
          index++;
        });

        html += `</div>`;
      });

      html += `</div>`;
    });

    area.innerHTML = html;

    area.querySelectorAll("[data-lesson-index]").forEach(button => {
      button.onclick = () => {
        const lesson = flattenLessons()[Number(button.dataset.lessonIndex)];
        if (lesson) generateLesson(lesson);
      };
    });
  }

  async function generateLesson(meta) {
    if (busy) return;
    busy = true;
    currentLessonMeta = meta;
    $("aea-lesson-area").innerHTML = "";
    status("AI က သင်ခန်းစာအသေးစိတ် ရှင်းပြနေပါတယ်...");

    try {
      const p = profile();

      const response = await callAI({
        type: "lesson",
        level: meta.levelName || p.academyLevel || "Beginner",
        topic: meta.title,
        studentProfile: {
          name: p.name || "",
          level: meta.levelName || p.academyLevel || "Beginner",
          strengths: p.learningStrengths || [],
          weaknesses: p.learningWeaknesses || [],
          completedLessons: completedLessonIds
        },
        message: [
          "Lesson: " + meta.title,
          "Subject: " + (meta.subject || "English"),
          "Objective: " + (meta.objective || ""),
          "Explain in detail in Burmese and English.",
          "Include grammar patterns, formulas, positive, negative and question forms, word order, examples, translations, common mistakes and exercises."
        ].join("\n")
      });

      const answer = response.answer ||
        response.data?.answer ||
        "";

      if (!answer) throw new Error("သင်ခန်းစာ မရရှိပါ။");

      currentLesson = {
        title: meta.title,
        level: meta.levelName,
        subject: meta.subject,
        explanation: answer,
        exercises: []
      };

      renderLesson(currentLesson);
      status("သင်ခန်းစာ အသင့်ဖြစ်ပါပြီ။");

    } catch (error) {
      status(error.message, true);
    } finally {
      busy = false;
    }
  }

  function renderLesson(lesson) {
    $("aea-lesson-area").innerHTML = `
      <div class="aea-card">
        <div class="aea-title">${escapeHTML(lesson.title)}</div>
        <p class="aea-muted">${escapeHTML(lesson.level || "")} · ${escapeHTML(lesson.subject || "")}</p>
        <div class="aea-content">${escapeHTML(lesson.explanation || "")}</div>

        <div class="aea-section-title">ကိုယ်တိုင်လေ့ကျင့်ကြည့်ပါ</div>
        <p class="aea-muted">ဒီသင်ခန်းစာနဲ့ပတ်သက်ပြီး ကိုယ်တိုင်ရေးထားတဲ့ English ဝါကျ ၃ ကြောင်း သို့မဟုတ် လေ့ကျင့်ခန်းအဖြေကို ထည့်ပါ။ AI က စစ်ဆေးပေးပါမယ်။</p>
        <textarea id="aea-student-answer" class="aea-field" rows="5" placeholder="Write your English answers here..."></textarea>
        <button class="btn" id="aea-check-answer">AI နဲ့ အဖြေစစ်မယ်</button>
        <div id="aea-feedback"></div>
      </div>
    `;

    $("aea-check-answer").onclick = evaluateAnswer;
    $("aea-lesson-area").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function evaluateAnswer() {
    if (busy) return;

    const answer = $("aea-student-answer").value.trim();
    if (!answer) {
      $("aea-feedback").innerHTML =
        `<div class="aea-error">အဖြေကို အရင်ရေးပေးပါ။</div>`;
      return;
    }

    busy = true;
    $("aea-check-answer").disabled = true;
    status("AI က သင့်အဖြေကို စစ်ဆေးနေပါတယ်...");

    try {
      const response = await callAI({
        type: "evaluate",
        level: currentLesson.level || profile().academyLevel || "Beginner",
        topic: currentLesson.title,
        message: [
          "Lesson: " + currentLesson.title,
          "Student answer:",
          answer,
          "Evaluate the answer carefully. Give a score from 0 to 100.",
          "Explain mistakes in Burmese and provide corrected English examples.",
          "Clearly include the final score as Score: NN/100."
        ].join("\n"),
        studentProfile: {
          level: profile().academyLevel || "Beginner",
          weaknesses: profile().learningWeaknesses || []
        }
      });

      const feedback = response.answer || "အဖြေစစ်ဆေးမှု ပြီးပါပြီ။";
      const scoreMatch = feedback.match(/(?:score|ရမှတ်)\s*[:：-]?\s*(\d{1,3})\s*(?:\/\s*100|%)/i);
      const score = scoreMatch ? Math.min(100, Number(scoreMatch[1])) : 0;
      const passed = score >= 80;

      $("aea-feedback").innerHTML = `
        <div class="${passed ? "aea-result" : "aea-error"}">
          <b>${passed ? "ကောင်းပါတယ်! 🎉" : "ထပ်လေ့ကျင့်ကြည့်ပါ။"}</b>
          ${scoreMatch ? `<div class="aea-title">${score}/100</div>` : ""}
          <div class="aea-content">${escapeHTML(feedback)}</div>
        </div>
      `;

      if (passed && currentLessonMeta) {
        await completeLessonOnce(currentLessonMeta);
      }

      status("AI အဖြေစစ်ဆေးမှု ပြီးပါပြီ။");

    } catch (error) {
      $("aea-feedback").innerHTML =
        `<div class="aea-error">${escapeHTML(error.message)}</div>`;
      status(error.message, true);
    } finally {
      busy = false;
      $("aea-check-answer").disabled = false;
    }
  }

  async function completeLessonOnce(meta) {
    const id = String(meta.lessonId);
    if (completedLessonIds.includes(id)) {
      $("aea-feedback").insertAdjacentHTML(
        "beforeend",
        `<p class="aea-muted">ဒီသင်ခန်းစာကို အရင်က ပြီးမြောက်ထားပြီးဖြစ်လို့ XP ထပ်မတိုးပါ။</p>`
      );
      return;
    }

    completedLessonIds.push(id);

    const p = profile();
    const newCount = Number(p.aiLessonsCompleted || 0) + 1;

    await firestore().set({
      aiCompletedLessonIds: completedLessonIds,
      aiLessonsCompleted: firebase.firestore.FieldValue.increment(1),
      lastLessonTitle: meta.title,
      lastLessonPassed: true,
      lastLessonDate: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    p.aiCompletedLessonIds = completedLessonIds;
    p.aiLessonsCompleted = newCount;

    if (typeof window.addXP === "function") {
      await window.addXP(20, true);
    }

    renderRoadmap();

    $("aea-feedback").insertAdjacentHTML(
      "beforeend",
      `<p class="aea-result">သင်ခန်းစာပြီးမြောက်ပါပြီ။ XP +20 ရရှိပါပြီ။ နောက်သင်ခန်းစာ ဖွင့်နိုင်ပါပြီ။</p>`
    );
  }

  async function startPlacement() {
    if (busy) return;
    busy = true;
    $("aea-placement-btn").disabled = true;
    status("Placement Test ဖန်တီးနေပါတယ်...");

    try {
      const response = await callAI({ type: "placement" });
      let data = response.data || response;

      if (!data.questions && response.answer) {
        data = JSON.parse(response.answer.replace(/```json|```/g, "").trim());
      }

      placementQuestions = data.questions || [];
      if (!placementQuestions.length) {
        throw new Error("Placement မေးခွန်း မရရှိပါ။");
      }

      renderPlacement();
      status("မေးခွန်းများ အသင့်ဖြစ်ပါပြီ။");

    } catch (error) {
      status(error.message, true);
    } finally {
      busy = false;
      $("aea-placement-btn").disabled = false;
    }
  }

  function renderPlacement() {
    let html = `
      <div class="aea-card" id="aea-placement-area">
        <div class="aea-title">English Placement Test</div>
        <p class="aea-muted">မေးခွန်းများကို ဖြေဆိုပြီး Submit လုပ်ပါ။</p>
    `;

    placementQuestions.forEach((q, i) => {
      html += `
        <div class="aea-unit">
          <b>${i + 1}. ${escapeHTML(q.question)}</b>
          ${(q.options || []).map(option => `
            <label style="display:block;padding:8px">
              <input type="radio" name="aea-place-${i}" value="${escapeHTML(option)}">
              ${escapeHTML(option)}
            </label>
          `).join("")}
        </div>
      `;
    });

    html += `
      <button class="btn" id="aea-submit-placement">အဖြေတင်မယ်</button>
      <div id="aea-placement-result"></div>
      </div>
    `;

    $("aea-lesson-area").innerHTML = html;

    $("aea-submit-placement").onclick = async () => {
      const answers = placementQuestions.map((q, i) => {
        const selected = document.querySelector(`input[name="aea-place-${i}"]:checked`);
        return `${i + 1}. ${q.question}\nStudent answer: ${selected?.value || "No answer"}\nCorrect answer: ${q.correctAnswer || "Not provided"}`;
      });

      if (answers.some(x => x.includes("No answer"))) {
        $("aea-placement-result").innerHTML =
          `<div class="aea-error">မေးခွန်းအားလုံး ဖြေဆိုပါ။</div>`;
        return;
      }

      $("aea-submit-placement").disabled = true;

      try {
        const result = await callAI({
          type: "evaluate",
          topic: "English Placement Test",
          message: answers.join("\n\n") +
            "\nCalculate the percentage and recommend one level: Beginner, Elementary, Intermediate, Upper Intermediate or Advanced. Include Score: NN/100."
        });

        const text = result.answer || "";
        const match = text.match(/(?:score|ရမှတ်)\s*[:：-]?\s*(\d{1,3})\s*(?:\/\s*100|%)/i);
        const score = match ? Number(match[1]) : 0;
        const level = score >= 90 ? "Advanced"
          : score >= 75 ? "Upper Intermediate"
          : score >= 60 ? "Intermediate"
          : score >= 40 ? "Elementary"
          : "Beginner";

        await firestore().set({
          academyLevel: level,
          placementScore: score,
          placementCompleted: true
        }, { merge: true });

        profile().academyLevel = level;
        profile().placementScore = score;
        $("aea-level").value = level;
        $("aea-level-status").textContent = "သတ်မှတ်ထားသောအဆင့် — " + level;

        $("aea-placement-result").innerHTML = `
          <div class="aea-result">
            <div class="aea-title">${escapeHTML(level)}</div>
            <div class="aea-content">${escapeHTML(text)}</div>
            <button class="btn" id="aea-placement-course">ဒီအဆင့်နဲ့ Course ဖန်တီးမယ်</button>
          </div>
        `;

        $("aea-placement-course").onclick = generateRoadmap;

      } catch (error) {
        $("aea-placement-result").innerHTML =
          `<div class="aea-error">${escapeHTML(error.message)}</div>`;
      } finally {
        $("aea-submit-placement").disabled = false;
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  window.AEA = {
    generateRoadmap,
    loadRoadmap,
    generateLesson,
    startPlacement,
    renderRoadmap
  };

})();
