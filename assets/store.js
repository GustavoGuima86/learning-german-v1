(function (root) {
  var KEY = "learn_german_v1";
  var DAY = 86400000;
  var INTERVALS = [1, 3, 7, 14, 30];
  var MASTER_BOX = 5;

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || "{}");
      d.hours = d.hours || {};
      d.mistakes = d.mistakes || {};
      d.mocks = d.mocks || [];
      d.meta = d.meta || {};
      return d;
    } catch (e) { return { hours: {}, mistakes: {}, mocks: [], meta: {} }; }
  }
  var data = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage full / blocked */ }
  }
  function hour(id) {
    if (!data.hours[id]) data.hours[id] = { done: false, drills: {}, tasks: {}, ts: 0 };
    return data.hours[id];
  }
  function touch(h) { h.ts = Date.now(); save(); }

  function recordDrill(hid, drill, ok, ans) {
    var h = hour(hid);
    h.drills[drill.id] = { ok: ok, ans: ans, ts: Date.now() };
    touch(h);
    if (!ok) addMistake(drill, "hour " + hid);
  }
  function clearDrill(hid, did) { var h = hour(hid); delete h.drills[did]; touch(h); }

  function saveTask(hid, tid, patch) {
    var h = hour(hid);
    var t = h.tasks[tid] || (h.tasks[tid] = {});
    Object.keys(patch).forEach(function (k) { t[k] = patch[k]; });
    t.ts = Date.now();
    touch(h);
  }
  function setDone(hid, v) { var h = hour(hid); h.done = !!v; h.doneTs = Date.now(); touch(h); }

  function addMistake(item, src) {
    var m = data.mistakes[item.id];
    if (m && !m.mastered) { m.wrong = (m.wrong || 0) + 1; m.box = 0; m.due = Date.now(); save(); return; }
    var copy = JSON.parse(JSON.stringify(item));
    copy.src = src || item.src || "";
    copy.box = 0; copy.due = Date.now(); copy.wrong = 1; copy.added = Date.now(); copy.mastered = false;
    data.mistakes[item.id] = copy;
    save();
  }
  function addCard(front, back, src) {
    var id = "card-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
    data.mistakes[id] = { id: id, type: "card", q: front, answer: back, src: src || "coach", box: 0, due: Date.now(), wrong: 1, added: Date.now(), mastered: false, tag: "coach" };
    save();
    return id;
  }
  function reviewResult(id, ok) {
    var m = data.mistakes[id];
    if (!m) return;
    if (ok) {
      m.box += 1;
      if (m.box >= MASTER_BOX) { m.mastered = true; m.due = Infinity; }
      else m.due = Date.now() + INTERVALS[m.box - 1 < 0 ? 0 : m.box - 1] * DAY;
    } else {
      m.box = 0; m.wrong = (m.wrong || 0) + 1; m.due = Date.now() + DAY;
    }
    m.lastReview = Date.now();
    save();
  }
  function dueList() {
    var now = Date.now();
    return Object.keys(data.mistakes).map(function (k) { return data.mistakes[k]; })
      .filter(function (m) { return !m.mastered && m.due <= now; })
      .sort(function (a, b) { return a.due - b.due; });
  }
  function activeList() { return Object.keys(data.mistakes).map(function (k) { return data.mistakes[k]; }).filter(function (m) { return !m.mastered; }); }
  function removeMistake(id) { delete data.mistakes[id]; save(); }

  function addMock(m) { m.ts = Date.now(); data.mocks.push(m); save(); }

  function merge(incoming) {
    if (!incoming || typeof incoming !== "object") throw new Error("Not a backup file.");
    var n = 0;
    Object.keys(incoming.hours || {}).forEach(function (k) {
      var a = data.hours[k], b = incoming.hours[k];
      if (!a || (b.ts || 0) > (a.ts || 0)) { data.hours[k] = b; n++; }
    });
    Object.keys(incoming.mistakes || {}).forEach(function (k) {
      var a = data.mistakes[k], b = incoming.mistakes[k];
      if (!a || (b.lastReview || b.added || 0) > (a.lastReview || a.added || 0)) { data.mistakes[k] = b; n++; }
    });
    var seen = {};
    data.mocks.forEach(function (m) { seen[m.ts] = 1; });
    (incoming.mocks || []).forEach(function (m) { if (!seen[m.ts]) { data.mocks.push(m); n++; } });
    save();
    return n;
  }
  function reset() { data = { hours: {}, mistakes: {}, mocks: [], meta: {} }; save(); }

  root.Store = {
    get data() { return data; },
    save: save, hour: hour, recordDrill: recordDrill, clearDrill: clearDrill, saveTask: saveTask, setDone: setDone,
    addMistake: addMistake, addCard: addCard, reviewResult: reviewResult, dueList: dueList, activeList: activeList,
    removeMistake: removeMistake, addMock: addMock, merge: merge, reset: reset, KEY: KEY
  };
})(window);
