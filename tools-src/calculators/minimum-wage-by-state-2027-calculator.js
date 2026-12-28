/* Minimum Wage by State 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('minimum-wage-by-state-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['minimum-wage-by-state-2027-calculator-total','minimum-wage-by-state-2027-calculator-out-rate','minimum-wage-by-state-2027-calculator-out-weekly','minimum-wage-by-state-2027-calculator-out-annual','minimum-wage-by-state-2027-calculator-out-raise','minimum-wage-by-state-2027-calculator-out-afterTax'];
function fail(msg){var e=document.getElementById('minimum-wage-by-state-2027-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('minimum-wage-by-state-2027-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('minimum-wage-by-state-2027-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.state=document.getElementById('minimum-wage-by-state-2027-calculator-state').value;v.hours=parseFloat(document.getElementById('minimum-wage-by-state-2027-calculator-hours').value);v.taxRate=parseFloat(document.getElementById('minimum-wage-by-state-2027-calculator-taxRate').value);
if(!check([[v.hours,'Hours per week',0.01,168,false,'more than 0 and no more than 168 hours'],[v.taxRate,'Marginal tax rate',0,100,false,'0% to 100%']]))return;
try{
var R={AZ:[15.15,15.65],CA:[16.90,17.40],CO:[15.16,15.71],CT:[16.94,17.48],ME:[15.10,15.70],MI:[13.73,15.00],MN:[11.41,11.87],MT:[10.85,11.20],NE:[15.00,15.26],NJ:[15.92,16.48],OH:[11.00,11.40],RI:[16.00,17.00],SD:[11.85,12.30],VT:[14.42,14.91],VA:[12.77,13.75],WA:[17.13,17.73]};
var r=R[v.state],weekly=r[1]*v.hours,annual=weekly*52,raise=(r[1]-r[0])*v.hours*52,after=Math.max(0,raise*(1-(v.taxRate+7.65)/100));
out.total=fmt(annual);out.rate=fmt2(r[1]);out.weekly=fmt(weekly);out.annual=fmt(annual);out.raise=fmt(raise);out.afterTax=fmt(after);
out.lede='The 2027 rate is '+fmt2(r[1])+' an hour, up from '+fmt2(r[0])+' in 2026.';
}catch(e){return;}
document.getElementById('minimum-wage-by-state-2027-calculator-total').textContent=out.total;
document.getElementById('minimum-wage-by-state-2027-calculator-lede').textContent=out.lede||'';
document.getElementById('minimum-wage-by-state-2027-calculator-out-rate').textContent=out.rate;document.getElementById('minimum-wage-by-state-2027-calculator-out-weekly').textContent=out.weekly;document.getElementById('minimum-wage-by-state-2027-calculator-out-annual').textContent=out.annual;document.getElementById('minimum-wage-by-state-2027-calculator-out-raise').textContent=out.raise;document.getElementById('minimum-wage-by-state-2027-calculator-out-afterTax').textContent=out.afterTax;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('minimum-wage-by-state-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('minimum-wage-by-state-2027-calculator-state'),document.getElementById('minimum-wage-by-state-2027-calculator-hours'),document.getElementById('minimum-wage-by-state-2027-calculator-taxRate')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
