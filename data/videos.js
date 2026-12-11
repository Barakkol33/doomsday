// Recap videos to show every visitor. Links open on YouTube.
// Add entries like: { title: "Every MCU movie recapped", url: "https://www.youtube.com/watch?v=…", channel: "Channel name" }
// `general` shows on the Doomsday Prep page; `byTitle` shows on a title's page (key = title id, e.g. "avengers-endgame").
window.MCU = window.MCU || {};
window.MCU.videos = {
  general: [],
  byTitle: {}
};
