/* Senior $6,000 Deduction Calculator. */
(function(){'use strict';var form=document.getElementById('senior-deduction-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['senior-deduction-calculator-total','senior-deduction-calculator-out-perPerson','senior-deduction-calculator-out-reduction','senior-deduction-calculator-out-totalOut'];
function fail(msg){var e=document.getElementById('senior-deduction-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('senior-deduction-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('senior-deduction-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.status=document.getElementById('senior-deduction-calculator-status').value;v.people=parseFloat(document.getElementById('senior-deduction-calculator-people').value);v.magi=parseFloat(document.getElementById('senior-deduction-calculator-magi').value);
if(!check([[v.people,'People age 65 or older',1,2,true,'a whole number, 1 or 2'],[v.magi,'Modified adjusted gross income',0,null,false,'$0 or more']]))return;if(v.status!=='joint'&&v.people!==1){fail('Only married filing jointly can have 2 people age 65 or older on the return.');return;}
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
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
