/* Builds the pinned site bar. To add a page to the menu, add one line to MENU.
   Each page has <nav id="sitenav"> as the first thing in <body>, followed by this script. */
(function () {
  var MENU = [
    ["Start here", "", [
      ["home/", "Home page"],
      ["journeys/", "Watch the journeys to Perth"],
      ["ralph-tree/", "Ralph Finkelstein's family tree"],
      ["eve-tree/", "Eve Lederer's family tree"],
      ["timelines/", "Family line timelines"],
      ["places-map/", "Map of family places"]
    ]],
    ["The Finkelstein road", "f", [
      ["podolia-to-perth/", "From Podolia to Perth"],
      ["baruch-podolia/", "Benjamin Baruch's Podolia"],
      ["barabash/", "The Barabash family of Voynova"],
      ["kastina/", "The Kastina years"],
      ["goldfields/", "On the goldfields"],
      ["farming-years/", "Farming at Shackleton and Kwolyin"],
      ["shackleton-album/", "Shackleton and Kwolyin photo album"]
    ]],
    ["The Lederer road", "l", [
      ["eve-life-story/", "Eve's life story"],
      ["freund-line/", "The Freund line"],
      ["paula/", "Paula Lederer's poems and plays"],
      ["paula/book/", "Paula's illustrated poetry book"],
      ["memorial/", "Our family remembered"],
      ["varnsdorf/", "Our family in Varnsdorf"],
      ["spitzkopf/", "The Spitzkopfs of Varnsdorf"]
    ]],
    ["Both families", "", [
      ["clippings/", "Newspaper clippings"],
      ["karrakatta/", "The family at Karrakatta"]
    ]],
    ["Research notes", "", [
      ["ananiev-findings/", "Ananiev to Kastina to Perth"],
      ["research-guide/", "Finkelstein research guide"]
    ]]
  ];

  var nav = document.getElementById("sitenav");
  var root = new URL(".", document.currentScript.src).href;
  var here = location.href.split(/[?#]/)[0].replace(/index\.html$/, "");

  function link(path, text, cls) {
    var a = document.createElement("a");
    a.href = root + path;
    a.textContent = text;
    if (cls) a.className = cls;
    if (a.href === here) a.setAttribute("aria-current", "page");
    return a;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var bar = el("div", "sn-bar");
  bar.append(
    link("home/", "Home"),
    link("ralph-tree/", "Ralph's tree", "sn-f"),
    link("eve-tree/", "Eve's tree", "sn-l")
  );

  var menu = el("details");
  var summary = el("summary");
  var icon = el("span", "sn-ic");
  icon.setAttribute("aria-hidden", "true");
  summary.append(icon, "Menu");
  var panel = el("div", "sn-panel");
  var cols = el("div", "sn-cols");
  MENU.forEach(function (g) {
    var grp = el("div", "sn-grp " + g[1]);
    grp.append(el("p", "sn-h", g[0]));
    g[2].forEach(function (p) { grp.append(link(p[0], p[1])); });
    cols.append(grp);
  });
  panel.append(cols);
  menu.append(summary, panel);
  bar.append(menu);
  nav.replaceChildren(bar);

  document.addEventListener("click", function (e) {
    if (menu.open && !cols.contains(e.target) && !summary.contains(e.target)) menu.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) { menu.open = false; summary.focus(); }
  });
  // Coming back with the Back button should not show the menu still open.
  addEventListener("pagehide", function () { menu.open = false; });
})();
