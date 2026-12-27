/* Senior $6,000 Deduction Calculator. */
(function(){'use strict';var form=document.getElementById('senior-deduction-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.status=document.getElementById('senior-deduction-calculator-status').value;v.people=parseFloat(document.getElementById('senior-deduction-calculator-people').value);v.magi=parseFloat(document.getElementById('senior-deduction-calculator-magi').value);
try{
var threshold=v.status==='joint'?150000:75000;var reduction=Math.max(0,v.magi-threshold)*0.06;var per=Math.max(0,6000-reduction);var people=v.status==='joint'?Math.min(2,Math.max(0,v.people)):1;var total=per*people;
out.total=fmt(total);out.perPerson=fmt(per);out.reduction=fmt(Math.min(6000,reduction));out.totalOut=fmt(total);
out.lede='At MAGI of '+fmt(v.magi)+', the estimated deduction is '+fmt(per)+' per eligible person.';
}catch(e){return;}
document.getElementById('senior-deduction-calculator-total').textContent=out.total;
document.getElementById('senior-deduction-calculator-lede').textContent=out.lede||'';
document.getElementById('senior-deduction-calculator-out-perPerson').textContent=out.perPerson;document.getElementById('senior-deduction-calculator-out-reduction').textContent=out.reduction;document.getElementById('senior-deduction-calculator-out-totalOut').textContent=out.totalOut;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('senior-deduction-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('senior-deduction-calculator-status'),document.getElementById('senior-deduction-calculator-people'),document.getElementById('senior-deduction-calculator-magi')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
