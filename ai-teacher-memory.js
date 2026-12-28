"use strict";

/* AI ENGLISH ACADEMY — PERSONAL AI TEACHER MEMORY V5 (THEME SYNCED) */

(function () {
  const API = "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";
  const COLLECTION = "ai_teacher_messages";
  const MAX_HISTORY = 12;
  const MAX_LENGTH = 3000;

  let sending = false;
  let historyLoadedFor = null;

  function getAuth() { return window.auth || (typeof auth !== "undefined" ? auth : null); }
  function getUser() { const a = getAuth(); return a && a.currentUser ? a.currentUser : null; }
  function getDB() { return window.db || (typeof db !== "undefined" ? db : null); }
  function getMessagesEl() { return document.getElementById("teacherMessages") || document.getElementById("chatMessages"); }
  function getInputEl() { return document.getElementById("teacherInput") || document.getElementById("chatInput"); }

  function getProfileData() {
    const p = window.profile || {};
    return {
      academyLevel: p.academyLevel || p.level || "A1",
      xp: Number(p.xp || 0),
      placementCompleted: !!p.placementCompleted,
      placementScore: Number(p.placementScore || 0),
      aiLessonsCompleted: Number(p.aiLessonsCompleted || 0),
      learningStrengths: p.learningStrengths || [],
      learningWeaknesses: p.learningWeaknesses || [],
      completedLessonCount: Array.isArray(p.aiCompletedLessonIds) ? p.aiCompletedLessonIds.length : 0
    };
  }

  function collection() {
    const u = getUser(); const d = getDB();
    if (!u || !d) throw new Error("Please login first.");
    return d.collection("users").doc(u.uid).collection(COLLECTION);
  }

  function clean(v) { return String(v || "").trim().slice(0, MAX_LENGTH); }

  async function loadHistory() {
    const snap = await collection().orderBy("createdAt", "desc").limit(MAX_HISTORY).get();
    return snap.docs.map(doc => {
      const item = doc.data();
      return { role: item.role === "assistant" ? "assistant" : "user", content: clean(item.content) };
    }).reverse();
  }

  async function saveMessage(role, content) {
    const text = clean(content);
    if (!text) return;
    await collection().add({
      role: role === "assistant" ? "assistant" : "user",
      content: text,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  function renderMessage(content, type) {
    const container = getMessagesEl();
    if (!container) return;
    const bubble = document.createElement("div");
    bubble.className = "bubble " + (type === "user" ? "user" : "ai");
    bubble.innerHTML = `<div class="bubble-label">${type === "user" ? "You" : "AI Teacher"}</div><div></div>`;
    bubble.lastChild.textContent = content;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
  }

  async function restoreHistory() {
    const u = getUser();
    if (!u || historyLoadedFor === u.uid) return;
    try {
      const history = await loadHistory();
      const container = getMessagesEl();
      if (container && history.length) {
        container.innerHTML = "";
        history.forEach(item => renderMessage(item.content, item.role));
      }
      historyLoadedFor = u.uid;
    } catch (e) { console.error("History load:", e); }
  }

  async function sendTeacherMessage() {
    if (sending) return;
    const input = getInputEl();
    const button = document.getElementById("chatSend");
    if (!input) return;
    const message = clean(input.value);
    if (!message) return;

    const u = getUser();
    if (!u) { renderMessage("Please login to use AI Teacher.", "assistant"); return; }

    sending = true; input.value = "";
    if (button) button.disabled = true;
    renderMessage(message, "user");

    let loadingEl = null;
    try {
      const history = await loadHistory();
      await saveMessage("user", message);
      const token = await u.getIdToken();
      const studentProfile = getProfileData();

      const container = getMessagesEl();
      if (container) {
        loadingEl = document.createElement("div");
        loadingEl.className = "bubble ai";
        loadingEl.textContent = "AI Teacher is thinking...";
        container.appendChild(loadingEl);
        container.scrollTop = container.scrollHeight;
      }

      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify({
          action: "chat", type: "chat", message, question: message,
          level: studentProfile.academyLevel, studentProfile, history
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI connection failed.");
      const answer = clean(data.answer || data.reply || data.response || data.message || data.content);
      if (!answer) throw new Error("AI returned an empty response.");

      if (loadingEl) { loadingEl.remove(); loadingEl = null; }
      renderMessage(answer, "assistant");
      await saveMessage("assistant", answer);
    } catch (err) {
      if (loadingEl) loadingEl.remove();
      renderMessage("တောင်းပန်ပါတယ်။ " + String(err.message || err), "assistant");
    } finally {
      sending = false;
      if (button) button.disabled = false;
      input.focus();
    }
  }

  async function clearHistory() {
    const snap = await collection().get();
    const docs = snap.docs;
    for (let i = 0; i < docs.length; i += 400) {
      const batch = getDB().batch();
      docs.slice(i, i + 400).forEach(doc => batch.delete(doc.ref));
      await batch.commit();
    }
    const container = getMessagesEl();
    if (container) container.innerHTML = "";
    historyLoadedFor = null;
  }

  window.AEATeacherMemory = { loadHistory, saveMessage, restoreHistory, sendTeacherMessage, clearHistory, getProfileData };
  window.sendTeacherMessage = sendTeacherMessage;

  const a = getAuth();
  if (a) a.onAuthStateChanged(u => { historyLoadedFor = null; if (u) restoreHistory(); });
})();
