// Recap videos shown to every visitor. Links open on YouTube.
//
// Each video:
//   { title: "Name", url: "https://www.youtube.com/watch?v=…", channel: "Channel (optional)",
//     start: "1:23" (optional: open the video at this point),
//     chapters: [ { at: "12:30", label: "Loki explained", title: "loki-s1" } ] (optional) }
// A chapter's `title` (a title id) also puts a "jump to" link on that movie/show's page.
//
// `general` shows on the Doomsday Prep and "New here?" pages; `byTitle` shows on one title's page (key = title id).
window.MCU = window.MCU || {};
window.MCU.videos = {
  general: [
    { title: "Everything since Endgame: recap", url: "https://www.youtube.com/watch?v=-m8qRdB45ZA",
      note: "Recommended: explains everything that happened after Avengers: Endgame.", chapters: [] }
  ],
  byTitle: {}
};
