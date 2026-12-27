/* Saver’s Match 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('savers-match-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.status=document.getElementById('savers-match-2027-calculator-status').value;v.magi=parseFloat(document.getElementById('savers-match-2027-calculator-magi').value);v.contribution=parseFloat(document.getElementById('savers-match-2027-calculator-contribution').value);
try{
var limits={single:[20500,35500],hoh:[30750,53250],joint:[41000,71000]}[v.status];
var rate=v.magi<=limits[0]?0.50:(v.magi>=limits[1]?0:0.50*(limits[1]-v.magi)/(limits[1]-limits[0]));
var eligible=Math.min(2000,Math.max(0,v.contribution));var match=eligible*rate;
out.total=fmt(match);out.rate=(rate*100).toFixed(1)+'%';out.match=fmt(match);out.eligible=fmt(eligible);
out.lede='At MAGI of '+fmt(v.magi)+', the estimated match rate is '+(rate*100).toFixed(1)+'%.';
}catch(e){return;}
document.getElementById('savers-match-2027-calculator-total').textContent=out.total;
document.getElementById('savers-match-2027-calculator-lede').textContent=out.lede||'';
document.getElementById('savers-match-2027-calculator-out-rate').textContent=out.rate;document.getElementById('savers-match-2027-calculator-out-match').textContent=out.match;document.getElementById('savers-match-2027-calculator-out-eligible').textContent=out.eligible;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('savers-match-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('savers-match-2027-calculator-status'),document.getElementById('savers-match-2027-calculator-magi'),document.getElementById('savers-match-2027-calculator-contribution')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
