/* The farm: things to buy with seeds, drawn in SVG, plus eco missions. The other worlds are in js/themes.js. */
(function (root) {
  'use strict';
  var WF = root.WF;
  var g = function (x, y, body, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + body + '</g>'; };
  var eye = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="1.6" fill="#222"/>'; };
  var flower = function (c) { return function () { var s = ''; [[0, 0], [16, 6], [32, -2], [46, 8]].forEach(function (p) { s += g(p[0], p[1], '<path d="M0 0v14" stroke="#2f6b3a" stroke-width="2"/><circle r="6" fill="' + c + '"/><circle r="2.4" fill="#6b4a2f"/>'); }); return s; }; };
  var hen = '<ellipse cx="0" cy="0" rx="13" ry="10" fill="#fff" stroke="#6b4a2f"/><circle cx="11" cy="-9" r="6" fill="#fff" stroke="#6b4a2f"/><path d="M16 -9l7 2-7 3z" fill="#e8952c"/><path d="M9 -15q2 -5 5 0" fill="#c63b3b"/>' + eye(12, -10) + '<path d="M-4 10v6M5 10v6" stroke="#e8952c" stroke-width="2"/>';
  var sheep = '<g fill="#fff" stroke="#8a7a66"><circle cx="-10" cy="0" r="10"/><circle cx="2" cy="-5" r="11"/><circle cx="12" cy="1" r="10"/><circle cx="1" cy="4" r="11"/></g><ellipse cx="21" cy="-4" rx="7" ry="9" fill="#4a4038"/><circle cx="23" cy="-6" r="1.5" fill="#fff"/><path d="M-8 13v9M10 13v9" stroke="#4a4038" stroke-width="3"/>';
  var tree = function (fruit) { return '<path d="M-5 0h10v34h-10z" fill="#6b4a2f"/><circle cy="-10" r="24" fill="#3f8a4a"/><circle cx="-16" cy="4" r="14" fill="#3f8a4a"/><circle cx="16" cy="4" r="14" fill="#4d9b57"/>' + (fruit ? '<g fill="' + fruit + '"><circle cx="-10" cy="-14" r="4"/><circle cx="12" cy="-6" r="4"/><circle cx="-2" cy="4" r="4"/><circle cx="6" cy="-24" r="4"/></g>' : ''); };

  WF.items = [
    { id: 'clover', name: 'Clover patch', cost: 20, draw: function () { return g(30, 196, flower('#fff')()); } },
    { id: 'hen', name: 'Marmalade the hen', cost: 30, draw: function () { return g(150, 196, hen); } },
    { id: 'sunflowers', name: 'Sunflowers', cost: 40, draw: function () { return g(282, 212, flower('#f2b632')()); } },
    { id: 'apple', name: 'Apple tree', cost: 60, draw: function () { return g(48, 122, tree('#c63b3b')); } },
    { id: 'pond', name: 'Duck pond', cost: 70, draw: function () { return '<ellipse cx="226" cy="204" rx="48" ry="17" fill="#6fb6d9" stroke="#3a78a8" stroke-width="2"/>'; } },
    { id: 'duck', name: 'A duck', cost: 50, draw: function () { return g(226, 198, '<ellipse rx="11" ry="7" fill="#f2b632"/><circle cx="9" cy="-7" r="5" fill="#f2b632"/><path d="M13 -7l7 1-6 3z" fill="#d9641e"/>' + eye(10, -8)); } },
    { id: 'poppies', name: 'Poppy meadow', cost: 60, draw: function () { return g(90, 212, flower('#d9453b')()); } },
    { id: 'hive', name: 'Beehive and bees', cost: 90, draw: function () { return g(96, 158, '<path d="M-14 16h28l-3-10h-22zM-11 6h22l-4-10h-14zM-7 -4h14l-7-8z" fill="#d9a441" stroke="#6b4a2f"/><circle cy="11" r="3" fill="#3b2a1a"/>' + [[24, -14], [30, 6], [-24, -8]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="3.5" fill="#f2b632" stroke="#222"/><ellipse cx="' + p[0] + '" cy="' + (p[1] - 4) + '" rx="3" ry="2" fill="#fff"/>'; }).join('')); } },
    { id: 'sheep', name: 'A woolly sheep', cost: 100, draw: function () { return g(210, 164, sheep); } },
    { id: 'turbine', name: 'Wind turbine', cost: 120, draw: function () { return g(318, 92, '<path d="M-3 0h6l3 68h-12z" fill="#e8e8e8" stroke="#777"/><g class="spin" fill="#fff" stroke="#777"><path d="M0 0q-6 -20 0 -38q6 18 0 38z"/><path d="M0 0q20 4 33 19q-21 -1 -33 -19z"/><path d="M0 0q-13 15 -33 19q12 -16 33 -19z"/></g><circle r="4" fill="#777"/>'); } },
    { id: 'barn', name: 'Red barn', cost: 130, draw: function () { return g(236, 116, '<path d="M0 16l26-18 26 18v32H0z" fill="#b8433a" stroke="#6b2a22"/><path d="M18 48V26h16v22M18 26l16 22M34 26L18 48" fill="none" stroke="#fff" stroke-width="2"/>'); } },
    { id: 'solar', name: 'Solar panels', cost: 110, draw: function () { return g(238, 119, '<path d="M4 14l20-14 4 6-20 14z" fill="#2c4f7c" stroke="#cfe3f7"/>'); } },
    { id: 'hazel', name: 'Young hedge', cost: 80, draw: function () { var s = ''; for (var i = 0; i < 8; i++) s += '<circle cx="' + (110 + i * 13) + '" cy="125" r="8" fill="' + (i % 2 ? '#3f8a4a' : '#356f3f') + '"/>'; return s; } },
    { id: 'rainbow', name: 'Rainbow', cost: 150, back: true, draw: function () { return ['#d9453b', '#e8952c', '#f2cf3a', '#4d9b57', '#3a78a8', '#7b5ea7'].map(function (c, i) { var r = 110 - i * 6; return '<path d="M' + (170 - r) + ' 140a' + r + ' ' + r + ' 0 0 1 ' + r * 2 + ' 0" fill="none" stroke="' + c + '" stroke-width="6" opacity=".75"/>'; }).join(''); } },
    { id: 'owl', name: 'Barn owl', cost: 180, draw: function () { return g(52, 104, '<ellipse rx="9" ry="12" fill="#f3e6cf" stroke="#8a6a44"/><circle cy="-4" r="7" fill="#fff" stroke="#8a6a44"/>' + eye(-3, -5) + eye(3, -5) + '<path d="M-1.5 -2h3l-1.5 3z" fill="#d9641e"/>'); } },
    { id: 'olive', name: 'Olive tree', cost: 90, draw: function () { return g(104, 118, '<path d="M-3 0q-4 16 0 28h7q4 -12 0 -28z" fill="#8a7050"/><g fill="#8a9e6a"><ellipse cy="-8" rx="20" ry="15"/><ellipse cx="-13" cy="1" rx="11" ry="9"/><ellipse cx="14" cy="0" rx="12" ry="9"/></g><g fill="#4a5a2a"><circle cx="-7" cy="-9" r="2.5"/><circle cx="9" cy="-3" r="2.5"/><circle cx="3" cy="-15" r="2.5"/></g>'); } },
    { id: 'fig', name: 'Fig tree', cost: 140, draw: function () { return g(24, 164, tree('#6d3f7a'), 0.72); } },
    { id: 'vine', name: 'Grapevine', cost: 75, draw: function () { var s = '<path d="M268 176h60M274 176v20M322 176v20" stroke="#6b4a2f" stroke-width="3" fill="none"/>'; [282, 300, 316].forEach(function (x) { s += '<circle cx="' + x + '" cy="176" r="7" fill="#4d9b57"/><g fill="#6d3f7a"><circle cx="' + (x - 3) + '" cy="185" r="3"/><circle cx="' + (x + 3) + '" cy="185" r="3"/><circle cx="' + x + '" cy="190" r="3"/></g>'; }); return s; } },
    { id: 'gate', name: 'The humming gate', cost: 250, draw: function () { return g(118, 190, '<g stroke="#2f6b3a" stroke-width="4" fill="none"><path d="M-18 24V-6M18 24V-6M-18 2h36M-18 14h36M-18 14l36-12"/></g><circle cx="0" cy="-9" r="3" fill="#f2b632"/>'); } }
  ];

  /* The same things as the chosen world names and draws them. Ids and costs never change, so nothing earned is ever lost.
     Where a world leaves a thing out, the farm's own name and drawing are used. */
  WF.itemsFor = function (id) {
    var own = WF.theme(id).items;
    return WF.items.map(function (i) {
      var o = own[i.id];
      return o ? { id: i.id, name: o[0], cost: i.cost, back: i.back, draw: function () { return typeof o[1] === 'function' ? o[1]() : o[1]; } } : i;
    });
  };

  /* The picture at the top of the home page. "still" makes a small, silent preview for the world picker. */
  WF.scene = function (owned, id, still) {
    var t = WF.theme(id), things = WF.itemsFor(id);
    var some = function (back) { return things.filter(function (i) { return !!i.back === back && owned.indexOf(i.id) > -1; }).map(function (i) { return i.draw(); }).join(''); };
    return '<svg class="scene' + (still ? ' still' : '') + '" viewBox="0 0 340 230" ' + (still ? 'aria-hidden="true"' : 'role="img" aria-label="Your ' + t.place + ' with ' + owned.length + ' of ' + WF.items.length + ' things"') + '>' +
      t.skyPattern + some(true) + t.land + some(false) + '</svg>';
  };

  WF.missionList = [
    'Count the birds you can see in five minutes', 'Find where rainwater goes near your home', 'Switch off lights in empty rooms for a day', 'Make a bird feeder with a grown-up',
    'Plan a lunch with no single-use packaging', 'Draw a map of the green places on your way to school', 'Start a windowsill herb or cress pot', 'Sort one day of household rubbish',
    'Ask a grown-up how your street was different long ago', 'Find three minibeasts and put them back gently', 'Reuse something that was going in the bin', 'Make a poster about saving water'
  ];
})(typeof window !== 'undefined' ? window : globalThis);
