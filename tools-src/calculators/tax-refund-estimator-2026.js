/* 2026 Tax Refund Estimator. */
(function(){'use strict';var form=document.getElementById('tax-refund-estimator-2026-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.status=document.getElementById('tax-refund-estimator-2026-status').value;v.income=parseFloat(document.getElementById('tax-refund-estimator-2026-income').value);v.withheld=parseFloat(document.getElementById('tax-refund-estimator-2026-withheld').value);v.children=parseFloat(document.getElementById('tax-refund-estimator-2026-children').value);v.eitcChildren=parseFloat(document.getElementById('tax-refund-estimator-2026-eitcChildren').value);v.schedule1a=parseFloat(document.getElementById('tax-refund-estimator-2026-schedule1a').value);
try{
var std=v.status==='joint'?32200:(v.status==='hoh'?24150:16100);
var taxable=Math.max(0,v.income-std-v.schedule1a);
var B={single:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[1e12,.37]],joint:[[24800,.10],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[1e12,.37]],hoh:[[17700,.10],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[1e12,.37]]}[v.status];
var tax=0,prev=0;for(var i=0;i<B.length;i++){if(taxable>prev){tax+=(Math.min(taxable,B[i][0])-prev)*B[i][1];prev=B[i][0];}}
var ctcTotal=v.children*2200,ctcUsed=Math.min(tax,ctcTotal),ctcRefund=Math.min(Math.max(0,ctcTotal-ctcUsed),v.children*1700);
var maxE=[664,4427,7316,8231][Math.min(3,v.eitcChildren)],endE=(v.status==='joint'?[26820,58863,65899,70244]:[19540,51593,58629,62974])[Math.min(3,v.eitcChildren)];
var eitc=0;if(v.income>0&&v.income<endE){var phaseIn=[0.0765,0.34,0.40,0.45][Math.min(3,v.eitcChildren)];eitc=Math.min(maxE,v.income*phaseIn);var start=[8680,23890,23890,23890][Math.min(3,v.eitcChildren)];if(v.status==='joint')start+=7280;if(v.income>start){var rate=[0.0765,0.1598,0.2106,0.2106][Math.min(3,v.eitcChildren)];eitc=Math.max(0,maxE-(v.income-start)*rate);}}
var result=v.withheld+ctcRefund+eitc-(tax-ctcUsed);
out.total=(result>=0?fmt(result)+' refund':fmt(-result)+' owed');out.taxable=fmt(taxable);out.tax=fmt(tax);out.ctc=fmt(ctcUsed+ctcRefund);out.eitc=fmt(eitc);out.result=out.total;
out.lede='Simplified estimate only. Itemized deductions, other credits, investment income and state tax are not included.';
}catch(e){return;}
document.getElementById('tax-refund-estimator-2026-total').textContent=out.total;
document.getElementById('tax-refund-estimator-2026-lede').textContent=out.lede||'';
document.getElementById('tax-refund-estimator-2026-out-taxable').textContent=out.taxable;document.getElementById('tax-refund-estimator-2026-out-tax').textContent=out.tax;document.getElementById('tax-refund-estimator-2026-out-ctc').textContent=out.ctc;document.getElementById('tax-refund-estimator-2026-out-eitc').textContent=out.eitc;document.getElementById('tax-refund-estimator-2026-out-result').textContent=out.result;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('tax-refund-estimator-2026','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('tax-refund-estimator-2026-status'),document.getElementById('tax-refund-estimator-2026-income'),document.getElementById('tax-refund-estimator-2026-withheld'),document.getElementById('tax-refund-estimator-2026-children'),document.getElementById('tax-refund-estimator-2026-eitcChildren'),document.getElementById('tax-refund-estimator-2026-schedule1a')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
