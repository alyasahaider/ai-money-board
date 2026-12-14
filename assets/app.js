/* AI Money Board: plain JavaScript, no build step. */
var CONFIG = {
  // GitHub repo that receives submissions and sponsor requests (as issues).
  repo: "alyasahaider/ai-money-board",
  // Paid sponsors. Leave a slot as null to show "Open: book this spot".
  // Example: { name: "Acme AI", line: "$50K agent bounty", url: "https://example.com" }
  sponsors: [null, null, null, null, null, null, null, null]
};

var CATS = [
  ["hackathon", "Hackathons"],
  ["bounty", "Bounties & challenges"],
  ["grant", "Grants"],
  ["fellowship", "Fellowships & accelerators"],
  ["creator", "Creator & ambassador"],
  ["research", "Paid research & betas"],
  ["competition", "Competitions & awards"]
];
var CAT_LABEL = {};
CATS.forEach(function (c) { CAT_LABEL[c[0]] = c[1]; });

var state = { view: "all", cat: "", who: "", format: "", sort: "deadline", q: "", cashOnly: false };
var ALL = [];
var DAY = 86400000;

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function startOfToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function parseDay(s) { if (!s) return null; var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function daysLeft(o) {
  if (!o.deadline) return null;
  return Math.round((parseDay(o.deadline) - startOfToday()) / DAY);
}
function isOpen(o) {
  if (o.status === "expired" || o.hidden) return false;
  var d = daysLeft(o);
  return d === null || d >= 0;
}
function isNew(o) {
  // "New" = the organiser's own opening date is in the last 7 days. If we do not know it, we do not flag it.
  if (!o.opened) return false;
  var d = parseDay(o.opened), today = startOfToday();
  var age = (today - d) / DAY;
  return age >= 0 && age <= 7;
}
function closingThisWeek(o) { var d = daysLeft(o); return d !== null && d >= 0 && d <= 7; }
function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
function fmtDate(s) {
  return parseDay(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function matches(o) {
  if (!isOpen(o)) return false;
  if (state.view === "week" && !closingThisWeek(o)) return false;
  if (state.view === "new" && !isNew(o)) return false;
  if (state.cat && o.category !== state.cat) return false;
  if (state.who && (o.who || []).indexOf(state.who) < 0) return false;
  if (state.format && o.format !== state.format) return false;
  if (state.cashOnly && !o.cash_usd) return false;
  if (state.q) {
    var hay = [o.title, o.organiser, o.payout, o.eligibility, o.city, o.source, CAT_LABEL[o.category]]
      .concat(o.tags || [], o.who || []).join(" ").toLowerCase();
    var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
  }
  return true;
}

function sorter(a, b) {
  if (state.sort === "cash") return (b.cash_usd || 0) - (a.cash_usd || 0) || byDeadline(a, b);
  if (state.sort === "new") return String(b.opened || b.added).localeCompare(String(a.opened || a.added)) || byDeadline(a, b);
  return byDeadline(a, b);
}
function byDeadline(a, b) {
  var da = a.deadline || "9999-12-31", db = b.deadline || "9999-12-31";
  return da.localeCompare(db) || a.title.localeCompare(b.title);
}

function dueHtml(o) {
  var d = daysLeft(o);
  if (d === null) return '<div class="due"><b>Rolling</b>' + esc(o.deadline_note || "no deadline") + "</div>";
  var cls = d === 0 ? "due today" : d <= 7 ? "due soon" : "due";
  var big = d === 0 ? "Closes today" : d === 1 ? "1 day left" : d + " days left";
  return '<div class="' + cls + '" title="' + esc(o.deadline_note || "") + '"><b>' + big + "</b>" + fmtDate(o.deadline) + "</div>";
}

function card(o) {
  var who = (o.who || []).map(function (w) { return '<span class="tag">' + esc(w) + "</span>"; }).join("");
  var place = o.format === "online" ? "Online" : (o.format === "hybrid" ? "Hybrid" : "In person") + (o.city ? ": " + o.city : "");
  var topics = (o.tags || []).map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("");
  var linkWarn = o.link_ok === false ? ' · <span title="Last automatic link check failed">link check failed ' + esc(o.link_checked || "") + "</span>" : "";
  return '<article class="card">' +
    '<div class="row1"><div><h3 class="title"><a href="' + esc(o.url) + '" target="_blank" rel="noopener">' + esc(o.title) + "</a></h3>" +
    '<div class="org">' + esc(o.organiser) + "</div></div>" + dueHtml(o) + "</div>" +
    '<div class="pay' + (o.cash_usd ? "" : " nocash") + '">' + esc(o.payout) + "</div>" +
    '<p class="elig">' + esc(o.eligibility) + (o.deadline_note && o.deadline ? " Deadline: " + esc(o.deadline_note) + "." : "") + "</p>" +
    '<div class="tags">' + (isNew(o) ? '<span class="tag newb">New</span>' : "") +
    '<span class="tag cat">' + esc(CAT_LABEL[o.category] || o.category) + "</span>" +
    '<span class="tag free">' + esc(o.fee || "Free to enter") + "</span>" +
    '<span class="tag">' + esc(place) + "</span>" + who + topics + "</div>" +
    '<div class="meta"><span>Checked on official page ' + esc(o.verified) + " · via " + esc(o.source) + linkWarn + "</span>" +
    '<a class="apply" href="' + esc(o.url) + '" target="_blank" rel="noopener">Official page &rarr;</a></div>' +
    "</article>";
}

function renderCats() {
  var open = ALL.filter(isOpen);
  var html = '<button class="chip' + (state.cat ? "" : " active") + '" data-cat="">All<span class="n">' + open.length + "</span></button>";
  CATS.forEach(function (c) {
    var n = open.filter(function (o) { return o.category === c[0]; }).length;
    if (!n) return;
    html += '<button class="chip' + (state.cat === c[0] ? " active" : "") + '" data-cat="' + c[0] + '">' + esc(c[1]) + '<span class="n">' + n + "</span></button>";
  });
  $("cats").innerHTML = html;
}

function render() {
  var rows = ALL.filter(matches).sort(sorter);
  $("list").innerHTML = rows.length ? rows.map(card).join("") :
    '<div class="empty">Nothing matches these filters. <button class="linkbtn" onclick="resetFilters()">Clear filters</button></div>';
  var label = { all: "open", week: "closing in the next 7 days", "new": "new this week" }[state.view];
  $("resultCount").textContent = rows.length + " " + label + (state.cat ? " in " + CAT_LABEL[state.cat] : "");
  var filtered = state.cat || state.who || state.format || state.q || state.cashOnly || state.view !== "all";
  $("reset").hidden = !filtered;
  renderCats();
}

function renderHeader(updated) {
  var open = ALL.filter(isOpen);
  var total = open.reduce(function (s, o) { return s + (o.cash_usd || 0); }, 0);
  $("total").textContent = money(total);
  $("countOpen").textContent = open.length;
  $("countWeek").textContent = open.filter(closingThisWeek).length;
  $("updated").textContent = updated ? fmtDate(updated) : "";
}

function renderSlots() {
  $("slots").innerHTML = CONFIG.sponsors.map(function (s) {
    if (!s) return '<a class="slot" href="#advertise"><b>Open: book this spot</b>Reach AI builders</a>';
    return '<a class="slot" href="' + esc(s.url) + '" target="_blank" rel="noopener sponsored"><b>' + esc(s.name) + "</b>" + esc(s.line) + "</a>";
  }).join("");
}

function resetFilters() {
  state = { view: "all", cat: "", who: "", format: "", sort: state.sort, q: "", cashOnly: false };
  $("search").value = ""; $("who").value = ""; $("format").value = ""; $("cashOnly").checked = false;
  document.querySelectorAll(".view").forEach(function (b) { b.classList.toggle("active", b.dataset.view === "all"); });
  render();
}

function downloadCsv() {
  var cols = ["title", "organiser", "category", "payout", "cash_usd", "deadline", "deadline_note", "format", "city", "who", "tags", "eligibility", "fee", "url", "verified"];
  var lines = [cols.join(",")];
  ALL.filter(isOpen).sort(byDeadline).forEach(function (o) {
    lines.push(cols.map(function (c) {
      var v = o[c]; if (Array.isArray(v)) v = v.join("; ");
      v = v == null ? "" : String(v);
      return '"' + v.replace(/"/g, '""') + '"';
    }).join(","));
  });
  var blob = new Blob([lines.join("\n")], { type: "text/csv" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "ai-money-board.csv";
  document.body.appendChild(a); a.click(); a.remove();
}

function bind() {
  document.querySelectorAll(".view").forEach(function (b) {
    b.addEventListener("click", function () {
      state.view = b.dataset.view;
      document.querySelectorAll(".view").forEach(function (x) { x.classList.toggle("active", x === b); });
      render();
    });
  });
  $("cats").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.cat = b.dataset.cat; render();
  });
  $("search").addEventListener("input", function (e) { state.q = e.target.value.trim(); render(); });
  $("who").addEventListener("change", function (e) { state.who = e.target.value; render(); });
  $("format").addEventListener("change", function (e) { state.format = e.target.value; render(); });
  $("sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  $("cashOnly").addEventListener("change", function (e) { state.cashOnly = e.target.checked; render(); });
  $("reset").addEventListener("click", resetFilters);
  $("csv").addEventListener("click", downloadCsv);
  var issue = "https://github.com/" + CONFIG.repo + "/issues/new?template=submit-opportunity.yml";
  $("submitBtn").href = issue;
  $("adMail").href = "https://github.com/" + CONFIG.repo + "/issues/new?title=" + encodeURIComponent("[Sponsor] Book a sponsor spot");
  $("adMail").target = "_blank";
  $("adMail").rel = "noopener";
}

fetch("data/opportunities.json", { cache: "no-cache" })
  .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(function (data) {
    ALL = data.opportunities || [];
    bind(); renderSlots(); renderHeader(data.updated); render();
  })
  .catch(function (err) {
    $("list").innerHTML = '<div class="empty">Could not load data/opportunities.json (' + esc(err.message) +
      "). If you opened this file directly, run a local server instead: <code>python3 -m http.server</code></div>";
  });
