/* Student Loan RAP vs IBR Calculator. */
(function(){'use strict';var form=document.getElementById('student-loan-rap-vs-ibr-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['student-loan-rap-vs-ibr-calculator-total','student-loan-rap-vs-ibr-calculator-out-rap','student-loan-rap-vs-ibr-calculator-out-ibr','student-loan-rap-vs-ibr-calculator-out-standard','student-loan-rap-vs-ibr-calculator-out-lowest'];
function fail(msg){var e=document.getElementById('student-loan-rap-vs-ibr-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('student-loan-rap-vs-ibr-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('student-loan-rap-vs-ibr-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.balance=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-balance').value);v.rate=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-rate').value);v.agi=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-agi').value);v.family=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-family').value);v.dependents=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-dependents').value);
if(!check([[v.balance,'Loan balance',0.01,null,false,'more than $0'],[v.rate,'Interest rate',0,100,false,'0% to 100%'],[v.agi,'Adjusted gross income',0,null,false,'$0 or more'],[v.family,'Family size',1,null,true,'a whole number of 1 or more'],[v.dependents,'Dependents',0,null,true,'a whole number of 0 or more']]))return;
try{
var pct=v.agi<=10000?0:Math.min(10,Math.floor((v.agi-1)/10000));
var rap=v.agi<=10000?10:Math.max(10,v.agi*pct/100/12-50*v.dependents);
var guideline=15960+5680*Math.max(0,v.family-1);var discretionary=Math.max(0,v.agi-1.5*guideline);var ibr=discretionary*0.10/12;
var r=v.rate/100/12;var standard=r>0?v.balance*r/(1-Math.pow(1+r,-120)):v.balance/120;ibr=Math.min(ibr,standard);
var lowest=Math.min(rap,ibr,standard);
out.total=fmt(lowest);out.rap=fmt(rap);out.ibr=fmt(ibr);out.standard=fmt(standard);out.lowest=fmt(lowest);
out.lede='RAP forgiveness is after 30 years, IBR after 20 years at the 10% rate, Standard pays off in 10 years. Lowest payment is not always lowest total cost.';
}catch(e){return;}
document.getElementById('student-loan-rap-vs-ibr-calculator-total').textContent=out.total;
document.getElementById('student-loan-rap-vs-ibr-calculator-lede').textContent=out.lede||'';
document.getElementById('student-loan-rap-vs-ibr-calculator-out-rap').textContent=out.rap;document.getElementById('student-loan-rap-vs-ibr-calculator-out-ibr').textContent=out.ibr;document.getElementById('student-loan-rap-vs-ibr-calculator-out-standard').textContent=out.standard;document.getElementById('student-loan-rap-vs-ibr-calculator-out-lowest').textContent=out.lowest;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('student-loan-rap-vs-ibr-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('student-loan-rap-vs-ibr-calculator-balance'),document.getElementById('student-loan-rap-vs-ibr-calculator-rate'),document.getElementById('student-loan-rap-vs-ibr-calculator-agi'),document.getElementById('student-loan-rap-vs-ibr-calculator-family'),document.getElementById('student-loan-rap-vs-ibr-calculator-dependents')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
