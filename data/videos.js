// Recap videos shown to every visitor. Links open on YouTube.
//
// Each video:
//   { title: "Name", url: "https://www.youtube.com/watch?v=…", channel: "Channel (optional)", channelUrl: "https://www.youtube.com/@… (optional)",
//     start: "1:23" (optional: open the video at this point),
//     chapters: [ { at: "12:30", label: "Loki explained", title: "loki-s1" } ] (optional) }
// A chapter's `title` (a title id) also puts a "jump to" link on that movie/show's page.
//
// `general` shows on the Doomsday Prep and "New here?" pages; `byTitle` shows on one title's page (key = title id).
window.MCU = window.MCU || {};
window.MCU.videos = {
  general: [
    { title: "Entire MCU Timeline After Endgame Till Doomsday Explained in 57 Minutes", url: "https://www.youtube.com/watch?v=-m8qRdB45ZA",
      channel: "DypsyYaps", channelUrl: "https://www.youtube.com/@DypsyYaps",
      note: "Recommended. Just under an hour, going in order from Endgame to the newest Doomsday footage and pointing out every clue that leads to Doom. Tap a timestamp to jump to a part.",
      chapters: [
        {"at": "0:00", "label": "What Doomsday is about", "title": "avengers-doomsday"},
        {"at": "0:40", "label": "The three universes, and what an incursion is"},
        {"at": "1:47", "label": "Infinity War in a minute", "title": "avengers-infinity-war"},
        {"at": "2:16", "label": "Endgame: the Time Heist and its cost", "title": "avengers-endgame"},
        {"at": "5:27", "label": "WandaVision", "title": "wandavision"},
        {"at": "7:14", "label": "The Falcon and the Winter Soldier", "title": "falcon-winter-soldier"},
        {"at": "8:30", "label": "Loki, Season 1: the multiverse breaks open", "title": "loki-s1"},
        {"at": "10:20", "label": "What If…?", "title": "what-if-s1"},
        {"at": "11:21", "label": "Spider-Man: Far From Home", "title": "spider-man-far-from-home"},
        {"at": "12:40", "label": "Shang-Chi", "title": "shang-chi"},
        {"at": "13:38", "label": "Eternals", "title": "eternals"},
        {"at": "14:58", "label": "Black Widow", "title": "black-widow"},
        {"at": "16:02", "label": "Hawkeye", "title": "hawkeye"},
        {"at": "16:46", "label": "Spider-Man: No Way Home", "title": "spider-man-no-way-home"},
        {"at": "18:28", "label": "Doctor Strange in the Multiverse of Madness", "title": "doctor-strange-multiverse-of-madness"},
        {"at": "20:35", "label": "Thor: Love and Thunder", "title": "thor-love-and-thunder"},
        {"at": "21:37", "label": "She-Hulk", "title": "she-hulk"},
        {"at": "22:06", "label": "Ms. Marvel: the first MCU mutant", "title": "ms-marvel"},
        {"at": "23:10", "label": "Black Panther: Wakanda Forever", "title": "black-panther-wakanda-forever"},
        {"at": "24:17", "label": "Ant-Man and the Wasp: Quantumania", "title": "ant-man-quantumania"},
        {"at": "26:00", "label": "Why Kang was dropped and Doom took over"},
        {"at": "26:58", "label": "Who Doctor Doom is in the comics"},
        {"at": "28:14", "label": "Guardians of the Galaxy Vol. 3", "title": "guardians-of-the-galaxy-vol-3"},
        {"at": "29:20", "label": "Secret Invasion", "title": "secret-invasion"},
        {"at": "30:12", "label": "The Marvels", "title": "the-marvels"},
        {"at": "31:26", "label": "Ironheart", "title": "ironheart"},
        {"at": "32:17", "label": "Agatha All Along", "title": "agatha-all-along"},
        {"at": "33:23", "label": "Loki, Season 2: Loki holds the timelines together", "title": "loki-s2"},
        {"at": "34:41", "label": "The Sentinels and Days of Future Past", "title": "x-men-days-of-future-past"},
        {"at": "35:32", "label": "Deadpool & Wolverine: anchor beings", "title": "deadpool-and-wolverine"},
        {"at": "37:19", "label": "Captain America: Brave New World", "title": "captain-america-brave-new-world"},
        {"at": "39:12", "label": "Daredevil: Born Again", "title": "daredevil-born-again-s1"},
        {"at": "39:51", "label": "Thunderbolts*", "title": "thunderbolts"},
        {"at": "41:37", "label": "The Fantastic Four: First Steps", "title": "fantastic-four-first-steps"},
        {"at": "44:16", "label": "Wonder Man", "title": "wonder-man"},
        {"at": "45:14", "label": "Spider-Man: Brand New Day", "title": "spider-man-brand-new-day"},
        {"at": "46:53", "label": "Endgame Encore: the new ending and credits scenes"},
        {"at": "48:35", "label": "The Doomsday cast reveal", "title": "avengers-doomsday"},
        {"at": "49:37", "label": "The Doomsday teasers"},
        {"at": "51:10", "label": "The poster, first trailer and new footage"},
        {"at": "53:55", "label": "Why Doom has Tony Stark's face: fan theories"},
        {"at": "55:46", "label": "Secret Wars in the comics, and what comes next"}
      ] }
  ],
  byTitle: {}
};
