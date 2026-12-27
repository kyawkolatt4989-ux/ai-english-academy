
/* AI English Academy - Curriculum Learning Interface */
(function () {
  "use strict";

  const curriculum = window.AEA_CURRICULUM;
  if (!curriculum || !Array.isArray(curriculum.lessons)) {
    console.error("AEA_CURRICULUM not found. Check curriculum.js");
    return;
  }

  const lessons = curriculum.lessons;
  const levels = curriculum.levels || [];
  const subjects = curriculum.subjects || [];

  let currentLesson = null;
  let answered = false;

  const completed = new Set(
    JSON.parse(localStorage.getItem("aea_completed_lessons") || "[]")
  );

  const style = document.createElement("style");
  style.textContent = `
    #aea-curriculum {
      margin: 24px auto;
      padding: 18px;
      max-width: 1100px;
      color: var(--text, #202938);
      font-family: inherit;
    }
    #aea-curriculum * { box-sizing: border-box; }
    .aea-heading { margin-bottom: 18px; }
    .aea-heading h2 { font-size: 25px; margin: 0 0 7px; }
    .aea-heading p { color: var(--muted, #77808d); line-height: 1.7; }
    .aea-filters {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 10px;
      margin: 18px 0;
    }
    .aea-filters select,.aea-ai-input {
      width: 100%; padding: 13px; border-radius: 10px;
      border: 1px solid var(--line,#ddd);
      background: var(--card,#fff); color: inherit;
      font-size: 14px;
    }
    .aea-progress {
      padding: 14px; border-radius: 12px;
      background: var(--card,#f5f7fb);
      margin: 15px 0;
    }
    .aea-progress-track {
      height: 9px; background: #e4e8ef;
      border-radius: 20px; overflow: hidden; margin-top: 9px;
    }
    .aea-progress-fill {
      height: 100%; background: #3478f6; width: 0;
    }
    .aea-list {
      display: grid; grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 12px;
    }
    .aea-card,.aea-detail,.aea-ai {
      background: var(--card,#fff);
      border: 1px solid var(--line,#e5e7eb);
      border-radius: 14px; padding: 16px;
      margin-bottom: 12px;
    }
    .aea-card h3 { margin: 10px 0 7px; font-size: 17px; }
    .aea-card p,.aea-detail p { line-height: 1.8; }
    .aea-tag {
      display: inline-block; padding: 5px 9px;
      border-radius: 20px; background: #edf3ff;
      color: #2459ad; font-size: 12px; margin: 2px;
    }
    .aea-btn {
      border: 0; border-radius: 9px; padding: 11px 15px;
      background: #2869dc; color: white;
      font-weight: 600; cursor: pointer; margin: 5px 4px 5px 0;
    }
    .aea-btn:disabled { opacity: .55; cursor: not-allowed; }
    .aea-btn.secondary { background: #64748b; }
    .aea-section { margin: 22px 0; }
    .aea-section h3 { font-size: 18px; margin-bottom: 10px; }
    .aea-example,.aea-step,.aea-mistake {
      padding: 12px; margin: 9px 0; border-radius: 10px;
      background: var(--card,#f5f7fb); line-height: 1.8;
    }
    .aea-option {
      display: block; width: 100%; text-align: left;
      padding: 12px; margin: 8px 0;
      border: 1px solid var(--line,#ddd);
      border-radius: 9px; background: var(--card,#fff);
      color: inherit; cursor: pointer;
    }
    .aea-option.correct { background: #e1f7e9; border-color: #35a45b; }
    .aea-option.wrong { background: #ffeded; border-color: #dc5555; }
    .aea-answer { line-height: 1.8; margin-top: 10px; }
    .aea-ai textarea {
      width: 100%; min-height: 90px; padding: 12px;
      border-radius: 10px; border: 1px solid var(--line,#ddd);
      background: var(--card,#fff); color: inherit; font: inherit;
    }
    .aea-ai-reply {
      white-space: pre-wrap; line-height: 1.9;
      margin-top: 12px; overflow-wrap: anywhere;
    }
    @media(max-width:650px) {
      .aea-list { grid-template-columns: 1fr; }
      .aea-filters { grid-template-columns: 1fr; }
      #aea-curriculum { padding: 12px; }
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement("section");
  root.id = "aea-curriculum";
  root.innerHTML = `
    <div class="aea-heading">
      <h2>📚 Structured English Lessons</h2>
      <p>အဆင့်လိုက် သင်ခန်းစာများကို တစ်ခုပြီးတစ်ခု စနစ်တကျ လေ့လာပါ။</p>
    </div>
    <div class="aea-progress">
      <b id="aea-progress-text">Your learning progress</b>
      <div class="aea-progress-track">
        <div class="aea-progress-fill" id="aea-progress-fill"></div>
      </div>
    </div>
    <div class="aea-filters">
      <select id="aea-level">
        <option value="all">အဆင့်အားလုံး</option>
      </select>
      <select id="aea-subject">
        <option value="all">ဘာသာရပ်အားလုံး</option>
      </select>
    </div>
    <div id="aea-lesson-count"></div>
    <div class="aea-list" id="aea-lesson-list"></div>
    <div id="aea-lesson-detail"></div>
  `;

  function mount() {
    const existing = document.getElementById("aea-curriculum");
    if (existing) existing.remove();

    const main = document.querySelector("main") ||
      document.querySelector("#app") ||
      document.body;

    main.appendChild(root);

    const levelSelect = root.querySelector("#aea-level");
    const subjectSelect = root.querySelector("#aea-subject");

    levels.forEach(level => {
      const option = document.createElement("option");
      option.value = level.id;
      option.textContent = `${level.name} — ${level.my || ""}`;
      levelSelect.appendChild(option);
    });

    subjects.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject.id;
      option.textContent = `${subject.icon || "📘"} ${subject.name}`;
      subjectSelect.appendChild(option);
    });

    levelSelect.addEventListener("change", renderLessons);
    subjectSelect.addEventListener("change", renderLessons);
    renderLessons();
    updateProgress();
  }

  function updateProgress() {
    const total = lessons.length;
    const count = lessons.filter(l => completed.has(l.id)).length;
    const percent = total ? Math.round(count / total * 100) : 0;

    root.querySelector("#aea-progress-text").textContent =
      `ပြီးဆုံးသောသင်ခန်းစာ ${count} / ${total} (${percent}%)`;

    root.querySelector("#aea-progress-fill").style.width = percent + "%";
  }

  function renderLessons() {
    const level = root.querySelector("#aea-level").value;
    const subject = root.querySelector("#aea-subject").value;

    const filtered = lessons.filter(l =>
      (level === "all" || l.level === level) &&
      (subject === "all" || l.subject === subject)
    );

    const list = root.querySelector("#aea-lesson-list");
    list.replaceChildren();

    root.querySelector("#aea-lesson-count").textContent =
      `သင်ခန်းစာ ${filtered.length} ခု တွေ့ရှိသည်။`;

    if (!filtered.length) {
      list.textContent = "ဒီအမျိုးအစားမှာ သင်ခန်းစာ မရှိသေးပါ။";
      return;
    }

    filtered.forEach((lesson, index) => {
      const card = document.createElement("article");
      card.className = "aea-card";

      const tag = document.createElement("span");
      tag.className = "aea-tag";
      tag.textContent = lesson.level;

      const subjectTag = document.createElement("span");
      subjectTag.className = "aea-tag";
      subjectTag.textContent = lesson.subject;

      const title = document.createElement("h3");
      title.textContent = `${completed.has(lesson.id) ? "✅ " : ""}${index + 1}. ${lesson.title}`;

      const desc = document.createElement("p");
      desc.textContent = lesson.description || "";

      const btn = document.createElement("button");
      btn.className = "aea-btn";
      btn.textContent = completed.has(lesson.id) ? "ပြန်လေ့လာရန်" : "သင်ခန်းစာ စတင်ရန်";
      btn.addEventListener("click", () => openLesson(lesson));

      card.append(tag, subjectTag, title, desc, btn);
      list.appendChild(card);
    });
  }

  function addSection(container, heading, content) {
    if (!content || (Array.isArray(content) && !content.length)) return;

    const section = document.createElement("div");
    section.className = "aea-section";

    const title = document.createElement("h3");
    title.textContent = heading;
    section.appendChild(title);

    if (Array.isArray(content)) {
      content.forEach(item => {
        const box = document.createElement("div");
        box.className = "aea-example";

        if (typeof item === "string") {
          box.textContent = item;
        } else if (item && typeof item === "object") {
          Object.entries(item).forEach(([key, value]) => {
            const line = document.createElement("div");
            const label = document.createElement("b");
            label.textContent = key + ": ";
            const text = document.createElement("span");
            text.textContent = Array.isArray(value) ? value.join(", ") :
              (value == null ? "" : String(value));
            line.append(label, text);
            box.appendChild(line);
          });
        }
        section.appendChild(box);
      });
    } else {
      const box = document.createElement("div");
      box.className = "aea-example";
      box.textContent = String(content);
      section.appendChild(box);
    }

    container.appendChild(section);
  }

  function openLesson(lesson) {
    currentLesson = lesson;
    answered = false;

    const detail = root.querySelector("#aea-lesson-detail");
    detail.replaceChildren();

    const panel = document.createElement("article");
    panel.className = "aea-detail";

    const heading = document.createElement("h2");
    heading.textContent = lesson.title;
    panel.appendChild(heading);

    const description = document.createElement("p");
    description.textContent = lesson.description || "";
    panel.appendChild(description);

    addSection(panel, "🎯 သင်ယူရမည့် ရည်မှန်းချက်များ", lesson.objective);
    addSection(panel, "📖 သင်ခန်းစာရှင်းလင်းချက်", lesson.explanation);
    addSection(panel, "🧩 Formula / Pattern", lesson.formula);
    addSection(panel, "🪜 အဆင့်လိုက် လေ့လာရန်", lesson.steps);
    addSection(panel, "📝 အပြု / အငြင်း / အမေး ပုံစံများ", lesson.forms);
    addSection(panel, "💡 ဥပမာများနှင့် မြန်မာဘာသာပြန်", lesson.examples);
    addSection(panel, "⚠️ သတိထားရမည့် အမှားများ", lesson.mistakes);

    if (lesson.practice) {
      const practice = document.createElement("div");
      practice.className = "aea-section";

      const title = document.createElement("h3");
      title.textContent = "✍️ လေ့ကျင့်ခန်း";
      practice.appendChild(title);

      const question = document.createElement("p");
      question.textContent = lesson.practice.question || "Choose the correct answer.";
      practice.appendChild(question);

      const answerBox = document.createElement("div");
      answerBox.className = "aea-answer";
      answerBox.id = "aea-answer";

      (lesson.practice.options || []).forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "aea-option";
        button.textContent = option;

        button.addEventListener("click", () => {
          if (answered) return;
          answered = true;

          const correct = Number(lesson.practice.answer) === index;
          button.classList.add(correct ? "correct" : "wrong");

          if (!correct) {
            const correctText = document.createElement("p");
            correctText.textContent =
              "အဖြေမှန်: " + lesson.practice.options[lesson.practice.answer];
            answerBox.appendChild(correctText);
          }

          const explanation = document.createElement("p");
          explanation.textContent =
            (correct ? "🎉 မှန်ပါတယ်။ " : "ပြန်လေ့လာကြည့်ပါ။ ") +
            (lesson.practice.explanation || "");
          answerBox.appendChild(explanation);

          if (correct) {
            const done = document.createElement("button");
            done.className = "aea-btn";
            done.textContent = "သင်ခန်းစာပြီးဆုံးကြောင်း မှတ်သားရန်";
            done.addEventListener("click", () => completeLesson(lesson));
            answerBox.appendChild(done);
          }
        });

        practice.appendChild(button);
      });

      practice.appendChild(answerBox);
      panel.appendChild(practice);
    } else {
      const done = document.createElement("button");
      done.className = "aea-btn";
      done.textContent = "သင်ခန်းစာပြီးဆုံးကြောင်း မှတ်သားရန်";
      done.addEventListener("click", () => completeLesson(lesson));
      panel.appendChild(done);
    }

    addAISection(panel, lesson);

    const back = document.createElement("button");
    back.className = "aea-btn secondary";
    back.textContent = "သင်ခန်းစာစာရင်းသို့ ပြန်ရန်";
    back.addEventListener("click", () => {
      detail.replaceChildren();
      root.querySelector("#aea-lesson-list").scrollIntoView({ behavior: "smooth" });
    });
    panel.appendChild(back);

    detail.appendChild(panel);
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function completeLesson(lesson) {
    if (completed.has(lesson.id)) {
      alert("ဒီသင်ခန်းစာကို ပြီးဆုံးပြီးသားအဖြစ် မှတ်သားထားပါတယ်။");
      return;
    }

    completed.add(lesson.id);
    localStorage.setItem("aea_completed_lessons", JSON.stringify([...completed]));
    updateProgress();
    renderLessons();

    try {
      if (typeof db !== "undefined" && typeof user !== "undefined" && user) {
        const ref = db.collection("users").doc(user.uid);
        await ref.set({
          completedCurriculumLessons:
            firebase.firestore.FieldValue.arrayUnion(lesson.id)
        }, { merge: true });
      }
    } catch (error) {
      console.warn("Cloud progress sync unavailable:", error);
    }

    alert("သင်ခန်းစာပြီးဆုံးပါပြီ။ ကောင်းမွန်ပါတယ်! 🎉");
  }

  function addAISection(panel, lesson) {
    const section = document.createElement("div");
    section.className = "aea-ai aea-section";

    const title = document.createElement("h3");
    title.textContent = "🤖 AI English ဆရာကို မေးရန်";
    section.appendChild(title);

    const help = document.createElement("p");
    help.textContent =
      "ဒီသင်ခန်းစာနဲ့ပတ်သက်ပြီး နားမလည်တာရှိရင် မြန်မာလိုဖြစ်စေ၊ အင်္ဂလိပ်လိုဖြစ်စေ မေးနိုင်ပါတယ်။";
    section.appendChild(help);

    const input = document.createElement("textarea");
    input.className = "aea-ai-input";
    input.placeholder = "ဥပမာ - ဒီ Grammar ကို နောက်ထပ် ဥပမာနဲ့ ရှင်းပြပါ။";
    section.appendChild(input);

    const ask = document.createElement("button");
    ask.className = "aea-btn";
    ask.textContent = "AI ဆရာကို မေးမယ်";
    section.appendChild(ask);

    const reply = document.createElement("div");
    reply.className = "aea-ai-reply";
    section.appendChild(reply);

    ask.addEventListener("click", async () => {
      const question = input.value.trim();
      if (!question) {
        reply.textContent = "မေးခွန်းတစ်ခု ရေးထည့်ပါ။";
        return;
      }

      ask.disabled = true;
      reply.textContent = "AI ဆရာ စဉ်းစားနေပါတယ်...";

      try {
        if (typeof user === "undefined" || !user) {
          throw new Error("AI အသုံးပြုရန် အကောင့်ဝင်ထားပါ။");
        }

        const token = await user.getIdToken();
        const response = await fetch(
          "https://ai-english-api.kyawkolatt179822.workers.dev/ask",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
              question:
                "You are a patient English teacher for a Burmese-speaking learner. " +
                "Explain in simple Burmese when helpful. Give correct English examples, " +
                "translations, and a short practice question. Do not skip steps.\n\n" +
                "Learner level: " + lesson.level +
                "\nSubject: " + lesson.subject +
                "\nCurrent lesson: " + lesson.title +
                "\nExplanation: " + (lesson.explanation || "") +
                "\nFormula: " + (lesson.formula || "") +
                "\nLearner question: " + question
            })
          }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "AI server error");
        }

        reply.textContent = data.answer || "အဖြေမရရှိပါ။";
      } catch (error) {
        reply.textContent = "AI ချိတ်ဆက်မှု အဆင်မပြေပါ။ " + error.message;
      } finally {
        ask.disabled = false;
      }
    });

    panel.appendChild(section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();

