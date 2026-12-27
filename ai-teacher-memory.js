
"use strict";

/* =====================================================
   AI ENGLISH ACADEMY — PERSONAL AI TEACHER MEMORY V3
   Firebase Chat History + Student Learning Profile
   ===================================================== */

(function () {
  const API =
    "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const COLLECTION = "ai_teacher_messages";
  const MAX_HISTORY = 12;
  const MAX_LENGTH = 3000;

  let sending = false;
  let historyLoadedFor = null;

  function getUser() {
    if (typeof auth !== "undefined" && auth.currentUser) {
      return auth.currentUser;
    }

    return null;
  }

  function getDB() {
    return typeof db !== "undefined" ? db : null;
  }

  function getProfileData() {
    const p = typeof profile !== "undefined" ? profile : {};

    return {
      academyLevel: p.academyLevel || "Beginner",
      xp: Number(p.xp || 0),
      placementCompleted: !!p.placementCompleted,
      placementScore: Number(p.placementScore || 0),
      aiLessonsCompleted: Number(p.aiLessonsCompleted || 0),
      learningStrengths: p.learningStrengths || [],
      learningWeaknesses: p.learningWeaknesses || [],
      lastLessonTitle: p.lastLessonTitle || "",
      lastLessonScore: Number(p.lastLessonScore || 0),
      lastLessonPassed: !!p.lastLessonPassed,
      completedLessonCount: Array.isArray(p.aiCompletedLessonIds)
        ? p.aiCompletedLessonIds.length
        : 0
    };
  }

  function collection() {
    const currentUser = getUser();
    const database = getDB();

    if (!currentUser || !database) {
      throw new Error("Please login first.");
    }

    return database
      .collection("users")
      .doc(currentUser.uid)
      .collection(COLLECTION);
  }

  function clean(value) {
    return String(value || "").trim().slice(0, MAX_LENGTH);
  }

  async function loadHistory() {
    const snapshot = await collection()
      .orderBy("createdAt", "desc")
      .limit(MAX_HISTORY)
      .get();

    return snapshot.docs
      .map(doc => {
        const item = doc.data();

        return {
          role: item.role === "assistant" ? "assistant" : "user",
          content: clean(item.content)
        };
      })
      .reverse();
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
    if (typeof window.addChatMessage === "function") {
      window.addChatMessage(content, type);
      return;
    }

    const container = document.getElementById("chatMessages");
    if (!container) return;

    const message = document.createElement("div");
    message.className = "chat-message " + type;
    message.textContent = content;
    container.appendChild(message);
    container.scrollTop = container.scrollHeight;
  }

  async function restoreHistory() {
    const currentUser = getUser();
    if (!currentUser) return;

    if (historyLoadedFor === currentUser.uid) return;

    try {
      const history = await loadHistory();

      const container = document.getElementById("chatMessages");

      if (container && history.length) {
        // Keep the existing welcome message and restore saved messages.
        history.forEach(item => {
          renderMessage(item.content, item.role);
        });
      }

      historyLoadedFor = currentUser.uid;
    } catch (error) {
      console.error("AI Teacher history loading failed:", error);
    }
  }

  async function sendTeacherMessage() {
    if (sending) return;

    const input = document.getElementById("chatInput");
    const button = document.getElementById("chatSend");

    if (!input) return;

    const message = clean(input.value);
    if (!message) return;

    const currentUser = getUser();

    if (!currentUser) {
      renderMessage("Please login to use AI Teacher.", "assistant");
      return;
    }

    sending = true;
    input.value = "";

    if (button) button.disabled = true;

    renderMessage(message, "user");

    let loadingElement = null;

    try {
      // Load previous conversation before saving this new question.
      const history = await loadHistory();

      await saveMessage("user", message);

      const token = await currentUser.getIdToken();
      const studentProfile = getProfileData();

      const container = document.getElementById("chatMessages");

      if (container) {
        loadingElement = document.createElement("div");
        loadingElement.className = "chat-message assistant";
        loadingElement.textContent = "AI Teacher is thinking...";
        container.appendChild(loadingElement);
        container.scrollTop = container.scrollHeight;
      }

      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          action: "chat",
          message,
          question: message,
          level: studentProfile.academyLevel,
          studentProfile,
          learningWeaknesses: studentProfile.learningWeaknesses,
          history
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI connection failed.");
      }

      const answer = clean(
        data.answer || data.response || data.message || data.content
      );

      if (!answer) {
        throw new Error("AI returned an empty response.");
      }

      if (loadingElement) {
        loadingElement.remove();
        loadingElement = null;
      }

      renderMessage(answer, "assistant");

      await saveMessage("assistant", answer);

    } catch (error) {
      if (loadingElement) loadingElement.remove();

      console.error("AI Teacher error:", error);

      renderMessage(
        "တောင်းပန်ပါတယ်။ ချိတ်ဆက်မှု အဆင်မပြေပါ။ " +
        String(error.message || error),
        "assistant"
      );

    } finally {
      sending = false;
      if (button) button.disabled = false;
      input.focus();
    }
  }

  async function clearHistory() {
    const snapshot = await collection().get();

    // Firestore batch limit is 500 operations.
    const docs = snapshot.docs;

    for (let i = 0; i < docs.length; i += 400) {
      const batch = getDB().batch();

      docs.slice(i, i + 400).forEach(doc => {
        batch.delete(doc.ref);
      });

      await batch.commit();
    }

    historyLoadedFor = null;
  }

  window.AEATeacherMemory = {
    loadHistory,
    saveMessage,
    restoreHistory,
    sendTeacherMessage,
    clearHistory,
    getProfileData
  };

  // Replace the existing AI Teacher send function.
  window.sendTeacherMessage = sendTeacherMessage;

  // Restore the current user's conversation after login.
  if (typeof auth !== "undefined") {
    auth.onAuthStateChanged(currentUser => {
      historyLoadedFor = null;

      if (currentUser) {
        restoreHistory();
      }
    });
  }

  // Preserve Enter-to-send behavior.
  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("chatInput");

    if (input) {
      input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          sendTeacherMessage();
        }
      });
    }
  });

})();
