"use strict";

/* AI ENGLISH ACADEMY — PRO EXTRAS (Daily Word, Goal, Interactive Quiz, Leaderboard) */

(function () {
  const DAILY_WORDS = [
    { word: "Confident", pos: "adj", mm: "ယုံကြည်မှုရှိသော", ex: "Speak English and feel confident every day." },
    { word: "Improve", pos: "verb", mm: "တိုးတက်ကောင်းမွန်စေသည်", ex: "Practice daily to improve your speaking skills." },
    { word: "Opportunity", pos: "noun", mm: "အခွင့်အလမ်း", ex: "Learning English opens many job opportunities." },
    { word: "Consistent", pos: "adj", mm: "တသမတ်တည်း ကြိုးစားသော", ex: "Be consistent and you will succeed." },
    { word: "Schedule", pos: "noun", mm: "အချိန်ဇယား", ex: "I have a busy work schedule today." },
    { word: "Recommend", pos: "verb", mm: "အကြံပြုသည်", ex: "I recommend practicing for 15 minutes daily." },
    { word: "Comfortable", pos: "adj", mm: "သက်တောင့်သက်သာဖြစ်သော", ex: "I am comfortable speaking with AI Teacher." }
  ];

  function getTodayWord() {
    const dayIndex = Math.floor(Date.now() / 86400000) % DAILY_WORDS.length;
    return DAILY_WORDS[dayIndex];
  }

  function speakWord(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  }

  /* 1. INJECT DAILY WORD & DAILY XP GOAL INTO DASHBOARD */
  function injectDashboardWidgets() {
    const home = document.getElementById("page-home");
    if (!home || document.getElementById("aea-daily-widgets")) return;

    const w = getTodayWord();
    const p = window.profile || {};
    const xp = Number(p.xp || 0);
    const goal = 50;
    const todayXP = xp % goal;
    const pct = Math.min(100, Math.round((todayXP / goal) * 100));

    const wrap = document.createElement("div");
    wrap.id = "aea-daily-widgets";
    wrap.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-bottom:22px;";
    wrap.innerHTML = `
      <div class="card" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="small muted" style="font-weight:700;text-transform:uppercase">Word of the Day</span>
            <button type="button" id="aeaSpeakWordBtn" class="btn-icon" style="width:32px;height:32px;font-size:15px" title="Listen">🔊</button>
          </div>
          <div style="font-size:22px;font-weight:800;margin:6px 0 2px;color:var(--primary)">${w.word} <span class="small muted" style="font-weight:500">(${w.pos})</span></div>
          <div style="font-size:14px;font-weight:600;margin-bottom:6px">${w.mm}</div>
          <div class="small muted" style="font-style:italic">"${w.ex}"</div>
        </div>
      </div>

      <div class="card" style="padding:18px;display:flex;flex-direction:column;justify-content:center">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="small muted" style="font-weight:700;text-transform:uppercase">Daily XP Milestone</span>
          <strong style="color:var(--green, #10b981);font-size:14px">${todayXP} / ${goal} XP</strong>
        </div>
        <div class="progress-track" style="height:11px;margin-bottom:10px">
          <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,#10b981,#06b6d4)"></div>
        </div>
        <div class="small muted">နောက်ထပ် <strong>${goal - todayXP} XP</strong> ရရင် Daily Goal ပြည့်ပါပြီ။</div>
      </div>
    `;

    const stats = home.querySelector(".stats");
    if (stats && stats.nextSibling) {
      home.insertBefore(wrap, stats.nextSibling);
    } else {
      home.appendChild(wrap);
    }

    document.getElementById("aeaSpeakWordBtn")?.addEventListener("click", () => {
      speakWord(`${w.word}. ${w.ex}`);
    });
  }

  /* 2. UPGRADE VOCABULARY GAME TO INTERACTIVE MCQ BUTTONS */
  async function startInteractiveQuiz() {
    const box = document.getElementById("gameContent");
    if (!box) return;
    box.innerHTML = `<div class="muted">AI က Vocabulary Quiz အသစ် ဖန်တီးနေပါတယ်...</div>`;

    try {
      const level = window.profile?.level || "A1";
      const prompt = `Create 1 English vocabulary multiple-choice question for level "${level}".
Return ONLY valid JSON:
{"question":"...","options":["opt1","opt2","opt3","opt4"],"correctIndex":0,"explanation":"Brief Burmese explanation"}`;

      const res = await window.callAI(prompt, { type: "chat" });
      const raw = res.answer || res.reply || "";
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) {
        box.textContent = raw;
        return;
      }

      const q = JSON.parse(match[0]);
      box.innerHTML = `
        <div style="font-size:16px;font-weight:700;margin-bottom:14px;line-height:1.6">${q.question}</div>
        <div id="aeaQuizOptions" style="display:flex;flex-direction:column;gap:8px"></div>
        <div id="aeaQuizResult" style="margin-top:12px;font-size:14px;line-height:1.7"></div>
      `;

      const optsEl = document.getElementById("aeaQuizOptions");
      let answered = false;

      (q.options || []).forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-secondary";
        btn.style.cssText = "justify-content:flex-start;text-align:left;padding:12px 14px;";
        btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;

        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const isCorrect = idx === Number(q.correctIndex);
          const resultEl = document.getElementById("aeaQuizResult");

          optsEl.querySelectorAll("button").forEach((b, i) => {
            b.disabled = true;
            if (i === Number(q.correctIndex)) {
              b.style.background = "rgba(16,185,129,0.2)";
              b.style.borderColor = "#10b981";
              b.style.color = "#10b981";
            } else if (i === idx && !isCorrect) {
              b.style.background = "rgba(239,68,68,0.2)";
              b.style.borderColor = "#ef4444";
              b.style.color = "#ef4444";
            }
          });

          if (isCorrect) {
            resultEl.innerHTML = `<strong style="color:#10b981">✅ မှန်ကန်ပါတယ်! (+5 XP)</strong><br>${q.explanation || ""}`;
            if (typeof window.addXP === "function") window.addXP(5).catch(() => {});
          } else {
            resultEl.innerHTML = `<strong style="color:#ef4444">❌ မှားသွားပါတယ်။</strong><br>${q.explanation || ""}`;
          }
        });
        optsEl.appendChild(btn);
      });
    } catch (err) {
      box.textContent = "Error: " + err.message;
    }
  }

  /* 3. COMMUNITY LEADERBOARD */
  async function injectLeaderboard() {
    const page = document.getElementById("page-community");
    if (!page || document.getElementById("aea-leaderboard") || !window.db) return;

    const card = document.createElement("div");
    card.id = "aea-leaderboard";
    card.className = "card";
    card.style.marginBottom = "16px";
    card.innerHTML = `<h3 style="margin:0 0 12px">🏆 Top Learners</h3><div id="aea-lb-list" class="small muted">Loading...</div>`;
    page.insertBefore(card, page.querySelector(".card"));

    try {
      const snap = await window.db.collection("users").orderBy("xp", "desc").limit(5).get();
      const list = document.getElementById("aea-lb-list");
      list.innerHTML = "";
      let rank = 1;
      snap.forEach(doc => {
        const u = doc.data();
        const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
        const row = document.createElement("div");
        row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);";
        row.innerHTML = `<span><strong>${medal}</strong> ${u.name || "Student"} <span class="muted">(${u.level || "A1"})</span></span><strong style="color:var(--primary)">${u.xp || 0} XP</strong>`;
        list.appendChild(row);
        rank++;
      });
    } catch {
      document.getElementById("aea-lb-list").textContent = "Leaderboard unavailable.";
    }
  }

  /* HOOK EVERYTHING IN */
  window.startVocabularyGame = startInteractiveQuiz;

  if (window.auth) {
    window.auth.onAuthStateChanged(user => {
      if (user) {
        setTimeout(() => {
          injectDashboardWidgets();
          injectLeaderboard();
        }, 600);
      }
    });
  }
})();
