/* 2026 Tax Refund Estimator. */
(function(){'use strict';var form=document.getElementById('tax-refund-estimator-2026-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}
var tracked=false;
function set(id,v){document.getElementById('tax-refund-estimator-2026-'+id).textContent=v;}
function fail(msg){var e=document.getElementById('tax-refund-estimator-2026-error');e.textContent=msg;e.hidden=false;set('total','-');set('lede','');['out-taxable','out-tax','out-ctc','out-eitc','out-result'].forEach(function(id){set(id,'-');});}
function calculate(){
 var fields=[['income','wages and other income'],['withheld','federal tax withheld'],['children','children under 17'],['eitcChildren','children for EITC'],['schedule1a','Schedule 1-A deductions']];
 var v={status:document.getElementById('tax-refund-estimator-2026-status').value};
 for(var f=0;f<fields.length;f++){var raw=document.getElementById('tax-refund-estimator-2026-'+fields[f][0]).value.trim();var n=Number(raw);
  if(raw===''||!Number.isFinite(n)||n<0){fail('Enter a number of 0 or more for '+fields[f][1]+'.');return;}
  if((fields[f][0]==='children'||fields[f][0]==='eitcChildren')&&!Number.isInteger(n)){fail('Enter a whole number of 0 or more for '+fields[f][1]+'.');return;}
  v[fields[f][0]]=n;}
 var err=document.getElementById('tax-refund-estimator-2026-error');err.textContent='';err.hidden=true;
 var std=v.status==='joint'?32200:(v.status==='hoh'?24150:16100);
 var taxable=Math.max(0,v.income-std-v.schedule1a);
 var B={single:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[1e12,.37]],joint:[[24800,.10],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[1e12,.37]],hoh:[[17700,.10],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[1e12,.37]]}[v.status];
 var tax=0,prev=0;for(var i=0;i<B.length;i++){if(taxable>prev){tax+=(Math.min(taxable,B[i][0])-prev)*B[i][1];prev=B[i][0];}}
 var ctcPhaseout=Math.ceil(Math.max(0,v.income-(v.status==='joint'?400000:200000))/1000)*50;
 var ctcTotal=Math.max(0,v.children*2200-ctcPhaseout),ctcUsed=Math.min(tax,ctcTotal);
 var ctcRefund=Math.min(Math.max(0,ctcTotal-ctcUsed),v.children*1700,0.15*Math.max(0,v.income-2500));
 var ek=Math.min(3,v.eitcChildren);
 var maxE=[664,4427,7316,8231][ek],endE=(v.status==='joint'?[26820,58863,65899,70244]:[19540,51593,58629,62974])[ek];
 var eitc=0;if(v.income>0&&v.income<endE){var phaseIn=[0.0765,0.34,0.40,0.45][ek];eitc=Math.min(maxE,v.income*phaseIn);
  var start=(v.status==='joint'?[18140,31160,31160,31160]:[10860,23890,23890,23890])[ek];
  if(v.income>start){var rate=[0.0765,0.1598,0.2106,0.2106][ek];eitc=Math.max(0,maxE-(v.income-start)*rate);}}
 var result=v.withheld+ctcRefund+eitc-(tax-ctcUsed);
 var total=(result>=0?fmt(result)+' refund':fmt(-result)+' owed');
 set('total',total);set('lede','Simplified estimate only. Itemized deductions, other credits, investment income and state tax are not included.');
 set('out-taxable',fmt(taxable));set('out-tax',fmt(tax));set('out-ctc',fmt(ctcUsed+ctcRefund));set('out-eitc',fmt(eitc));set('out-result',total);
 if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('tax-refund-estimator-2026','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
window.addEventListener('pageshow',calculate);
['status','income','withheld','children','eitcChildren','schedule1a'].forEach(function(n){var el=document.getElementById('tax-refund-estimator-2026-'+n);el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
