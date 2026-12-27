/* Unemployment Benefits by State Calculator. */
(function(){'use strict';var form=document.getElementById('unemployment-benefits-by-state-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.state=document.getElementById('unemployment-benefits-by-state-calculator-state').value;v.quarter=parseFloat(document.getElementById('unemployment-benefits-by-state-calculator-quarter').value);v.weeks=parseFloat(document.getElementById('unemployment-benefits-by-state-calculator-weeks').value);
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
calculate();})();
