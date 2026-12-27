/* Social Security COLA 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('social-security-cola-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.benefit=parseFloat(document.getElementById('social-security-cola-2027-calculator-benefit').value);v.partB=parseFloat(document.getElementById('social-security-cola-2027-calculator-partB').value);
try{
var gross=v.benefit*1.036,inc=v.benefit*0.036,net=gross-v.partB;
out.total=fmt2(net);out.gross=fmt2(gross);out.increase=fmt2(inc);out.net=fmt2(net);out.yearly=fmt(inc*12);
out.lede='A 3.6% COLA adds '+fmt2(inc)+' a month to a '+fmt(v.benefit)+' benefit.';
}catch(e){return;}
document.getElementById('social-security-cola-2027-calculator-total').textContent=out.total;
document.getElementById('social-security-cola-2027-calculator-lede').textContent=out.lede||'';
document.getElementById('social-security-cola-2027-calculator-out-gross').textContent=out.gross;document.getElementById('social-security-cola-2027-calculator-out-increase').textContent=out.increase;document.getElementById('social-security-cola-2027-calculator-out-net').textContent=out.net;document.getElementById('social-security-cola-2027-calculator-out-yearly').textContent=out.yearly;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('social-security-cola-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('social-security-cola-2027-calculator-benefit'),document.getElementById('social-security-cola-2027-calculator-partB')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
