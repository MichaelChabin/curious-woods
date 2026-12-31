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
// The years ago in a date line, worked out for a given day, so that an exact date stays right when
// the year turns: "Painted in 1889 (137 years ago)" says 138 in 2027. The sum is the year less the
// date's year (added for BCE), as everywhere on the site. A date from the last twelve months, given to
// the day, counts in months. "about" and "more than" lines are rounded by hand and left as written.
var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
var WORDS = ["","one","two","three","four","five","six","seven","eight","nine","ten","eleven"];
function whenOf(d, day){
  var m = /^(.*?)\s*\((?:\d[\d,]*|[a-z]+) (?:months?|years?) ago\)$/.exec(d.when);
  if (!m) return d.when;
  var y = /(\d+)( BCE)?$/.exec(m[1]);
  if (!y) return d.when;
  var full = /(\d+) ([A-Z][a-z]+) (\d{4})$/.exec(m[1]), mo = full ? MONTHS.indexOf(full[2]) : -1, ago = "";
  if (mo >= 0){
    var n = (day.getFullYear() - full[3]) * 12 + day.getMonth() - mo - (day.getDate() < +full[1] ? 1 : 0);
    if (n >= 1 && n < 12) ago = WORDS[n] + (n === 1 ? " month" : " months");
  }
  if (!ago){
    var k = y[2] ? day.getFullYear() + (+y[1]) : day.getFullYear() - y[1];
    if (k < 1) return d.when;
    ago = String(k).replace(/\B(?=(\d{3})+$)/g, ",") + (k === 1 ? " year" : " years");
  }
  return m[1] + " (" + ago + " ago)";
}
// Every page that shows a day reads its `when`, so the lines are set right here, once, as the page loads.
var now = new Date();
window.CW_DAYS.forEach(function(d){ d.when = whenOf(d, now); });
window.cwPictureToday = {index:index, dateOf:dateOf, tile:tile, whenOf:whenOf};
})();
