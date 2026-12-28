
"use strict";

/* AI ENGLISH ACADEMY — AI CORE V10 */

(function () {
  const API =
    "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const LEVELS = [
    "Beginner A1",
    "Elementary A2",
    "Intermediate B1",
    "Upper Intermediate B2",
    "Advanced C1"
  ];

  function getProfile() {
    return window.profile || {};
  }

  function getLevel() {
    const p = getProfile();
    return p.academyLevel || p.level || "Beginner A1";
  }

  async function request(type, data = {}) {
    const user = window.auth?.currentUser;
    let token = "";

    if (user) {
      token = await user.getIdToken();
    }

    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({
        type,
        level: getLevel(),
        studentProfile: {
          ...getProfile(),
          academyLevel: getLevel()
        },
        ...data
      })
    });

    const result = await response.json();

    if (!response.ok || result.status === "error") {
      throw new Error(result.error || "AI request failed.");
    }

    return result;
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function formatText(value) {
    return escapeHTML(value)
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function firestore() {
    return window.db || window.firebase?.firestore?.();
  }

  function userRef() {
    const uid = window.auth?.currentUser?.uid;
    const db = firestore();

    if (!uid || !db) return null;

    return db.collection("users").doc(uid);
  }

  window.AEACore = {
    API,
    LEVELS,
    getProfile,
    getLevel,
    request,
    escapeHTML,
    formatText,
    firestore,
    userRef
  };
})();
