// The small case on the front page. Traits are the same as in the game.
(function () {
  var crew = {
    josh:    { name: "Josh",    hand: "left",  shoes: "big",   drink: "coffee", gloves: false },
    catelyn: { name: "Catelyn", hand: "left",  shoes: "small", drink: "tea",    gloves: true },
    mark:    { name: "Mark",    hand: "right", shoes: "big",   drink: "tea",    gloves: true },
    jimmy:   { name: "Jimmy",   hand: "right", shoes: "big",   drink: "coffee", gloves: false },
    susan:   { name: "Susan",   hand: "right", shoes: "small", drink: "tea",    gloves: true },
    beth:    { name: "Beth",    hand: "right", shoes: "small", drink: "coffee", gloves: false }
  };
  var ids = Object.keys(crew), root = document.querySelector(".alarm");
  var title = document.getElementById("case-title"), list = document.getElementById("clues");
  var say = document.getElementById("say"), again = document.getElementById("again");
  var buttons = document.querySelectorAll(".sus"), culprit, clues, solved;

  var text = {
    hand: function (v) { return ["Panel", "It was opened with the " + v + " hand."]; },
    shoes: function (v) { return ["Floor", "There is a " + v + " shoe print."]; },
    drink: function (v) { return ["Table", "A " + v + " cup, still warm."]; },
    gloves: function (v) { return ["Fingerprints", v ? "None. Only fibers from gloves." : "Clear prints of bare fingers."]; }
  };
  var why = {
    hand: function (p) { return p.name + " is " + p.hand + "-handed."; },
    shoes: function (p) { return p.name + " wears " + p.shoes + " shoes."; },
    drink: function (p) { return p.name + " drinks " + p.drink + "."; },
    gloves: function (p) { return p.name + (p.gloves ? " always works in gloves." : " never works in gloves."); }
  };

  function start() {
    var old = culprit;
    do { culprit = ids[Math.floor(Math.random() * ids.length)]; } while (culprit === old);
    // three clues that point to exactly one person
    var sets = [["hand", "shoes", "drink"], ["hand", "shoes", "gloves"]];
    clues = sets[Math.floor(Math.random() * sets.length)];
    solved = false;
    root.classList.remove("solved");
    title.textContent = "Alarm: life support system";
    list.innerHTML = "";
    clues.forEach(function (c) {
      var t = text[c](crew[culprit][c]), li = document.createElement("li"), b = document.createElement("b"), s = document.createElement("span");
      b.textContent = t[0]; s.textContent = t[1]; li.append(b, s); list.append(li);
    });
    say.textContent = "Someone broke it on purpose. Pick a suspect below.";
    again.hidden = true;
    buttons.forEach(function (b) { b.classList.remove("no", "yes"); b.disabled = false;
      b.querySelectorAll(".miss").forEach(function (m) { m.classList.remove("miss"); }); });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      if (solved) return;
      var id = b.dataset.id, p = crew[id];
      if (id === culprit) {
        solved = true;
        b.classList.add("yes");
        root.classList.add("solved");
        title.textContent = "Case closed: " + p.name;
        say.textContent = "All three clues fit " + p.name + ". In the game they also talk back, and whoever did it will lie to you.";
        again.hidden = false;
        buttons.forEach(function (x) { x.disabled = x !== b; });
        var box = document.querySelector(".case");
        if (box.getBoundingClientRect().top < 0) box.scrollIntoView();
      } else {
        var c = clues.find(function (k) { return p[k] !== crew[culprit][k]; });
        b.classList.add("no");
        b.disabled = true;
        // mark the trait that does not fit (order on the plate: hand, shoes, drink, gloves)
        b.querySelectorAll(".plate span")[["hand", "shoes", "drink", "gloves"].indexOf(c)].classList.add("miss");
        say.textContent = "You accused the wrong person. " + why[c](p);
      }
    });
  });
  again.addEventListener("click", function () { start(); buttons[0].focus({ preventScroll: true }); });
  start();
})();
