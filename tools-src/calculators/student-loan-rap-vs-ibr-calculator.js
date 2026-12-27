/* Student Loan RAP vs IBR Calculator. */
(function(){'use strict';var form=document.getElementById('student-loan-rap-vs-ibr-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.balance=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-balance').value);v.rate=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-rate').value);v.agi=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-agi').value);v.family=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-family').value);v.dependents=parseFloat(document.getElementById('student-loan-rap-vs-ibr-calculator-dependents').value);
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
calculate();})();
