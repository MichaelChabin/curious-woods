// Which picture is today's. Shared by active/todays-picture.html and the gallery (index.html).
// Needs js/picture-days.js loaded first (window.CW_DAYS).
// The gallery calls cwPictureToday.tile() for the day's picture, whole, 600 px on its long
// side, at a path from the site root.
(function(){
"use strict";
var START = new Date(2026, 11, 23);   // day one. Set to the day it first hangs.
function index(){
  var n = new Date(); n = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  var d = Math.round((n - START) / 86400000);
  if (d < 0) d = 0;
  return d % window.CW_DAYS.length;   // comes round again when the bank runs out
}
function dateOf(i){ return new Date(START.getFullYear(), START.getMonth(), START.getDate() + i); }
function tile(){
  var d = window.CW_DAYS[index()];
  return {picture:"art/todays-picture/g/" + d.id + ".jpg", alt:d.alt, id:d.id};
}
window.cwPictureToday = {index:index, dateOf:dateOf, tile:tile};
})();
