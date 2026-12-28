/* Tractor Code: make-your-own-program puzzles that never run out.
   Commands: F forward, L turn left, R turn right, {op:'rep',n,body}, {op:'home',body}, {op:'if',body,other}. */
(function (root) {
  'use strict';
  var WF = root.WF, SIZE = 7;
  var DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

  /* A repeatable random number source, so each level is the same every time it is opened. */
  function seeded(n) { var s = (n * 9301 + 49297) % 233280; return function (k) { s = (s * 9301 + 49297) % 233280; return Math.floor(s / 233280 * k); }; }
  var key = function (x, y) { return x + ',' + y; };

  function trace(cmds, start, dir) {
    var x = start[0], y = start[1], d = dir, cells = [key(x, y)], ok = true;
    cmds.forEach(function (c) {
      if (c === 'L') d = (d + 3) % 4; else if (c === 'R') d = (d + 1) % 4;
      else { x += DX[d]; y += DY[d]; if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || cells.indexOf(key(x, y)) > -1) ok = false; cells.push(key(x, y)); }
    });
    return { ok: ok, cells: cells, end: [x, y] };
  }
  function flat(prog) {
    var out = [];
    prog.forEach(function (c) { if (typeof c === 'string') out.push(c); else if (c.op === 'rep') for (var i = 0; i < c.n; i++) out = out.concat(flat(c.body)); });
    return out;
  }

  function kindFor(n) {
    if (n <= 6) return 'steps';
    if (n <= 12) return 'loop';
    if (n <= 15) return 'debug';
    if (n <= 20) return 'smart';
    return ['loop', 'debug', 'smart', 'steps'][n % 4];
  }

  function level(n) {
    var kind = kindFor(n), r = seeded(n + 7), tries = 0;
    while (tries++ < 500) {
      var start, dir, sol, cmds, i;
      if (kind === 'loop') {
        var units = [['F', 'R', 'F', 'L'], ['F', 'F', 'R', 'F', 'L'], ['F', 'L', 'F', 'R'], ['F', 'F', 'L', 'F', 'R'], ['F', 'F', 'R'], ['F', 'F', 'F', 'R']];
        var u = units[r(units.length)], times = 2 + r(3);
        sol = [{ op: 'rep', n: times, body: u }]; cmds = flat(sol);
      } else if (kind === 'smart') {
        /* a winding lane that only ever turns right: solved by "until home: if rock ahead turn right, otherwise go" */
        var lens = [2 + r(3), 2 + r(3), 2 + r(2)]; if (n > 17) lens.push(1 + r(2));
        cmds = []; lens.forEach(function (len, j) { if (j) cmds.push('R'); for (var k = 0; k < len; k++) cmds.push('F'); });
        sol = [{ op: 'home', body: [{ op: 'if', body: ['R'], other: ['F'] }] }];
      } else {
        var moves = Math.min(3 + Math.floor((n - 1) % 20 / 1.5), 9); cmds = [];
        for (i = 0; i < moves; i++) { if (i && r(3) === 0 && cmds[cmds.length - 1] === 'F') cmds.push(r(2) ? 'L' : 'R'); cmds.push('F'); }
        sol = cmds.slice();
      }
      start = [r(SIZE), r(SIZE)]; dir = r(4);
      var t = trace(cmds, start, dir); if (!t.ok) continue;
      var rocks = [], end = t.end;
      for (var y = 0; y < SIZE; y++) for (var x = 0; x < SIZE; x++) {
        if (t.cells.indexOf(key(x, y)) > -1) continue;
        if (kind === 'loop' || kind === 'smart' || r(4) === 0) rocks.push(key(x, y));
      }
      if (kind === 'smart') {
        /* every corner and the end of each straight must be walled, so the rule turns in the right place */
        var check = { start: start, dir: dir, goal: end, rocks: rocks };
        if (!run(check, sol).won) continue;
      }
      var lv = { n: n, kind: kind, start: start, dir: dir, goal: end, rocks: rocks, solution: sol, preset: [], limit: 0 };
      if (kind === 'loop') lv.limit = sol[0].body.length + 1;
      if (kind === 'debug') {
        var bug = sol.slice(), at = r(bug.length), was = bug[at];
        bug[at] = was === 'F' ? (r(2) ? 'L' : 'R') : was === 'L' ? 'R' : 'L';
        if (run({ start: start, dir: dir, goal: end, rocks: rocks }, bug).won) continue;
        lv.preset = bug;
      }
      return lv;
    }
    return { n: n, kind: 'steps', start: [0, 3], dir: 1, goal: [3, 3], rocks: [], solution: ['F', 'F', 'F'], preset: [], limit: 0 };
  }

  /* Runs a program. Returns every position for animation, and whether the tractor got home. */
  function run(lv, prog) {
    var x = lv.start[0], y = lv.start[1], d = lv.dir, frames = [[x, y, d]], crashed = false, won = false, steps = 0;
    var blocked = function () { var a = x + DX[d], b = y + DY[d]; return a < 0 || b < 0 || a >= SIZE || b >= SIZE || lv.rocks.indexOf(key(a, b)) > -1; };
    var home = function () { return x === lv.goal[0] && y === lv.goal[1]; };
    function doList(list) {
      for (var i = 0; i < list.length; i++) {
        if (crashed || won || ++steps > 200) return;
        var c = list[i];
        if (c === 'F') { if (blocked()) { crashed = true; return; } x += DX[d]; y += DY[d]; frames.push([x, y, d]); }
        else if (c === 'L' || c === 'R') { d = (d + (c === 'R' ? 1 : 3)) % 4; frames.push([x, y, d]); }
        else if (c.op === 'rep') { for (var k = 0; k < c.n; k++) doList(c.body); }
        else if (c.op === 'if') doList(blocked() ? c.body : c.other);
        else if (c.op === 'home') { while (!home() && !crashed && steps < 200 && c.body.length) { steps++; doList(c.body); } }
        if (c.op === 'home' || i === list.length - 1) { /* checked below */ }
      }
    }
    doList(prog);
    won = !crashed && home();
    return { frames: frames, won: won, crashed: crashed };
  }
  WF.code = { SIZE: SIZE, level: level, run: run, kindFor: kindFor };
})(typeof window !== 'undefined' ? window : globalThis);
