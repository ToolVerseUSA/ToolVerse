/* Social Security COLA 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('social-security-cola-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
var OUTS=['social-security-cola-2027-calculator-total','social-security-cola-2027-calculator-out-gross','social-security-cola-2027-calculator-out-increase','social-security-cola-2027-calculator-out-net','social-security-cola-2027-calculator-out-yearly'];
function fail(msg){var e=document.getElementById('social-security-cola-2027-calculator-error');e.textContent=msg;e.hidden=false;OUTS.forEach(function(id){document.getElementById(id).textContent='-';});document.getElementById('social-security-cola-2027-calculator-lede').textContent='';}
function check(specs){for(var i=0;i<specs.length;i++){var s=specs[i];if(!isFinite(s[0])){fail('Enter a value for '+s[1].toLowerCase()+'.');return false;}if(s[4]&&Math.floor(s[0])!==s[0]){fail(s[1]+' must be '+s[5]+'.');return false;}if(s[0]<s[2]||(s[3]!==null&&s[0]>s[3])){fail(s[1]+' must be '+s[5]+'.');return false;}}var e=document.getElementById('social-security-cola-2027-calculator-error');e.textContent='';e.hidden=true;return true;}
function calculate(){var v={},out={};v.benefit=parseFloat(document.getElementById('social-security-cola-2027-calculator-benefit').value);v.partB=parseFloat(document.getElementById('social-security-cola-2027-calculator-partB').value);
if(!check([[v.benefit,'Current monthly benefit',0,null,false,'$0 or more'],[v.partB,'Medicare Part B premium',0,null,false,'$0 or more']]))return;
try{
var gross=v.benefit*1.036,inc=v.benefit*0.036,net=Math.max(0,gross-v.partB);
out.total=fmt2(net);out.gross=fmt2(gross);out.increase=fmt2(inc);out.net=fmt2(net);out.yearly=fmt(inc*12);
out.lede='A 3.6% COLA adds '+fmt2(inc)+' a month to a '+fmt(v.benefit)+' benefit.'+(v.partB>gross?' The Part B premium entered is more than the new benefit, so the amount after Part B is shown as $0, not a negative amount.':'');
}catch(e){return;}
document.getElementById('social-security-cola-2027-calculator-total').textContent=out.total;
document.getElementById('social-security-cola-2027-calculator-lede').textContent=out.lede||'';
document.getElementById('social-security-cola-2027-calculator-out-gross').textContent=out.gross;document.getElementById('social-security-cola-2027-calculator-out-increase').textContent=out.increase;document.getElementById('social-security-cola-2027-calculator-out-net').textContent=out.net;document.getElementById('social-security-cola-2027-calculator-out-yearly').textContent=out.yearly;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('social-security-cola-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('social-security-cola-2027-calculator-benefit'),document.getElementById('social-security-cola-2027-calculator-partB')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
window.addEventListener('pageshow',function(e){if(e.persisted)calculate();});
calculate();})();
