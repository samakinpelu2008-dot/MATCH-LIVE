// Live Football Studio — Firebase Realtime Database

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  update,
  remove,
  onValue,
  push,
  runTransaction,
  onDisconnect
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWf5Gc2Sp9FbE32v50SYWzGi1jzexgEh8",
  authDomain: "live-football-studio.firebaseapp.com",
  databaseURL: "https://live-football-studio-default-rtdb.firebaseio.com",
  projectId: "live-football-studio",
  storageBucket: "live-football-studio.firebasestorage.app",
  messagingSenderId: "128011035248",
  appId: "1:128011035248:web:deb102add5a4702783cab5"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const matchPath = id => ref(db, `matches/${id}`);

export function saveMatch(match) {
  if (!match?.id) return Promise.reject(new Error("Match ID is required"));
  return set(matchPath(match.id), match);
}

export function updateMatch(matchId, changes) {
  return update(matchPath(matchId), changes);
}

export function deleteMatch(matchId) {
  return remove(matchPath(matchId));
}

export function listenForMatches(callback, onError) {
  return onValue(
    ref(db, "matches"),
    snapshot => {
      const data = snapshot.val() || {};
      const matches = Object.entries(data)
        .map(([id, match]) => ({ id, ...match }))
        .sort((a, b) => {
          const da = `${a.date || ""} ${a.time || ""}`;
          const dbb = `${b.date || ""} ${b.time || ""}`;
          return da.localeCompare(dbb);
        });
      callback(matches);
    },
    error => {
      console.error("Firebase matches listener:", error);
      if (onError) onError(error);
    }
  );
}

export function listenForMatch(matchId, callback, onError) {
  return onValue(
    matchPath(matchId),
    snapshot => {
      callback(snapshot.exists() ? { id: matchId, ...snapshot.val() } : null);
    },
    error => {
      console.error("Firebase match listener:", error);
      if (onError) onError(error);
    }
  );
}

export function sendChat(matchId, message) {
  return set(push(ref(db, `chats/${matchId}`)), {
    visitorId: message?.visitorId || "",
    name: message?.name || "Fan",
    text: message?.text || "",
    type: message?.type || "text",
    audioData: message?.audioData || null,
    duration: message?.duration || 0,
    replyTo: message?.replyTo || null,
    timestamp: Date.now()
  });
}

export function deleteChat(matchId, messageId) {
  return remove(ref(db, `chats/${matchId}/${messageId}`));
}


export function listenForChat(matchId, callback, onError) {
  return onValue(
    ref(db, `chats/${matchId}`),
    snapshot => {
      const data = snapshot.val() || {};
      const messages = Object.entries(data)
        .map(([id, message]) => ({ id, ...message }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      callback(messages);
    },
    error => {
      console.error("Firebase chat listener:", error);
      if (onError) onError(error);
    }
  );
}

export function sendAnnouncement(matchId, text) {
  return set(ref(db, `commands/${matchId}/announcement`), {
    text,
    timestamp: Date.now()
  });
}

export function showRewardedAd(matchId) {
  return set(ref(db, `commands/${matchId}/rewardedAd`), {
    show: true,
    timestamp: Date.now()
  });
}

export function clearRewardedAd(matchId) {
  return update(ref(db, `commands/${matchId}/rewardedAd`), {
    show: false
  });
}


export function listenForLikes(matchId, callback, onError) {
  return onValue(ref(db, `likes/${matchId}`), snapshot => {
    const data = snapshot.val() || {};
    callback(data);
  }, error => {
    console.error("Firebase likes listener:", error);
    if (onError) onError(error);
  });
}

export function toggleLike(matchId, visitorId, liked) {
  const likeRef = ref(db, `likes/${matchId}/${visitorId}`);
  return liked ? remove(likeRef) : set(likeRef, true);
}

export function listenForVotes(matchId, callback, onError) {
  return onValue(ref(db, `votes/${matchId}`), snapshot => {
    const data = snapshot.val() || {};
    callback(data);
  }, error => {
    console.error("Firebase votes listener:", error);
    if (onError) onError(error);
  });
}

export function castVote(matchId, visitorId, choice) {
  return set(ref(db, `votes/${matchId}/${visitorId}`), { choice, timestamp: Date.now() });
}

export function listenForPresence(matchId, callback, onError) {
  return onValue(ref(db, `presence/${matchId}`), snapshot => {
    const data = snapshot.val() || {};
    callback(data);
  }, error => {
    console.error("Firebase presence listener:", error);
    if (onError) onError(error);
  });
}

export async function connectPresence(matchId, visitorId) {
  const presenceRef = ref(db, `presence/${matchId}/${visitorId}`);
  await onDisconnect(presenceRef).remove();
  return set(presenceRef, { joinedAt: Date.now() });
}

export function listenForCommand(matchId, command, callback, onError) {
  return onValue(ref(db, `commands/${matchId}/${command}`), snapshot => {
    callback(snapshot.exists() ? snapshot.val() : null);
  }, error => {
    console.error(`Firebase command ${command}:`, error);
    if (onError) onError(error);
  });
}

export { app, db };
