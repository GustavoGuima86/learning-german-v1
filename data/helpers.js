window.HOURS = [];
window.TRACKS = { W: "Writing", S: "Speaking", L: "Reading", T: "Test tips & mocks" };
window.H = {
  mc: function (id, q, options, answer, why) { return { id: id, type: "mc", q: q, options: options, answer: answer, why: why || "" }; },
  fill: function (id, q, answer, why) { return { id: id, type: "fill", q: q, answer: [].concat(answer), why: why || "" }; },
  add: function (h) {
    h.trackName = window.TRACKS[h.track];
    h.drills = (h.drills || []).map(function (d) { d.src = "Hour " + h.id; d.tag = h.track; return d; });
    h.tasks = h.tasks || [];
    window.HOURS.push(h);
    window.HOURS.sort(function (a, b) { return a.id - b.id; });
  }
};
