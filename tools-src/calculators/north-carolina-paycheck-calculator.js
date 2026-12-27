/* North Carolina Paycheck Calculator. */
(function(){'use strict';var form=document.getElementById('north-carolina-paycheck-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}
function brackets(taxable,B){var tax=0,prev=0;for(var i=0;i<B.length;i++){if(taxable>prev){tax+=(Math.min(taxable,B[i][0])-prev)*B[i][1];prev=B[i][0];}}return tax;}
function fedTax(gross,status){var std=status==='joint'?32200:(status==='hoh'?24150:16100);var t=Math.max(0,gross-std);
var B={single:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[1e12,.37]],joint:[[24800,.10],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[1e12,.37]],hoh:[[17700,.10],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[1e12,.37]]}[status];return brackets(t,B);}
function stateTax(gross,state,status){
 if(state==='TX'||state==='FL')return 0;
 if(state==='PA')return gross*0.0307;
 if(state==='IL')return gross*0.0495;
 if(state==='MI')return Math.max(0,gross-5900)*0.0425;
 if(state==='GA')return Math.max(0,gross-(status==='joint'?24000:12000))*0.0519;
 if(state==='NC')return Math.max(0,gross-(status==='joint'?25500:12750))*0.0399;
 if(state==='OH')return Math.max(0,gross-26050)*0.0275;
 if(state==='CA'){var std=status==='joint'?11080:5540;var t=Math.max(0,gross-std);
  var B=status==='joint'?[[20842,.01],[49422,.02],[78012,.04],[108264,.06],[136700,.08],[698272,.093],[837922,.103],[1396542,.113],[1e12,.123]]:[[10412,.01],[24684,.02],[38959,.04],[54081,.06],[68350,.08],[349137,.093],[418961,.103],[698271,.113],[1e12,.123]];
  var tax=brackets(t,B);if(t>1000000)tax+=(t-1000000)*0.01;return tax;}
 if(state==='NY'){var std2=status==='joint'?16050:8000;var t2=Math.max(0,gross-std2);
  var B2=status==='joint'?[[17150,.039],[23600,.044],[27900,.0525],[161550,.055],[323200,.06],[2155350,.0685],[5000000,.0965],[25000000,.103],[1e12,.109]]:[[8500,.039],[11700,.044],[13900,.0525],[80650,.055],[215400,.06],[1077550,.0685],[5000000,.0965],[25000000,.103],[1e12,.109]];
  return brackets(t2,B2);}
 return 0;}
var tracked=false;
function calculate(){
 var gross=parseFloat(document.getElementById('north-carolina-paycheck-calculator-salary').value)||0;
 var freq=parseFloat(document.getElementById('north-carolina-paycheck-calculator-freq').value)||26;
 var status=document.getElementById('north-carolina-paycheck-calculator-status').value;
 var state=document.getElementById('north-carolina-paycheck-calculator-state').value;
 var fed=fedTax(gross,status);
 var ss=Math.min(gross,184500)*0.062;
 var med=gross*0.0145+(gross>200000?(gross-200000)*0.009:0);
 var fica=ss+med;
 var st=stateTax(gross,state,status);
 var take=gross-fed-fica-st;
 var per=take/freq;
 function set(id,v){document.getElementById('north-carolina-paycheck-calculator-'+id).textContent=v;}
 set('total',fmt(per));set('lede','On '+fmt(gross)+' a year in '+state+', estimated take-home pay is '+fmt(take)+' a year.');
 set('out-gross',fmt(gross));set('out-federal',fmt(fed));set('out-fica',fmt(fica));set('out-state',fmt(st));set('out-takeYear',fmt(take));set('out-takeMonth',fmt(take/12));set('out-effective',gross>0?((fed+fica+st)/gross*100).toFixed(1)+'%':'0%');
 if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('north-carolina-paycheck-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
['salary','freq','status','state'].forEach(function(n){var el=document.getElementById('north-carolina-paycheck-calculator-'+n);el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
