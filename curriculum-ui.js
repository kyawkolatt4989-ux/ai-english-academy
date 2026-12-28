"use strict";

/* AI ENGLISH ACADEMY — AI CORE V10.1 (OPTIMIZED) */

(function () {
  const API = "https://ai-english-academy-new.kyawkolatt179822.workers.dev/ask";

  const LEVELS = [
    "Beginner A1",
    "Elementary A2",
    "Intermediate B1",
    "Upper Intermediate B2",
    "Advanced C1"
  ];

  const LEVEL_MAP = {
    A1: "Beginner A1",
    A2: "Elementary A2",
    B1: "Intermediate B1",
    B2: "Upper Intermediate B2",
    C1: "Advanced C1"
  };

  function getProfile() {
    return window.profile || {};
  }

  function getLevel() {
    const p = getProfile();
    const raw = p.academyLevel || p.level || "Beginner A1";
    return LEVEL_MAP[raw] || raw;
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

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("Server returned an invalid response.");
    }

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
      .replace(/`([^`]+)`/g, "<code style='background:#f1f5f9;padding:2px 5px;border-radius:4px'>$1</code>")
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
