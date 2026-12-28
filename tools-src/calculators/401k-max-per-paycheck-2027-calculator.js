/* 401(k) Max Per Paycheck 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('401k-max-per-paycheck-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['401k-max-per-paycheck-2027-calculator-total','401k-max-per-paycheck-2027-calculator-out-perPaycheck','401k-max-per-paycheck-2027-calculator-out-percent','401k-max-per-paycheck-2027-calculator-out-traditional','401k-max-per-paycheck-2027-calculator-out-rothNote'];
function fail(msg){var e=document.getElementById('401k-max-per-paycheck-2027-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('401k-max-per-paycheck-2027-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('401k-max-per-paycheck-2027-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.salary=parseFloat(document.getElementById('401k-max-per-paycheck-2027-calculator-salary').value);v.frequency=document.getElementById('401k-max-per-paycheck-2027-calculator-frequency').value;v.already=parseFloat(document.getElementById('401k-max-per-paycheck-2027-calculator-already').value);v.taxRate=parseFloat(document.getElementById('401k-max-per-paycheck-2027-calculator-taxRate').value);v.retireRate=parseFloat(document.getElementById('401k-max-per-paycheck-2027-calculator-retireRate').value);
if(!check([[v.salary,'Yearly salary',0.01,null,false,'more than $0'],[v.already,'Already contributed',0,null,false,'$0 or more'],[v.taxRate,'Marginal tax rate now',0,100,false,'0% to 100%'],[v.retireRate,'Expected tax rate in retirement',0,100,false,'0% to 100%']]))return;
try{
var periods={weekly:52,biweekly:26,semimonthly:24,monthly:12}[v.frequency];
var remaining=Math.max(0,25500-v.already);var per=remaining/periods;
out.total=fmt(per);out.perPaycheck=fmt(per);out.percent=(v.salary>0?(per/(v.salary/periods)*100).toFixed(1)+'%':'Not available');
out.traditional=fmt(remaining*v.taxRate/100);
out.rothNote=v.taxRate>v.retireRate?'Traditional likely wins at these rates':(v.taxRate<v.retireRate?'Roth likely wins at these rates':'About equal at these rates');
out.lede='Catch-up contributions for age 50 and older, and employer match, are not included. Check your plan limits.';
}catch(e){return;}
document.getElementById('401k-max-per-paycheck-2027-calculator-total').textContent=out.total;
document.getElementById('401k-max-per-paycheck-2027-calculator-lede').textContent=out.lede||'';
document.getElementById('401k-max-per-paycheck-2027-calculator-out-perPaycheck').textContent=out.perPaycheck;document.getElementById('401k-max-per-paycheck-2027-calculator-out-percent').textContent=out.percent;document.getElementById('401k-max-per-paycheck-2027-calculator-out-traditional').textContent=out.traditional;document.getElementById('401k-max-per-paycheck-2027-calculator-out-rothNote').textContent=out.rothNote;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('401k-max-per-paycheck-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('401k-max-per-paycheck-2027-calculator-salary'),document.getElementById('401k-max-per-paycheck-2027-calculator-frequency'),document.getElementById('401k-max-per-paycheck-2027-calculator-already'),document.getElementById('401k-max-per-paycheck-2027-calculator-taxRate'),document.getElementById('401k-max-per-paycheck-2027-calculator-retireRate')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
