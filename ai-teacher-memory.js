
"use strict";

/* =====================================================
   AI ENGLISH ACADEMY
   AI TEACHER PERSONAL LEARNING MEMORY V2
   Firebase Conversation Storage
   ===================================================== */

(function () {
  const API =
    "https://ai-english-academy-new.workers.dev/ask";

  const COLLECTION = "ai_teacher_messages";
  const MAX_HISTORY = 12;
  const MAX_MESSAGE_LENGTH = 3000;

  let loading = false;

  function getUser() {
    return window.auth?.currentUser || window.user || null;
  }

  function getDatabase() {
    return window.db || null;
  }

  function getMessageCollection() {
    const user = getUser();
    const db = getDatabase();

    if (!user || !db) {
      throw new Error("Firebase login required.");
    }

    return db.collection("users")
      .doc(user.uid)
      .collection(COLLECTION);
  }

  function cleanText(value) {
    return String(value || "")
      .trim()
      .slice(0, MAX_MESSAGE_LENGTH);
  }

  function getProfile() {
    const profile = window.profile || {};

    return {
      academyLevel: profile.academyLevel || "Beginner",
      xp: Number(profile.xp || 0),
      placementCompleted: !!profile.placementCompleted,
      placementScore: Number(profile.placementScore || 0),
      aiLessonsCompleted: Number(profile.aiLessonsCompleted || 0),
      learningStrengths: Array.isArray(profile.learningStrengths)
        ? profile.learningStrengths.slice(0, 20)
        : [],
      learningWeaknesses: Array.isArray(profile.learningWeaknesses)
        ? profile.learningWeaknesses.slice(0, 20)
        : [],
      lastLessonTitle: profile.lastLessonTitle || "",
      lastLessonScore: Number(profile.lastLessonScore || 0),
      lastLessonPassed: !!profile.lastLessonPassed
    };
  }

  async function loadHistory() {
    const collection = getMessageCollection();

    const snapshot = await collection
      .orderBy("createdAt", "desc")
      .limit(MAX_HISTORY)
      .get();

    return snapshot.docs
      .map(doc => {
        const data = doc.data();

        return {
          role: data.role === "assistant"
            ? "assistant"
            : "user",
          content: cleanText(data.content)
        };
      })
      .reverse();
  }

  async function saveMessage(role, content) {
    const collection = getMessageCollection();

    await collection.add({
      role: role === "assistant" ? "assistant" : "user",
      content: cleanText(content),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function ask(message) {
    if (loading) {
      throw new Error("Please wait for the previous response.");
    }

    const user = getUser();

    if (!user) {
      throw new Error("Please login first.");
    }

    loading = true;

    try {
      const history = await loadHistory();
      const profile = getProfile();
      const token = await user.getIdToken();

      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          action: "chat",
          message: cleanText(message),
          level: profile.academyLevel,
          studentProfile: profile,
          history
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "AI connection failed."
        );
      }

      return data.answer || data.response || "";

    } finally {
      loading = false;
    }
  }

  async function send(message) {
    const text = cleanText(message);

    if (!text) {
      throw new Error("Please enter a message.");
    }

    await saveMessage("user", text);

    const answer = await ask(text);

    if (answer) {
      await saveMessage("assistant", answer);
    }

    return answer;
  }

  async function clearHistory() {
    const collection = getMessageCollection();
    const snapshot = await collection.get();
    const batch = getDatabase().batch();

    snapshot.docs.forEach(doc => {
      batch.delete(doc.ref);
    });

    await batch.commit();
  }

  window.AEATeacherMemory = {
    loadHistory,
    saveMessage,
    ask,
    send,
    clearHistory,
    getProfile
  };

})();
