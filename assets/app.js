/* Mary’s Journey Adventure */
(function () {
  "use strict";

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = null;
  var previousScreen = "title";
  var eventQueue = [];
  var busy = false;

  var screens = {
    title: $("screen-title"),
    how: $("screen-how"),
    about: $("screen-about"),
    setup: $("screen-setup"),
    play: $("screen-play"),
    win: $("screen-win")
  };

  function $(id) { return document.getElementById(id); }

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      var el = screens[key];
      if (!el) return;
      var on = key === name;
      el.classList.toggle("is-on", on);
      el.hidden = !on;
    });
  }

  function spaceById(id) {
    return MJ.SPACES[id - 1];
  }

  function treasureById(id) {
    for (var i = 0; i < MJ.TREASURES.length; i++) if (MJ.TREASURES[i].id === id) return MJ.TREASURES[i];
    return null;
  }

  /* ---------- lightbox (tap to enlarge) ---------- */
  var lightbox = $("lightbox");
  function openLightbox(src, alt) {
    var img = lightbox.querySelector(".lightbox-stage img");
    img.src = src;
    img.alt = alt || "";
    lightbox.hidden = false;
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.querySelector(".lightbox-stage img").src = "";
  }
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("button.zoom");
    if (!btn) return;
    var img = btn.querySelector("img");
    var src = btn.getAttribute("data-full") || (img && img.currentSrc) || (img && img.src);
    var alt = (img && img.alt) || "";
    if (src) openLightbox(src, alt);
  });

  /* ---------- dice ---------- */
  function drawDie(el, n) {
    el.setAttribute("data-face", String(n));
    el.textContent = "";
    var span = document.createElement("span");
    span.textContent = String(n);
    el.appendChild(span);
  }

  function rollDie(el, done) {
    var n = 1 + Math.floor(Math.random() * 6);
    if (reduced) {
      drawDie(el, n);
      done(n);
      return;
    }
    el.classList.add("is-rolling");
    var ticks = 0;
    var t = setInterval(function () {
      drawDie(el, 1 + Math.floor(Math.random() * 6));
      ticks += 1;
      if (ticks >= 8) {
        clearInterval(t);
        el.classList.remove("is-rolling");
        drawDie(el, n);
        done(n);
      }
    }, 60);
  }

  /* ---------- board ---------- */
  function buildBoard() {
    var board = $("board");
    board.innerHTML = "";
    MJ.SPACES.forEach(function (sp) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "space" + (sp.kind === "storm" ? " is-storm" : "");
      btn.setAttribute("data-id", String(sp.id));
      btn.setAttribute("aria-label", "Space " + sp.id + ", " + sp.name + (sp.kind === "storm" ? ", storm space" : ""));
      var img = document.createElement("img");
      img.src = sp.images[0].src;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      var shade = document.createElement("span");
      shade.className = "shade";
      var meta = document.createElement("span");
      meta.className = "meta";
      meta.innerHTML = "<span class='num'>" + sp.id + "</span>" +
        "<span class='sname'>" + (sp.short || sp.name) + "</span>" +
        (sp.kind === "storm" ? "<span class='stag'>Storm</span>" : "") +
        (sp.kind === "start" ? "<span class='stag'>Start</span>" : "") +
        (sp.kind === "finish" ? "<span class='stag'>Finish</span>" : "");
      var toks = document.createElement("span");
      toks.className = "tokens";
      toks.setAttribute("data-tokens", String(sp.id));
      btn.appendChild(img);
      btn.appendChild(shade);
      btn.appendChild(meta);
      btn.appendChild(toks);
      btn.addEventListener("click", function () { focusSpace(sp.id, true); });
      board.appendChild(btn);
    });
  }

  function renderTokens() {
    var holders = document.querySelectorAll("[data-tokens]");
    holders.forEach(function (h) { h.innerHTML = ""; });
    if (!state) return;
    state.players.forEach(function (p, i) {
      var hold = document.querySelector("[data-tokens='" + p.space + "']");
      if (!hold) return;
      var t = document.createElement("span");
      t.className = "token";
      t.style.background = p.color.hex;
      t.title = p.name;
      t.setAttribute("aria-label", p.name + " on space " + p.space);
      if (i === state.current) t.classList.add("is-moving");
      hold.appendChild(t);
    });
    document.querySelectorAll(".space").forEach(function (el) {
      var id = Number(el.getAttribute("data-id"));
      var here = state.players.some(function (p) { return p.space === id; });
      el.classList.toggle("is-here", here);
    });
  }

  function focusSpace(id, openPic) {
    var sp = spaceById(id);
    if (!sp) return;
    var img = $("stage-img");
    var cap = $("stage-cap");
    img.src = sp.images[0].src;
    img.alt = sp.images[0].alt;
    $("stage-zoom").setAttribute("data-full", sp.images[0].src);
    cap.textContent = "Space " + sp.id + " · " + sp.name + ". " + sp.images[0].caption;
    if (openPic && img.src) {
      /* just update the stage; enlarge stays a deliberate tap */
    }
  }

  /* ---------- chest ---------- */
  function playerHas(itemId) {
    if (!state) return false;
    /* kit + stone are always packed */
    if (itemId === "stone" || itemId === "clothes" || itemId === "bible-bag" || itemId === "needle-tin") return true;
    return state.found.indexOf(itemId) !== -1;
  }

  function addItems(ids) {
    ids = ids || [];
    ids.forEach(function (id) {
      if (state.found.indexOf(id) === -1) state.found.push(id);
    });
  }

  function renderChest() {
    var hero = $("chest-hero-img");
    if (state && state.found.length) {
      hero.src = "assets/images/chest/chest-open-treasures.jpg";
      hero.alt = "The green chest stands open, with treasures set out around it.";
      $("chest-hero-zoom").setAttribute("data-full", hero.src);
    } else {
      hero.src = "assets/images/chest/chest-open-kit.jpg";
      hero.alt = "The green chest stands open, packed with dresses, a Bible, a bag, shoes and sewing things.";
      $("chest-hero-zoom").setAttribute("data-full", hero.src);
    }
    fillLoot($("loot-kit"), MJ.KIT, true);
    fillLoot($("loot-found"), MJ.TREASURES, false);
  }

  function fillLoot(root, list, always) {
    root.innerHTML = "";
    list.forEach(function (it) {
      var has = always || playerHas(it.id);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "loot-item" + (has ? "" : " is-locked");
      btn.innerHTML = "<img src='" + it.src + "' alt=''>" +
        "<p class='nm'>" + it.name + "</p>";
      if (has) {
        btn.addEventListener("click", function () { openLightbox(it.src, it.alt); });
      } else {
        btn.disabled = true;
      }
      root.appendChild(btn);
    });
  }

  function openChest() {
    renderChest();
    $("modal-chest").hidden = false;
    $("chest-close").focus();
  }
  function closeChest() { $("modal-chest").hidden = true; }
  $("chest-close").addEventListener("click", closeChest);
  $("btn-chest").addEventListener("click", openChest);
  $("btn-win-chest").addEventListener("click", openChest);

  /* ---------- events ---------- */
  function openEvent(spaceId, then) {
    var sp = spaceById(spaceId);
    var modal = $("modal-event");
    $("event-kicker").textContent = "Space " + sp.id + (sp.kind === "storm" ? " · Storm space" : "");
    $("event-title").textContent = sp.name;
    var pics = $("event-pics");
    pics.innerHTML = "";
    sp.images.forEach(function (im) {
      var fig = document.createElement("figure");
      fig.innerHTML = "<button type='button' class='zoom' aria-label='View this picture larger' data-full='" + im.src + "'>" +
        "<img src='" + im.src + "' alt=\"" + im.alt.replace(/"/g, "&quot;") + "\"></button>" +
        "<figcaption class='stage-cap'>" + im.caption + "</figcaption>";
      pics.appendChild(fig);
    });
    $("event-story").innerHTML = "<p>" + sp.story + "</p>";
    var box = $("event-choices");
    box.innerHTML = "";
    var cont = $("event-continue");
    cont.hidden = true;
    (sp.choices || []).forEach(function (ch) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = ch.label;
      b.addEventListener("click", function () {
        box.innerHTML = "<div class='result'><p>" + ch.result + (sp.after ? " " + sp.after : "") + "</p></div>";
        if (sp.items && sp.items.length) addItems(sp.items);
        var names = (sp.items || []).map(function (id) {
          var t = treasureById(id);
          return t ? t.name : id;
        });
        if (names.length) {
          var p = document.createElement("p");
          p.textContent = "Added to the memory chest: " + names.join(", ") + ".";
          box.querySelector(".result").appendChild(p);
        }
        cont.hidden = false;
        cont.focus();
      });
      box.appendChild(b);
    });
    if (!sp.choices || !sp.choices.length) {
      cont.hidden = false;
    }
    modal.hidden = false;
    var first = box.querySelector("button") || cont;
    if (first) first.focus();
    cont.onclick = function () {
      modal.hidden = true;
      cont.onclick = null;
      if (then) then();
    };
  }

  /* ---------- storm ---------- */
  function openStorm(then) {
    var modal = $("modal-storm");
    $("storm-text").textContent = "You have landed on a storm space. You must roll a 4, 5 or 6 before you can move on. If you roll 1, 2 or 3, stay where you are and try again on your next turn.";
    $("storm-status").textContent = "";
    $("storm-continue").hidden = true;
    $("btn-storm-roll").disabled = false;
    drawDie($("storm-die"), 1);
    modal.hidden = false;
    $("btn-storm-roll").focus();
    $("btn-storm-roll").onclick = function () {
      $("btn-storm-roll").disabled = true;
      rollDie($("storm-die"), function (n) {
        if (n >= 4) {
          var p = state.players[state.current];
          p.stormLocked = false;
          $("storm-status").textContent = "You rolled a " + n + ". The storm eases. You may move on your next turn.";
          $("storm-continue").hidden = false;
          $("storm-continue").focus();
          $("storm-continue").onclick = function () {
            modal.hidden = true;
            if (then) then();
          };
        } else {
          $("storm-status").textContent = "You rolled a " + n + ". The ship still rolls. Stay where you are and try again on your next turn.";
          $("storm-continue").hidden = false;
          $("storm-continue").focus();
          $("storm-continue").onclick = function () {
            modal.hidden = true;
            if (then) then();
          };
        }
      });
    };
  }

  /* ---------- turn flow ---------- */
  function currentPlayer() { return state.players[state.current]; }

  function setStatus(msg) { $("status").textContent = msg || ""; }

  function updateTurnLabel() {
    var p = currentPlayer();
    $("turn-label").textContent = p.name === "You" ? "Your turn" : p.name + "’s turn";
    $("turn-label").style.color = p.color.hex;
  }

  function startGame(n, opts) {
    opts = opts || {};
    state = {
      players: [],
      current: 0,
      found: [],
      started: true,
      winner: null,
      plyStartSeen: false
    };
    for (var i = 0; i < n; i++) {
      state.players.push({
        name: n === 1 ? "You" : "Player " + (i + 1),
        color: MJ.PLAYER_COLORS[i],
        space: 1,
        stormLocked: false,
        seen: { 1: true }
      });
    }
    showScreen("play");
    renderTokens();
    focusSpace(1, false);
    updateTurnLabel();
    drawDie($("die"), 1);
    if (opts.silent) {
      state.plyStartSeen = true;
      $("btn-roll").disabled = false;
      return;
    }
    $("btn-roll").disabled = true;
    /* Opening event at Plymouth, once, then first player may roll */
    openEvent(1, function () {
      state.plyStartSeen = true;
      $("btn-roll").disabled = false;
      if (n === 1) setStatus("You are at Plymouth. Roll the die to begin.");
      else setStatus(currentPlayer().name + " is first. Roll the die to begin.");
    });
  }

  function nextTurn() {
    if (state.winner) return;
    state.current = (state.current + 1) % state.players.length;
    updateTurnLabel();
    renderTokens();
    focusSpace(currentPlayer().space, false);
    $("btn-roll").disabled = false;
    var p = currentPlayer();
    if (p.stormLocked) {
      setStatus((p.name === "You" ? "You are" : p.name + " is") + " still in the storm. Roll a 4, 5 or 6 to move on.");
    } else {
      setStatus((p.name === "You" ? "Your turn" : p.name + "’s turn") + ". Roll the die.");
    }
  }

  function animateMove(player, from, to, done) {
    var path = [];
    for (var s = from + 1; s <= to; s++) path.push(s);
    if (!path.length) { done(); return; }
    if (reduced) {
      player.space = to;
      renderTokens();
      focusSpace(to, false);
      done();
      return;
    }
    var i = 0;
    function step() {
      player.space = path[i];
      renderTokens();
      focusSpace(player.space, false);
      i += 1;
      if (i < path.length) setTimeout(step, 280);
      else done();
    }
    setTimeout(step, 180);
  }

  function afterArrival(player, landedOn, passed) {
    /* Show events for newly visited spaces, in order, then handle storm lock, then maybe win */
    eventQueue = passed.filter(function (id) { return !player.seen[id]; });
    function nextEvent() {
      if (!eventQueue.length) {
        finishArrival(player, landedOn);
        return;
      }
      var id = eventQueue.shift();
      player.seen[id] = true;
      openEvent(id, nextEvent);
    }
    nextEvent();
  }

  function finishArrival(player, landedOn) {
    var sp = spaceById(player.space);
    if (player.space >= 10) {
      player.space = 10;
      renderTokens();
      win(player);
      return;
    }
    if (sp.kind === "storm" && landedOn) {
      player.stormLocked = true;
      openStorm(function () {
        busy = false;
        $("btn-roll").disabled = false;
        nextTurn();
      });
      return;
    }
    busy = false;
    $("btn-roll").disabled = false;
    nextTurn();
  }

  function win(player) {
    state.winner = player;
    busy = false;
    $("win-title").textContent = (state.players.length === 1 ? "You have made it!" : player.name + " has made it!");
    $("win-text").textContent = "The Shadow Lord is quiet. Bellevue’s fields are all round, and the memory chest holds the story of the journey — from Plymouth to a happy home.";
    showScreen("win");
  }

  function takeTurn() {
    if (busy || !state || state.winner) return;
    var player = currentPlayer();
    busy = true;
    $("btn-roll").disabled = true;

    if (player.stormLocked) {
      openStorm(function () {
        busy = false;
        $("btn-roll").disabled = false;
        nextTurn();
      });
      return;
    }

    rollDie($("die"), function (n) {
      var from = player.space;
      var dest = Math.min(10, from + n);
      setStatus((player.name === "You" ? "You" : player.name) + " rolled a " + n + ".");
      var passed = [];
      for (var s = from + 1; s <= dest; s++) passed.push(s);
      var landedOn = (from + n) <= 10 ? dest : 10;
      /* overshoot still lands on 10 */
      if (from + n >= 10) landedOn = 10;
      animateMove(player, from, dest, function () {
        var stopped = true;
        afterArrival(player, stopped, passed);
      });
    });
  }

  $("btn-roll").addEventListener("click", takeTurn);

  /* ---------- nav ---------- */
  $("btn-play").addEventListener("click", function () { previousScreen = "title"; showScreen("setup"); });
  $("btn-how").addEventListener("click", function () { previousScreen = "title"; showScreen("how"); });
  $("btn-about").addEventListener("click", function () { previousScreen = "title"; fillAbout(); showScreen("about"); });
  $("btn-play-about").addEventListener("click", function () { previousScreen = "play"; fillAbout(); showScreen("about"); });
  document.querySelectorAll("[data-back]").forEach(function (b) {
    b.addEventListener("click", function () {
      showScreen(previousScreen === "play" && state ? "play" : previousScreen || "title");
    });
  });
  document.querySelectorAll("[data-players]").forEach(function (b) {
    b.addEventListener("click", function () { startGame(Number(b.getAttribute("data-players"))); });
  });
  $("btn-again").addEventListener("click", function () {
    state = null;
    showScreen("setup");
  });

  function fillAbout() {
    var ul = $("credit-period");
    if (ul.getAttribute("data-filled")) return;
    MJ.PERIOD_CREDITS.forEach(function (c) {
      var li = document.createElement("li");
      li.textContent = c;
      ul.appendChild(li);
    });
    ul.setAttribute("data-filled", "1");
  }

  /* ---------- boot ---------- */
  buildBoard();
  drawDie($("die"), 1);
  drawDie($("storm-die"), 1);

  /* Screenshot and test hooks: ?shot=title|setup|board|event|storm|chest|win */
  function applyShot() {
    var params = new URLSearchParams(window.location.search);
    var shot = params.get("shot");
    if (!shot) return;
    reduced = true;
    if (shot === "title") { showScreen("title"); return; }
    if (shot === "how") { showScreen("how"); return; }
    if (shot === "about") { fillAbout(); showScreen("about"); return; }
    if (shot === "setup") { showScreen("setup"); return; }
    startGame(2, { silent: true });
    /* skip opening modal for board/chest/etc */
    $("modal-event").hidden = true;
    $("btn-roll").disabled = false;
    if (shot === "board") {
      state.players[0].space = 3;
      state.players[1].space = 1;
      state.found = ["orange-peel"];
      renderTokens();
      focusSpace(3, false);
      setStatus("Player 1 is at Tenerife. Player 2 is at Plymouth.");
      showScreen("play");
      return;
    }
    if (shot === "event") {
      showScreen("play");
      openEvent(Number(params.get("space") || 3));
      return;
    }
    if (shot === "storm") {
      showScreen("play");
      state.players[0].space = 2;
      state.players[0].stormLocked = true;
      renderTokens();
      focusSpace(2, false);
      openStorm();
      return;
    }
    if (shot === "chest") {
      state.found = ["star-knot", "stitch", "orange-peel", "pebble"];
      showScreen("play");
      openChest();
      return;
    }
    if (shot === "win") {
      state.found = ["star-knot", "stitch", "orange-peel", "pebble", "button", "gum-leaf", "letters"];
      win(state.players[0]);
      return;
    }
  }

  applyShot();
})();
