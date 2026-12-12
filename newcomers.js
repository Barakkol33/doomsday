// "Quick reminder" article: a plain-language, need-to-know guide with the Events recap cards and inline character and title cards.
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  // Inline cards. `note` is a one-line, newcomer-friendly description.
  function chars(DD, list) {
    return `<div class="ncards">${list.map(([id, note]) => { const c = DD.C[id]; if (!c) return "";
      return `<a class="ncard" href="#/character/${id}">${DD.avatar(c, "lg")}<span><b>${esc(c.name)}</b>${c.alias ? `<i>${esc(c.alias)}</i>` : ""}<small>${esc(note)}</small></span></a>`; }).join("")}</div>`;
  }
  function titles(DD, list) {
    return `<div class="ncards">${list.map(([id, note]) => { const t = DD.T[id]; if (!t) return "";
      return `<a class="ncard t ${DD.isSeen(id) ? "seen" : ""}" href="#/title/${id}">${DD.poster(t)}<span><b>${esc(t.title)}</b><i>${t.release.slice(0, 4)}${t.upcoming ? " · coming Dec 18" : ""}</i><small>${esc(note)}</small></span></a>`; }).join("")}</div>`;
  }
  // Event cards: icon + name + when + a newcomer-friendly one-liner
  const EV_ICON = { "battle-of-new-york": "planet", "avengers-civil-war": "split", "the-snap": "sparkle", "time-heist": "hourglass", "battle-of-earth": "chevrons",
    "multiverse-unleashed": "infinity", "incursions": "planet", "spider-identity": "mask", "new-avengers": "chevrons", "galactus-828": "planet", "void-in-the-void": "ghost", "marvels-tear": "phase", "jean-awakening": "eye", "doomsday": "crown" };
  function events(DD, list) {
    return `<div class="ncards">${list.map(([id, note]) => { const e = DD.E[id]; if (!e) return "";
      return `<a class="ncard e" href="#/event/${id}"><span class="evi">${Art.icon(EV_ICON[id] === "split" ? "bolt" : (EV_ICON[id] || "hourglass"))}</span><span><b>${esc(e.name)}</b><i>${esc(e.when)}</i><small>${esc(note)}</small></span></a>`; }).join("")}</div>`;
  }
  const term = (w, d) => `<div class="term"><b>${w}</b><span>${d}</span></div>`;

  function view(DD) {
    return `<article class="newbie">
      <p class="kicker">Quick reminder</p>
      <h1>The Marvel story so far, in 5 minutes</h1>
      <p class="lede">You don't need to watch 70 movies and shows to enjoy <b>Avengers: Doomsday</b>. Here's what's going on, in plain words.</p>
      <p class="warn">Heads up: this guide gives away the big twists. That's the point.</p>

      <nav class="ntoc">${["The short version", "The heroes", "The big villain", "Five years later", "The multiverse", "Other worlds", "Doctor Doom", "Universe map", "Watch these", "Words you'll hear", "Recap video"].map((h, i) => `<a href="#${["n0", "n1", "n2", "n3", "n4", "n5", "n6", "n9", "n7", "n8", "n10"][i]}">${h}</a>`).join("")}</nav>

      <section id="n0"><h2>The short version</h2>
        <p>Since 2008, Marvel has made movies and TV shows that all happen in <b>one shared world</b>. Heroes from one movie show up in another, and events in one story change all the others. It's like a giant TV series where each film is an episode.</p>
        <p>The story so far has two big chapters. In the first, a team of heroes called <b>the Avengers</b> forms and fights a cosmic warlord named Thanos. In the second, the heroes find out there are <b>many universes</b>, and now they're starting to collide. Doomsday is where they collide.</p>
      </section>

      <section id="n1"><h2>The heroes</h2>
        <p>The original Avengers were six very different people who learned to work together:</p>
        ${chars(DD, [["tony", "A billionaire genius in a high-tech suit of armor. Funny, arrogant, brave."],
          ["steve", "A WWII soldier made into a super soldier, frozen in ice and woken up in modern times."],
          ["thor", "A Norse god of thunder from the realm of Asgard."],
          ["bruce", "A scientist who turns into a giant green monster when he's angry."],
          ["natasha", "A former Russian spy and expert fighter."],
          ["clint", "A master archer."]])}
        <p>Over the years more heroes joined: a teenage <b>Spider-Man</b>, the king of a hidden African nation called <b>Black Panther</b>, a sorcerer named <b>Doctor Strange</b>, a band of space misfits called the <b>Guardians of the Galaxy</b>, and many more.</p>
        ${events(DD, [["battle-of-new-york", "The first time the Avengers fight together, against an alien invasion."], ["avengers-civil-war", "The team splits over government control, and doesn't recover in time for Thanos."]])}
      </section>

      <section id="n2"><h2>The big villain: Thanos</h2>
        <p>Scattered across the universe were six magic gems called the <b>Infinity Stones</b>. Together they give total power. For ten years of movies, the heroes kept running into them without knowing the bigger picture.</p>
        ${chars(DD, [["thanos", "A giant alien who believes the universe is overcrowded and wants to “fix” it."]])}
        <p>Thanos collected all six Stones and, with a snap of his fingers, made <b>half of all living things disappear</b>, including many heroes. This is called <b>the Snap</b>, and the heroes lost.</p>
        ${events(DD, [["the-snap", "Half of all life vanishes."]])}
        ${titles(DD, [["avengers-infinity-war", "Thanos hunts the Stones. The heroes lose."], ["avengers-endgame", "Five years later, they try to undo it."]])}
      </section>

      <section id="n3"><h2>Five years later: winning, at a cost</h2>
        <p>The surviving heroes used time travel to borrow the Stones from the past and bring everyone back. They won, but <b>Iron Man died</b> saving everyone, and <b>Black Widow</b> sacrificed herself too. <b>Captain America</b> retired and handed his shield to his friend Sam.</p>
        ${events(DD, [["time-heist", "Time travel to borrow the Stones from the past."], ["battle-of-earth", "The final battle, and Tony's sacrifice."]])}
        <p>The world was left without its biggest heroes. New ones stepped up:</p>
        ${chars(DD, [["sam", "The new Captain America. No superpowers, just wings and heart."],
          ["shuri", "A genius inventor, now the Black Panther after her brother's death."],
          ["yelena", "Black Widow's sister. Leads a scrappy team of antiheroes."],
          ["bucky", "Captain America's best friend, once a brainwashed assassin, now on the good side."]])}
        <p>Yelena's team of misfits and former villains, the <b>Thunderbolts</b>, saved New York, and the government rebranded them as the <b>New Avengers</b>. They're in Doomsday.</p>
        ${events(DD, [["new-avengers", "Antiheroes save New York and get a new name."]])}
      </section>

      <section id="n4"><h2>The multiverse, explained simply</h2>
        <p>Imagine reality as a <b>tree</b>. Our world is one branch. Every big “what if” could grow a new branch: a world where things went differently. Each branch is a <b>universe</b>, and together they're the <b>multiverse</b>.</p>
        <p>For a long time, a secret agency called the <b>TVA</b> trimmed extra branches to keep one tidy timeline. When that system fell apart, branches started growing wildly. Loki (Thor's mischievous brother) ended up holding the whole tree together.</p>
        ${chars(DD, [["loki", "Thor's trickster brother. Started as a villain, ended up guarding all of reality."]])}
        <p>The danger: when two branches grow into each other, they crash. Marvel calls this an <b>incursion</b>. Picture two soap bubbles touching. Both pop, and everything in them is gone.</p>
        ${events(DD, [["multiverse-unleashed", "One death sets every timeline free."], ["incursions", "Universes can crash into each other."], ["spider-identity", "Spider-Man is unmasked, then forgotten by everyone."]])}
        ${titles(DD, [["loki-s1", "How the multiverse broke open."], ["doctor-strange-multiverse-of-madness", "Where incursions are explained."]])}
      </section>

      <section id="n5"><h2>Heroes from other worlds</h2>
        <p>Because universes are touching now, heroes from <b>other worlds</b> are crossing over. Two groups matter most for Doomsday.</p>
        <h3>The Fantastic Four</h3>
        <p>A family of explorers from a different Earth (a stylish, 1960s-looking world). They got powers in space, and they recently saved their world from Galactus, a giant who eats planets. At the end of their movie, they traveled to our universe.</p>
        ${events(DD, [["galactus-828", "Their fight with Galactus, and Doom's first appearance."]])}
        ${chars(DD, [["reed", "The genius leader. Can stretch his body like rubber."], ["sue", "Can turn invisible and make force fields. Reed's wife."],
          ["johnny", "Sue's brother. Bursts into flame and flies."], ["ben", "Reed's best friend, made of living rock."]])}
        <h3>The X-Men</h3>
        <p>Before Disney owned them, the X-Men starred in their own series of movies (2000–2020) from a different studio, set in <b>their own universe</b>. They're <b>mutants</b>: people born with powers, often feared by ordinary humans. Now, thanks to the multiverse, those same characters (and many of the same actors) are coming to Doomsday.</p>
        ${events(DD, [["void-in-the-void", "Deadpool brings the old Fox world into the picture."], ["marvels-tear", "A rift opens into a universe with the X-Men's Beast."]])}
        ${chars(DD, [["xavier", "A powerful mind reader who runs a school for mutants."], ["magneto", "Controls metal. Xavier's old friend and rival."],
          ["cyclops", "Shoots energy beams from his eyes."], ["wade", "Deadpool: a joking, unkillable mercenary who knows he's in a movie."]])}
      </section>

      <section id="n6"><h2>So who is Doctor Doom?</h2>
        ${chars(DD, [["doom", "Genius, sorcerer and ruler of his own country. Wears an iron mask. Believes only he can save everyone, his way."]])}
        <p>Doctor Doom is one of Marvel's most famous villains, and the Fantastic Four's arch-enemy. Unlike Thanos, he isn't an alien. He's a brilliant, proud human who believes the universe needs <b>him</b> in charge. We last saw him with the Fantastic Four's baby, Franklin, a child who may be one of the most powerful beings anywhere.</p>
        <p>The twist that has fans buzzing: Doom is played by <b>Robert Downey Jr.</b>, the same actor who played Iron Man. Whether there's a story reason for that is one of Doomsday's big mysteries.</p>
      </section>

      <section id="n9"><h2>Universe map</h2><p>Doomsday brings these worlds together. Highlighted characters are announced for the film.</p>${Features.universes(DD)}</section>

      <section id="n7"><h2>Only have time for a few? Watch these</h2>
        <p>If you can only watch five things before Doomsday, these give you the most of what you need:</p>
        ${titles(DD, [["avengers-endgame", "The end of the first saga. Huge, emotional, and the reason everything after matters."],
          ["loki-s1", "A TV series about the multiverse breaking open. Fun and clever."],
          ["deadpool-and-wolverine", "Funny and gory; brings the old X-Men universe into the picture."],
          ["thunderbolts", "Meet the New Avengers, the team that'll be in Doomsday."],
          ["fantastic-four-first-steps", "Meet the Fantastic Four and get the first glimpse of Doom."]])}
        <p>Want the full shortlist? <a class="inline-link" href="#/titles" data-pri="essential">See all Essential titles</a>.</p>
      </section>

      <section id="n8"><h2>Words you'll hear</h2>
        <div class="terms">
          ${term("The Snap", "When Thanos wiped out half of all life. Undone five years later.")}
          ${term("The Blip", "The five years people were gone. Everyone who came back hadn't aged.")}
          ${term("Infinity Stones", "Six gems that each control part of reality: space, mind, reality, power, time and soul.")}
          ${term("Multiverse", "All the parallel universes, like branches of one tree.")}
          ${term("Variant", "Another version of a person from a different branch, like a different Loki.")}
          ${term("Incursion", "Two universes colliding. Both get destroyed.")}
          ${term("TVA", "A time-police bureaucracy that used to keep the timeline tidy.")}
          ${term("Mutant", "Someone born with powers, like the X-Men.")}
          ${term("Earth-616", "The name for the main Marvel universe. Other Earths get other numbers.")}
          ${term("Post-credits scene", "A short scene after the credits that teases what's next. Always stay for them.")}
        </div>
      </section>

      <section id="n10">${Features.videos(DD, "general") ? `<h2>Prefer to watch a recap?</h2>${Features.videos(DD, "general")}` : ""}</section>
    </article>`;
  }

  document.addEventListener("click", ev => {
    const a = ev.target.closest(".ntoc a"); if (!a) return;
    ev.preventDefault(); document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" });
  });

  window.Newcomers = { view };
})();
