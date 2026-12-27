/* Debt Snowball vs Avalanche Calculator. */
(function(){'use strict';var form=document.getElementById('debt-snowball-vs-avalanche-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}function fmt2(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});}
var tracked=false;
function calculate(){var v={},out={};v.budget=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-budget').value);v.b1=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-b1').value);v.r1=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-r1').value);v.b2=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-b2').value);v.r2=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-r2').value);v.b3=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-b3').value);v.r3=parseFloat(document.getElementById('debt-snowball-vs-avalanche-calculator-r3').value);
try{
function simulate(order){var debts=[{b:v.b1,r:v.r1/100},{b:v.b2,r:v.r2/100},{b:v.b3,r:v.r3/100}];var months=0,interest=0;
while(debts.some(function(d){return d.b>0.01;})&&months<600){months++;var budget=v.budget;
debts.forEach(function(d){if(d.b>0){var i=d.b*d.r/12;interest+=i;d.b+=i;}});
var idx=debts.map(function(d,i){return i;}).filter(function(i){return debts[i].b>0;});
idx.sort(function(a,b){return order==='snow'?debts[a].b-debts[b].b:debts[b].r-debts[a].r;});
idx.forEach(function(i){var min=Math.min(debts[i].b,Math.max(25,debts[i].b*0.01));var pay=Math.min(budget,min);debts[i].b-=pay;budget-=pay;});
for(var k=0;k<idx.length&&budget>0;k++){var pay2=Math.min(budget,debts[idx[k]].b);debts[idx[k]].b-=pay2;budget-=pay2;}
}
return {months:months,interest:interest};}
var snow=simulate('snow'),aval=simulate('aval');
out.total=fmt(Math.max(0,snow.interest-aval.interest));out.snowMonths=snow.months+' months';out.snowInterest=fmt(snow.interest);out.avalMonths=aval.months+' months';out.avalInterest=fmt(aval.interest);out.saved=fmt(Math.max(0,snow.interest-aval.interest));
out.lede='Avalanche usually saves interest. Snowball can be easier to stick with because the first debt disappears sooner.';
}catch(e){return;}
document.getElementById('debt-snowball-vs-avalanche-calculator-total').textContent=out.total;
document.getElementById('debt-snowball-vs-avalanche-calculator-lede').textContent=out.lede||'';
document.getElementById('debt-snowball-vs-avalanche-calculator-out-snowMonths').textContent=out.snowMonths;document.getElementById('debt-snowball-vs-avalanche-calculator-out-snowInterest').textContent=out.snowInterest;document.getElementById('debt-snowball-vs-avalanche-calculator-out-avalMonths').textContent=out.avalMonths;document.getElementById('debt-snowball-vs-avalanche-calculator-out-avalInterest').textContent=out.avalInterest;document.getElementById('debt-snowball-vs-avalanche-calculator-out-saved').textContent=out.saved;
if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('debt-snowball-vs-avalanche-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
[document.getElementById('debt-snowball-vs-avalanche-calculator-budget'),document.getElementById('debt-snowball-vs-avalanche-calculator-b1'),document.getElementById('debt-snowball-vs-avalanche-calculator-r1'),document.getElementById('debt-snowball-vs-avalanche-calculator-b2'),document.getElementById('debt-snowball-vs-avalanche-calculator-r2'),document.getElementById('debt-snowball-vs-avalanche-calculator-b3'),document.getElementById('debt-snowball-vs-avalanche-calculator-r3')].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
