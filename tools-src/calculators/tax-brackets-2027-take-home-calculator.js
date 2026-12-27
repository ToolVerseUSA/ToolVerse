/* 2027 Tax Brackets and Take-Home Calculator. */
(function(){'use strict';var form=document.getElementById('tax-brackets-2027-take-home-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.status=document.getElementById('tax-brackets-2027-take-home-calculator-status').value;v.income=parseFloat(document.getElementById('tax-brackets-2027-take-home-calculator-income').value);
try{
function taxFor(income,std,brackets){var t=Math.max(0,income-std),tax=0,prev=0;for(var i=0;i<brackets.length;i++){if(t>prev){tax+=(Math.min(t,brackets[i][0])-prev)*brackets[i][1];prev=brackets[i][0];}}return tax;}
var std26=v.status==='joint'?32200:(v.status==='hoh'?24150:16100),std27=v.status==='joint'?33200:(v.status==='hoh'?24925:16600);
var b26={single:[[12400,.1],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[1e12,.37]],joint:[[24800,.1],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[1e12,.37]],hoh:[[17700,.1],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[1e12,.37]]}[v.status];
var b27={single:[[12800,.1],[52025,.12],[109125,.22],[208325,.24],[264550,.32],[661375,.35],[1e12,.37]],joint:[[25600,.1],[104050,.12],[218250,.22],[416650,.24],[529100,.32],[793650,.35],[1e12,.37]],hoh:[[18250,.1],[69650,.12],[109100,.22],[208300,.24],[264500,.32],[661350,.35],[1e12,.37]]}[v.status];
var t26=taxFor(v.income,std26,b26),t27=taxFor(v.income,std27,b27);
out.total=fmt(t26-t27);out.tax2026=fmt(t26);out.tax2027=fmt(t27);out.take2026=fmt(v.income-t26);out.take2027=fmt(v.income-t27);out.difference=fmt(t26-t27);
out.lede='At '+fmt(v.income)+' income, 2027 federal tax is about '+fmt(t26-t27)+' lower than 2026 at the same income.';
}catch(e){return;}
document.getElementById('tax-brackets-2027-take-home-calculator-total').textContent=out.total;
document.getElementById('tax-brackets-2027-take-home-calculator-lede').textContent=out.lede||'';
document.getElementById('tax-brackets-2027-take-home-calculator-out-tax2026').textContent=out.tax2026;document.getElementById('tax-brackets-2027-take-home-calculator-out-tax2027').textContent=out.tax2027;document.getElementById('tax-brackets-2027-take-home-calculator-out-take2026').textContent=out.take2026;document.getElementById('tax-brackets-2027-take-home-calculator-out-take2027').textContent=out.take2027;document.getElementById('tax-brackets-2027-take-home-calculator-out-difference').textContent=out.difference;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('tax-brackets-2027-take-home-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('tax-brackets-2027-take-home-calculator-status'),document.getElementById('tax-brackets-2027-take-home-calculator-income')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
