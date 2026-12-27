/* Hourly to Salary After Tax Calculator. */
(function(){'use strict';var form=document.getElementById('hourly-to-salary-after-tax-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.hourly=parseFloat(document.getElementById('hourly-to-salary-after-tax-calculator-hourly').value);v.hours=parseFloat(document.getElementById('hourly-to-salary-after-tax-calculator-hours').value);v.status=document.getElementById('hourly-to-salary-after-tax-calculator-status').value;v.stateRate=parseFloat(document.getElementById('hourly-to-salary-after-tax-calculator-stateRate').value);
try{
var gross=v.hourly*v.hours*52;var std=v.status==='joint'?32200:(v.status==='hoh'?24150:16100);var taxable=Math.max(0,gross-std);
var B={single:[[12400,.10],[50400,.12],[105700,.22],[1e12,.24]],joint:[[24800,.10],[100800,.12],[211400,.22],[1e12,.24]],hoh:[[17700,.10],[67450,.12],[105700,.22],[1e12,.24]]}[v.status];
var tax=0,prev=0;for(var i=0;i<B.length;i++){if(taxable>prev){tax+=(Math.min(taxable,B[i][0])-prev)*B[i][1];prev=B[i][0];}}
var fica=gross*0.0765,state=gross*v.stateRate/100,take=gross-tax-fica-state;
out.total=fmt(take);out.gross=fmt(gross);out.monthly=fmt(gross/12);out.federal=fmt(tax);out.fica=fmt(fica);out.takeHome=fmt(take);out.takeMonthly=fmt(take/12);
out.lede=fmt2(v.hourly)+' an hour at '+v.hours+' hours a week is '+fmt(gross)+' a year before tax.';
}catch(e){return;}
document.getElementById('hourly-to-salary-after-tax-calculator-total').textContent=out.total;
document.getElementById('hourly-to-salary-after-tax-calculator-lede').textContent=out.lede||'';
document.getElementById('hourly-to-salary-after-tax-calculator-out-gross').textContent=out.gross;document.getElementById('hourly-to-salary-after-tax-calculator-out-monthly').textContent=out.monthly;document.getElementById('hourly-to-salary-after-tax-calculator-out-federal').textContent=out.federal;document.getElementById('hourly-to-salary-after-tax-calculator-out-fica').textContent=out.fica;document.getElementById('hourly-to-salary-after-tax-calculator-out-takeHome').textContent=out.takeHome;document.getElementById('hourly-to-salary-after-tax-calculator-out-takeMonthly').textContent=out.takeMonthly;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('hourly-to-salary-after-tax-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('hourly-to-salary-after-tax-calculator-hourly'),document.getElementById('hourly-to-salary-after-tax-calculator-hours'),document.getElementById('hourly-to-salary-after-tax-calculator-status'),document.getElementById('hourly-to-salary-after-tax-calculator-stateRate')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
