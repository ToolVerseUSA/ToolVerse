/* Unemployment Benefits by State Calculator. */
(function(){'use strict';var form=document.getElementById('unemployment-benefits-by-state-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['unemployment-benefits-by-state-calculator-total','unemployment-benefits-by-state-calculator-out-weekly','unemployment-benefits-by-state-calculator-out-cap','unemployment-benefits-by-state-calculator-out-maxWeeks','unemployment-benefits-by-state-calculator-out-totalBenefits'];
function fail(msg){var e=document.getElementById('unemployment-benefits-by-state-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('unemployment-benefits-by-state-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('unemployment-benefits-by-state-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.state=document.getElementById('unemployment-benefits-by-state-calculator-state').value;v.quarter=parseFloat(document.getElementById('unemployment-benefits-by-state-calculator-quarter').value);v.weeks=parseFloat(document.getElementById('unemployment-benefits-by-state-calculator-weeks').value);
if(!check([[v.quarter,'Highest quarter wages',0.01,null,false,'more than $0'],[v.weeks,'Weeks you expect to claim',1,52,true,'a whole number from 1 to 52 weeks']]))return;
try{
var S={CA:{div:26,min:40,max:450,weeks:26},TX:{div:25,min:76,max:619,weeks:26},NY:{div:26,min:140,max:869,weeks:26},FL:{div:26,min:32,max:275,weeks:12},WA:{div:26,min:383,max:1208,weeks:26}}[v.state];
var weekly=Math.round(v.quarter/S.div);weekly=Math.max(S.min,Math.min(S.max,weekly));
var weeks=Math.min(v.weeks,S.weeks);
out.total=fmt(weekly);out.weekly=fmt(weekly);out.cap=fmt(S.max);out.maxWeeks=S.weeks+' weeks';out.totalBenefits=fmt(weekly*weeks);
out.lede='Your state agency decides eligibility, weekly amount and duration from your full wage history.';
}catch(e){return;}
document.getElementById('unemployment-benefits-by-state-calculator-total').textContent=out.total;
document.getElementById('unemployment-benefits-by-state-calculator-lede').textContent=out.lede||'';
document.getElementById('unemployment-benefits-by-state-calculator-out-weekly').textContent=out.weekly;document.getElementById('unemployment-benefits-by-state-calculator-out-cap').textContent=out.cap;document.getElementById('unemployment-benefits-by-state-calculator-out-maxWeeks').textContent=out.maxWeeks;document.getElementById('unemployment-benefits-by-state-calculator-out-totalBenefits').textContent=out.totalBenefits;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('unemployment-benefits-by-state-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('unemployment-benefits-by-state-calculator-state'),document.getElementById('unemployment-benefits-by-state-calculator-quarter'),document.getElementById('unemployment-benefits-by-state-calculator-weeks')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
