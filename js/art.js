/* Small original drawings used across the farm. */
(function (root) {
  'use strict';
  var I = {
    stories: '<path d="M32 16C24 9 14 9 6 12v38c8-3 18-3 26 4 8-7 18-7 26-4V12c-8-3-18-3-26 4z"/><path d="M32 16v38"/>',
    maths: '<path d="M10 20h18M19 11v18M38 20h16M12 40l14 14M26 40L12 54M38 43h16M38 52h16"/>',
    tables: '<path d="M32 6c-12 0-20 20-20 32a20 20 0 0 0 40 0C52 26 44 6 32 6z"/><path d="M22 36l7 6 13-14"/>',
    wonder: '<path d="M22 22c0-14 22-14 22 0 0 9-12 9-12 20"/><circle cx="32" cy="54" r="2"/>',
    puzzles: '<path d="M10 14h16c-3-9 12-9 9 0h16v16c9-3 9 12 0 9v15H35c3-9-12-9-9 0H10V38c9 3 9-12 0-9z"/>',
    code: '<path d="M20 18L6 32l14 14M44 18l14 14-14 14M37 12L27 52"/>',
    bridge: '<circle cx="32" cy="32" r="25"/><path d="M7 32h50M32 7c-16 14-16 36 0 50M32 7c16 14 16 36 0 50"/>',
    make: '<path d="M10 54l5-16L42 11l11 11-27 27zM35 18l11 11M15 38l11 11"/>',
    eco: '<path d="M10 54C6 22 26 8 56 8c0 30-14 50-46 46zM10 54L38 28"/>',
    explore: '<circle cx="32" cy="32" r="25"/><path d="M42 22L36 36 22 42l6-14z"/>',
    orchard: '<path d="M32 20c-8-9-24-4-22 14 2 16 12 26 22 20 10 6 20-4 22-20 2-18-14-23-22-14zM32 20c0-8 4-12 10-14"/>',
    facts: '<path d="M24 46c0-8-10-12-10-23a18 18 0 0 1 36 0c0 11-10 15-10 23zM25 53h14M28 59h8"/>',
    space: '<circle cx="32" cy="32" r="14"/><path d="M19 39C2 50 10 56 34 43S62 16 45 24M10 10v6M7 13h6M54 46v8M50 50h8"/>',
    animals: '<circle cx="18" cy="24" r="6"/><circle cx="32" cy="15" r="6"/><circle cx="46" cy="24" r="6"/><path d="M32 30c-9 0-18 14-13 21 4 5 8 0 13 0s9 5 13 0c5-7-4-21-13-21z"/>',
    green: '<path d="M32 58V30M32 34C16 36 8 26 8 14c16 0 24 8 24 20zM32 30c0-14 10-22 24-22 0 14-8 24-24 22zM16 58h32"/>',
    weather: '<path d="M18 40a11 11 0 0 1 2-22 15 15 0 0 1 28 4 9 9 0 0 1-2 18zM22 47l-4 10M35 47l-4 10M48 47l-4 10"/>',
    body: '<path d="M32 55C4 36 6 12 20 12c7 0 11 5 12 9 1-4 5-9 12-9 14 0 16 24-12 43z"/><path d="M12 33h12l5-9 7 17 5-8h11"/>',
    tech: '<rect x="12" y="20" width="40" height="34" rx="8"/><path d="M32 20V8M4 32v12M60 32v12M24 44h16"/><circle cx="23" cy="33" r="4"/><circle cx="41" cy="33" r="4"/>',
    ideas: '<circle cx="32" cy="32" r="4"/><ellipse cx="32" cy="32" rx="28" ry="11"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)"/>',
    history: '<path d="M6 24L32 8l26 16zM12 28v22M24 28v22M40 28v22M52 28v22M6 56h52"/>',
    star: '<path d="M32 6l7.5 17 18.5 1.8-14 12.2 4.2 18.2L32 45.5l-16.2 9.7L20 37 6 24.8 24.5 23z"/>',
    world: '<path d="M4 54l18-32 10 16 8-12 20 28z"/><circle cx="49" cy="13" r="6"/>'
  };
  root.WF.art = function (name, size, colour) {
    return '<svg class="ic" viewBox="0 0 64 64" width="' + (size || 44) + '" height="' + (size || 44) + '" fill="none" stroke="' + (colour || 'currentColor') + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || I.wonder) + '</svg>';
  };
  /* An apple tree that fills up as answers come in. */
  root.WF.tree = function (got, total) {
    var spots = [[60, 38], [100, 26], [140, 38], [48, 66], [84, 56], [120, 56], [154, 66], [72, 84], [104, 80], [136, 84]];
    var s = '<svg class="tree" viewBox="0 0 200 140" role="img" aria-label="' + got + ' of ' + total + ' apples on your tree"><rect x="90" y="90" width="20" height="44" rx="5" fill="#6b4a2f"/><ellipse cx="100" cy="60" rx="80" ry="50" fill="#4f8a3c"/><path d="M10 134h180" stroke="#6b4a2f" stroke-width="4"/>';
    for (var i = 0; i < total && i < spots.length; i++) s += '<circle cx="' + spots[i][0] + '" cy="' + spots[i][1] + '" r="10" fill="' + (i < got ? '#d8362f' : '#6ea555') + '" stroke="' + (i < got ? '#7d1712' : '#3b6b2c') + '" stroke-width="2"/>';
    return s + '</svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
