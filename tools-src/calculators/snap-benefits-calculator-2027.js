/* SNAP Benefits Calculator FY 2027. */
(function(){'use strict';var form=document.getElementById('snap-benefits-calculator-2027-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.size=parseFloat(document.getElementById('snap-benefits-calculator-2027-size').value);v.net=parseFloat(document.getElementById('snap-benefits-calculator-2027-net').value);v.gross=parseFloat(document.getElementById('snap-benefits-calculator-2027-gross').value);
try{
var maxTable=[0,306,562,808,1023,1217,1463,1616,1841];var size=Math.max(1,Math.round(v.size));
var max=size<=8?maxTable[size]:Math.min(3887,1841+225*(size-8));
var netTable=[0,1330,1804,2277,2750,3224,3697,4170,4644];var netLimit=size<=8?netTable[size]:4644+474*(size-8);
var benefit=Math.max(0,max-Math.ceil(v.net*0.30));if(size<=2&&benefit>0&&benefit<25)benefit=25;
out.total=fmt(benefit);out.max=fmt(max);out.benefit=fmt(benefit);out.netLimit=fmt(netLimit);out.grossLimit=fmt(Math.round(netLimit*1.3));
out.lede=(v.net>netLimit?'Your net income is above the federal net limit for this household size, though some states use broader eligibility. ':'')+'Estimate only. Your state agency decides eligibility and the final amount.';
}catch(e){return;}
document.getElementById('snap-benefits-calculator-2027-total').textContent=out.total;
document.getElementById('snap-benefits-calculator-2027-lede').textContent=out.lede||'';
document.getElementById('snap-benefits-calculator-2027-out-max').textContent=out.max;document.getElementById('snap-benefits-calculator-2027-out-benefit').textContent=out.benefit;document.getElementById('snap-benefits-calculator-2027-out-netLimit').textContent=out.netLimit;document.getElementById('snap-benefits-calculator-2027-out-grossLimit').textContent=out.grossLimit;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('snap-benefits-calculator-2027','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('snap-benefits-calculator-2027-size'),document.getElementById('snap-benefits-calculator-2027-net'),document.getElementById('snap-benefits-calculator-2027-gross')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
